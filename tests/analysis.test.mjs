import test from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { emptyState, sanitizeState, weekReviewKey, weekSummary, stageSummary } from '../src/model.js'
import {
  ANALYSIS_LIMITS,
  analysisEligible,
  analysisEntryFresh,
  analysisFingerprint,
  analysisKey,
  buildAnalysisPayload,
  buildAnalysisRequestState,
  parseAnalysisText,
} from '../src/analysis.js'
import { createAnalysisHandler } from '../src/analysisServer.js'

function baseRecord(date, extra = {}) {
  return {
    date,
    bedtime: '23:00',
    waketime: '07:00',
    sleepMinutes: 450,
    state: 'tired',
    factors: ['stress'],
    sleepLog: `sleep-${date}`,
    dreamLog: `dream-${date}`,
    note: `awareness-${date}`,
    successLog: `success-${date}`,
    gratitudeLog: `gratitude-${date}`,
    createdAt: 1,
    updatedAt: 1,
    ...extra,
  }
}

function sampleState() {
  const raw = {
    version: 1,
    records: {
      '2026-12-10': baseRecord('2026-12-10', { sleepMinutes: 360 }),
      '2026-12-14': baseRecord('2026-12-14'),
      '2026-12-15': baseRecord('2026-12-15', { state: 'steady', factors: ['caffeine'] }),
      '2026-12-17': baseRecord('2026-12-17', { sleepMinutes: 360 }),
      '2026-12-21': baseRecord('2026-12-21', { sleepMinutes: 540 }),
    },
    reviews: {
      [weekReviewKey('2026-12-14')]: { note: 'weekly review text', doneAt: 3 },
    },
    quotes: { '2026-12-14': 'kernel-morning-01' },
    ai: { enabled: true, consentedAt: 9 },
    analyses: {},
  }
  return sanitizeState(raw)
}

test('analysis payload includes the psychological diaries for the selected week only', () => {
  const state = sampleState()
  assert.equal(analysisKey('week', '2026-12-14'), 'week:2026-12-14')
  assert.equal(analysisEligible(state, 'week', '2026-12-14'), true)

  const payload = buildAnalysisPayload(state, 'week', '2026-12-14', 'zh-CN')
  assert.equal(payload.kind, 'week')
  assert.equal(payload.language, 'zh')
  assert.deepEqual(payload.records.map(record => record.date), ['2026-12-14', '2026-12-15', '2026-12-17'])
  assert.equal(payload.records[0].successDiary, 'success-2026-12-14')
  assert.equal(payload.records[0].gratitudeDiary, 'gratitude-2026-12-14')
  assert.equal(payload.records[0].awareness, 'awareness-2026-12-14')
  assert.equal(payload.records[0].dreamLog, 'dream-2026-12-14')
  assert.equal(payload.weeklyReview, 'weekly review text')
  assert.equal(payload.records.some(record => record.date === '2026-12-10'), false)
  assert.equal(payload.records.some(record => record.date === '2026-12-21'), false)
  assert.ok(payload.factorObservation.items.some(item => item.factor.includes('压力')))
})

test('request state prunes other periods while keeping the same payload fingerprint', () => {
  const state = sampleState()
  const slice = buildAnalysisRequestState(state, 'week', '2026-12-14')
  assert.deepEqual(Object.keys(slice.records).sort(), ['2026-12-14', '2026-12-15', '2026-12-17'])
  assert.equal('2026-12-10' in slice.records, false)
  assert.equal('2026-12-21' in slice.records, false)
  assert.deepEqual(slice.quotes, { '2026-12-14': 'kernel-morning-01' })
  assert.deepEqual(Object.keys(slice.reviews), [weekReviewKey('2026-12-14')])

  const roundTripped = sanitizeState(slice)
  const fullPayload = buildAnalysisPayload(state, 'week', '2026-12-14', 'zh-CN')
  const slicedPayload = buildAnalysisPayload(roundTripped, 'week', '2026-12-14', 'zh-CN')
  assert.deepEqual(slicedPayload, fullPayload)
  assert.equal(analysisFingerprint(slicedPayload), analysisFingerprint(fullPayload))
})

test('fingerprints and stored-entry freshness track record content changes', () => {
  const state = sampleState()
  const payload = buildAnalysisPayload(state, 'week', '2026-12-14', 'zh-CN')
  const fingerprint = analysisFingerprint(payload)
  const entry = {
    version: 1,
    fingerprint,
    seen: '看见',
    observation: '观察',
    suggestion: '小步',
    closing: '允许',
  }
  assert.equal(analysisEntryFresh(entry, fingerprint), true)
  assert.equal(analysisEntryFresh({ ...entry, fingerprint: 'other' }, fingerprint), false)
  assert.equal(analysisEntryFresh({ ...entry, observation: '' }, fingerprint), false)

  const changed = sampleState()
  changed.records['2026-12-15'].gratitudeLog = '今天谢谢朋友的一句问候'
  const changedPayload = buildAnalysisPayload(changed, 'week', '2026-12-14', 'zh-CN')
  assert.notEqual(analysisFingerprint(changedPayload), fingerprint)
})

test('stage analysis becomes eligible after two recorded weeks and carries all three week starts', () => {
  const initial = sampleState()
  delete initial.records['2026-12-10']
  delete initial.records['2026-12-21']
  const state = sanitizeState(initial)
  const stage = stageSummary(state, '2026-12-14')
  assert.equal(stage.start, '2026-12-07')
  assert.equal(stage.weeks.length, 3)
  assert.equal(analysisEligible(state, 'stage', stage.start), false)
  state.records['2026-12-23'] = { ...baseRecord('2026-12-23'), createdAt: 1, updatedAt: 1 }
  assert.equal(analysisEligible(state, 'stage', stage.start), true)
  const payload = buildAnalysisPayload(state, 'stage', stage.start, 'zh-CN')
  assert.equal(payload.kind, 'stage')
  assert.deepEqual(payload.period.weekStarts, ['2026-12-07', '2026-12-14', '2026-12-21'])
  assert.equal(payload.stageReview, '')
  assert.equal(payload.records.some(record => record.date === '2026-12-10'), false)
})

test('model JSON parsing trims, tolerates a code fence or prose, and caps field sizes', () => {
  const valid = parseAnalysisText('```json\n{"seen":" 看见 ","observation":"观察","suggestion":"小步","closing":"允许"}\n```')
  assert.deepEqual(valid, { seen: '看见', observation: '观察', suggestion: '小步', closing: '允许' })
  const withProse = parseAnalysisText('这是回复：{"seen":"a","observation":"b","suggestion":"c","closing":"d"} 谢谢')
  assert.equal(withProse.seen, 'a')
  const huge = parseAnalysisText(JSON.stringify({
    seen: 's'.repeat(ANALYSIS_LIMITS.seen + 100),
    observation: 'o'.repeat(ANALYSIS_LIMITS.observation + 100),
    suggestion: 'x'.repeat(ANALYSIS_LIMITS.suggestion + 100),
    closing: 'c'.repeat(ANALYSIS_LIMITS.closing + 100),
  }))
  assert.equal(huge.seen.length, ANALYSIS_LIMITS.seen)
  assert.equal(huge.observation.length, ANALYSIS_LIMITS.observation)
  assert.equal(huge.suggestion.length, ANALYSIS_LIMITS.suggestion)
  assert.equal(huge.closing.length, ANALYSIS_LIMITS.closing)
  assert.throws(() => parseAnalysisText('{"seen":"a"}'), /missing observation/)
  assert.throws(() => parseAnalysisText('not json'), /was not JSON/)
  assert.throws(() => parseAnalysisText(''), /empty response/)
})

function request(method, body) {
  const req = Readable.from([Buffer.from(typeof body === 'string' ? body : JSON.stringify(body ?? {}))])
  req.method = method
  return req
}

function response() {
  return {
    statusCode: 200,
    headers: {},
    headersSent: false,
    writableEnded: false,
    body: '',
    setHeader(name, value) { this.headers[name.toLowerCase()] = value },
    end(text) { this.body = text; this.headersSent = true; this.writableEnded = true },
  }
}

function modelReply(obj) {
  return (async function* () {
    yield { type: 'text-delta', text: JSON.stringify(obj) }
  })()
}

test('host handler calls the configured model with only the selected period and returns the analysis', async () => {
  const state = sampleState()
  const slice = buildAnalysisRequestState(state, 'week', '2026-12-14')
  const calls = []
  const handler = createAnalysisHandler({
    llm: { stream: (options) => { calls.push(options); return modelReply({ seen: '看见', observation: '观察', suggestion: '小步', closing: '允许' }) } },
    agentDefaultModel: { currentSelection: () => ({ provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'high' }) },
  })
  const res = response()
  await handler(request('POST', { kind: 'week', start: '2026-12-14', locale: 'zh-CN', state: slice }), res)
  assert.equal(res.statusCode, 200)
  const body = JSON.parse(res.body)
  assert.equal(body.ok, true)
  assert.equal(body.analysis.seen, '看见')
  assert.equal(body.provider, 'deepseek-account')
  assert.equal(body.model, 'deepseek-flash')
  assert.equal(body.fingerprint, analysisFingerprint(buildAnalysisPayload(state, 'week', '2026-12-14', 'zh-CN')))

  assert.equal(calls.length, 1)
  assert.equal(calls[0].provider, 'deepseek-account')
  assert.equal(calls[0].model, 'deepseek-flash')
  assert.equal(calls[0].purpose, 'sleep-healing-analysis')
  const sent = calls[0].messages[0].content[0].text
  assert.match(sent, /success-2026-12-14/)
  assert.match(sent, /gratitude-2026-12-14/)
  assert.doesNotMatch(sent, /success-2026-12-10/)
  assert.doesNotMatch(sent, /success-2026-12-21/)
})

test('host handler reports missing model and unreadable replies without crashing', async () => {
  const state = sampleState()
  const slice = buildAnalysisRequestState(state, 'week', '2026-12-14')

  const noModel = response()
  await createAnalysisHandler({ llm: null, agentDefaultModel: null })(request('POST', {
    kind: 'week', start: '2026-12-14', state: slice,
  }), noModel)
  assert.equal(noModel.statusCode, 503)
  assert.equal(JSON.parse(noModel.body).error.code, 'model_unavailable')

  const badReply = response()
  const badHandler = createAnalysisHandler({
    llm: { stream: (async function* () { yield { type: 'text-delta', text: 'not json' } }) },
    agentDefaultModel: { currentSelection: () => ({ provider: 'p', model: 'm' }) },
  })
  await badHandler(request('POST', { kind: 'week', start: '2026-12-14', state: slice }), badReply)
  assert.equal(badReply.statusCode, 502)
  assert.equal(JSON.parse(badReply.body).error.code, 'unreadable_response')
})

test('host handler validates method, kind, start and eligibility', async () => {
  const state = sampleState()
  const slice = buildAnalysisRequestState(state, 'week', '2026-12-14')
  const handler = createAnalysisHandler({
    llm: { stream: () => modelReply({ seen: 'a', observation: 'b', suggestion: 'c', closing: 'd' }) },
    agentDefaultModel: { currentSelection: () => ({ provider: 'p', model: 'm' }) },
  })

  let res = response()
  await handler(request('GET', {}), res)
  assert.equal(res.statusCode, 405)
  assert.equal(JSON.parse(res.body).error.code, 'method_not_allowed')

  res = response()
  await handler(request('POST', { kind: 'month', start: '2026-12-14', state: slice }), res)
  assert.equal(JSON.parse(res.body).error.code, 'invalid_kind')

  res = response()
  await handler(request('POST', { kind: 'week', start: '14/12/2026', state: slice }), res)
  assert.equal(JSON.parse(res.body).error.code, 'invalid_start')

  res = response()
  await handler(request('POST', { kind: 'week', start: '2026-12-21', state: slice }), res)
  assert.equal(JSON.parse(res.body).error.code, 'not_enough_records')
})
