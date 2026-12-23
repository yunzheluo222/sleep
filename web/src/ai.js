/**
 * Direct browser → model-provider calls for the standalone web app.
 *
 * The site is completely static: there is no server that holds a shared key.
 * Each visitor supplies their own OpenAI-compatible endpoint, model and key in
 * "AI settings". Only the selected period's records are sent, straight to the
 * chosen provider, when automatic analysis is on.
 */

import {
  ANALYSIS_MAX_TOKENS,
  ANALYSIS_TIMEOUT_MS,
  ANALYSIS_VERSION,
  analysisFingerprint,
  buildAnalysisUserText,
  buildSystemPrompt,
  parseAnalysisText,
} from '../../src/analysis.js'
import { activeConfig, completionsUrl } from './settings.js'

export const AI_ERROR_CODES = [
  'missing_key',
  'invalid_config',
  'unauthorized',
  'rate_limited',
  'insufficient_balance',
  'model_not_found',
  'model_unavailable',
  'model_timeout',
  'model_failed',
  'unreadable_response',
  'network',
  'request_failed',
  'not_enough_records',
  'invalid_period',
]

function fail(code, detail) {
  const error = new Error(detail || code)
  error.code = code
  return error
}

export function isAiErrorCode(code) {
  return AI_ERROR_CODES.includes(code)
}

/** The shared prompt mentions the DSH plugin and DeepSeek by name; the web app should not. */
export function webSystemPrompt(language) {
  return buildSystemPrompt(language)
    .replaceAll('「睡眠疗愈」插件里', '「睡眠疗愈」里')
    .replaceAll('「DeepSeek 的睡眠观察」', '「睡眠观察」')
    .replaceAll('DeepSeek', 'AI')
}

export function validateConfig(settings) {
  const config = activeConfig(settings)
  if (!config.apiKey && config.provider !== 'custom') throw fail('missing_key')
  if (!config.model) throw fail('invalid_config')
  let endpoint
  try {
    endpoint = new URL(completionsUrl(config.baseUrl))
  } catch {
    throw fail('invalid_config')
  }
  if (!['https:', 'http:'].includes(endpoint.protocol)) throw fail('invalid_config')
  return { config, endpoint: endpoint.toString() }
}

function providerFailure(status, data, rawText) {
  const providerMessage = String(
    data?.error?.message
    || data?.message
    || data?.error
    || rawText
    || '',
  ).trim()
  const lower = providerMessage.toLowerCase()
  let code = 'request_failed'
  if (status === 401 || status === 403) code = 'unauthorized'
  else if (status === 402 || /insufficient|balance|quota|balance is low|余额不足|欠费/u.test(lower)) code = 'insufficient_balance'
  else if (status === 429) code = 'rate_limited'
  else if (status === 404 || /model[_ ]?not[_ ]?found|model.*(?:not found|does not exist|not exist|不存在)/u.test(lower)) code = 'model_not_found'
  else if (status === 503 || /model.*(?:unavailable|not available|busy)|no available channel/u.test(lower)) code = 'model_unavailable'
  const error = fail(code, providerMessage || `HTTP ${status}`)
  error.status = status
  return error
}

async function chatCompletion(settings, messages, maxTokens) {
  const { config, endpoint } = validateConfig(settings)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ANALYSIS_TIMEOUT_MS)
  let response
  try {
    const body = {
      model: config.model,
      messages,
      max_tokens: maxTokens,
      stream: false,
    }
    if (config.provider === 'deepseek' && settings.thinkingDisabled !== false) {
      body.thinking = { type: 'disabled' }
    }
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
  } catch (error) {
    if (error?.name === 'AbortError') throw fail('model_timeout')
    throw fail('network', error?.message)
  } finally {
    clearTimeout(timer)
  }

  if (!response.ok) {
    let data = null
    let rawText = ''
    try {
      rawText = await response.text()
      data = JSON.parse(rawText)
    } catch {
      // Keep raw text for the provider error message when the body is not JSON.
    }
    throw providerFailure(response.status, data, rawText)
  }

  let data
  try {
    data = await response.json()
  } catch {
    throw fail('model_failed', 'response was not JSON')
  }

  const message = data?.choices?.[0]?.message
  let content = message?.content
  if (Array.isArray(content)) {
    content = content.map(part => (typeof part === 'string' ? part : part?.text || '')).join('')
  }
  if (typeof content !== 'string' || !content.trim()) throw fail('unreadable_response')
  return { content, model: String(data?.model || config.model) }
}

/**
 * Ask the configured provider to write one observation.
 * Returns the same body shape the shared page expects from the DSH host route.
 */
export async function analyzeWithProvider({ settings, payload }) {
  const language = payload?.language === 'en' ? 'en' : 'zh'
  const messages = [
    { role: 'system', content: webSystemPrompt(language) },
    { role: 'user', content: buildAnalysisUserText(payload) },
  ]
  const { content, model } = await chatCompletion(settings, messages, ANALYSIS_MAX_TOKENS)
  let analysis
  try {
    analysis = parseAnalysisText(content)
  } catch {
    throw fail('unreadable_response')
  }
  return {
    analysis,
    version: ANALYSIS_VERSION,
    fingerprint: analysisFingerprint(payload),
    generatedAt: Date.now(),
    provider: settings.provider,
    model,
  }
}

/** One tiny real request, used only by the "Test connection" button. */
export async function testProvider(settings) {
  await chatCompletion(settings, [
    { role: 'user', content: 'Reply with the single word: OK' },
  ], 8)
  return true
}
