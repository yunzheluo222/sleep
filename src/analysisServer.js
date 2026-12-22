/**
 * Host-side HTTP handler for the optional DeepSeek sleep observation.
 *
 * It lives in the Host (not the Client) so the model call uses DSH's own
 * configured provider/model and credential. The payload is validated and
 * rebuilt here; the handler never reads cookies or browser storage itself.
 */
import { sanitizeState } from './model.js'
import {
  ANALYSIS_MAX_TOKENS,
  ANALYSIS_TIMEOUT_MS,
  ANALYSIS_VERSION,
  analysisEligible,
  analysisFingerprint,
  buildAnalysisPayload,
  buildAnalysisUserText,
  buildSystemPrompt,
  parseAnalysisText,
} from './analysis.js'

const MAX_BODY_BYTES = 2 * 1024 * 1024
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function sendJson(res, status, payload) {
  const text = JSON.stringify(payload)
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.end(text)
}

function failure(code, message) {
  return { ok: false, error: { code, message } }
}

function readJsonBody(req, limit = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    let size = 0
    let done = false
    const chunks = []
    const fail = (error) => {
      if (done) return
      done = true
      reject(error)
    }
    req.on('data', (chunk) => {
      if (done) return
      size += chunk.length
      if (size > limit) {
        if (typeof req.resume === 'function') req.resume()
        fail(Object.assign(new Error('request body too large'), { code: 'PAYLOAD_TOO_LARGE' }))
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (done) return
      done = true
      try {
        const raw = Buffer.concat(chunks).toString('utf8')
        resolve(JSON.parse(raw || '{}'))
      } catch {
        reject(Object.assign(new Error('request body is not JSON'), { code: 'BAD_JSON' }))
      }
    })
    req.on('error', fail)
  })
}

/**
 * @param {{llm: {stream: Function}, agentDefaultModel: {currentSelection: Function}, warn?: Function}} deps
 */
export function createAnalysisHandler({ llm, agentDefaultModel, warn = console.warn } = {}) {
  return async function handleAnalysis(req, res) {
    try {
      if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST')
        return sendJson(res, 405, failure('method_not_allowed', 'Use POST.'))
      }

      let body
      try {
        body = await readJsonBody(req)
      } catch (error) {
        const status = error?.code === 'PAYLOAD_TOO_LARGE' ? 413 : 400
        return sendJson(res, status, failure(error?.code === 'PAYLOAD_TOO_LARGE' ? 'payload_too_large' : 'bad_json', 'The request body could not be read.'))
      }

      const kind = body?.kind
      const start = body?.start
      const locale = typeof body?.locale === 'string' ? body.locale.slice(0, 40) : 'zh-CN'
      if (kind !== 'week' && kind !== 'stage') {
        return sendJson(res, 400, failure('invalid_kind', 'The analysis kind must be week or stage.'))
      }
      if (typeof start !== 'string' || !DATE_RE.test(start)) {
        return sendJson(res, 400, failure('invalid_start', 'The start date must be YYYY-MM-DD.'))
      }

      const state = sanitizeState(body?.state)
      if (!analysisEligible(state, kind, start)) {
        return sendJson(res, 400, failure('not_enough_records', 'There is not enough recorded content for this period yet.'))
      }

      const payload = buildAnalysisPayload(state, kind, start, locale)
      if (!payload) {
        return sendJson(res, 400, failure('invalid_period', 'This period does not match the requested kind.'))
      }

      if (!llm || typeof llm.stream !== 'function' || !agentDefaultModel || typeof agentDefaultModel.currentSelection !== 'function') {
        return sendJson(res, 503, failure('model_unavailable', 'DeepSeek analysis is not available in this session.'))
      }

      let selection
      try {
        selection = agentDefaultModel.currentSelection()
      } catch {
        selection = null
      }
      if (!selection?.provider || !selection?.model) {
        return sendJson(res, 503, failure('model_unavailable', 'Choose a default model in DeepSeek Harness first.'))
      }

      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), ANALYSIS_TIMEOUT_MS)
      let text = ''
      try {
        const stream = llm.stream({
          provider: selection.provider,
          model: selection.model,
          ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
          system: buildSystemPrompt(payload.language),
          messages: [{ role: 'user', content: [{ type: 'text', text: buildAnalysisUserText(payload) }] }],
          temperature: 0.6,
          maxTokens: ANALYSIS_MAX_TOKENS,
          signal: controller.signal,
          purpose: 'sleep-healing-analysis',
        })
        for await (const chunk of stream) {
          if (chunk?.type === 'text-delta' && typeof chunk.text === 'string') text += chunk.text
        }
      } catch (error) {
        const aborted = error?.name === 'AbortError' || controller.signal.aborted
        if (typeof warn === 'function') warn('[sleep-healing] model analysis failed:', error?.message ?? String(error))
        return sendJson(res, aborted ? 504 : 502, failure(aborted ? 'model_timeout' : 'model_failed', 'The model did not finish the observation.'))
      } finally {
        clearTimeout(timer)
      }

      let analysis
      try {
        analysis = parseAnalysisText(text)
      } catch (error) {
        if (typeof warn === 'function') warn('[sleep-healing] model reply was not readable:', error?.message ?? String(error))
        return sendJson(res, 502, failure('unreadable_response', 'The model reply did not match the expected format. Please try again.'))
      }

      return sendJson(res, 200, {
        ok: true,
        analysis,
        version: ANALYSIS_VERSION,
        fingerprint: analysisFingerprint(payload),
        generatedAt: Date.now(),
        provider: selection.provider,
        model: selection.model,
      })
    } catch (error) {
      if (typeof warn === 'function') warn('[sleep-healing] analysis handler error:', error?.message ?? String(error))
      if (!res.headersSent) return sendJson(res, 500, failure('internal_error', 'The analysis request failed.'))
      if (!res.writableEnded) res.end()
    }
  }
}
