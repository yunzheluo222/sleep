/**
 * Shared, side-effect-free helpers for the optional DeepSeek sleep observation.
 *
 * The Client builds the exact payload it will send; the Host validates and
 * normalizes that state again before calling the configured model. Keeping
 * one payload builder here means the fingerprint the Client stores is the same
 * one the Host computes.
 */
import {
  CUSTOM_FACTOR_PREFIX,
  analyzeFactors,
  cycleOf,
  stageReportReady,
  stageReviewKey,
  stageSummary,
  weekReviewKey,
  weekSummary,
} from './model.js'
import { dailyTuningLine, quoteById } from './quotes.js'

export const ANALYSIS_ENDPOINT = '/sleep-healing/analysis'
export const ANALYSIS_VERSION = 1
export const ANALYSIS_MIN_RECORD_DAYS = 1
export const ANALYSIS_MAX_TOKENS = 1500
export const ANALYSIS_TIMEOUT_MS = 65000

export const ANALYSIS_LIMITS = Object.freeze({
  seen: 240,
  observation: 1400,
  suggestion: 600,
  closing: 240,
})

const STATE_LABELS = Object.freeze({
  energized: '精力充沛',
  steady: '平稳',
  tired: '有些疲惫',
  foggy: '昏沉',
  tense: '紧绷',
  low: '低落',
})

const FACTOR_LABELS = Object.freeze({
  caffeine: '咖啡因（下午或晚上）',
  alcohol: '酒精',
  lateMeal: '睡前吃得太饱或太晚',
  screens: '睡前屏幕或强光',
  hardExercise: '睡前剧烈运动',
  stress: '压力或反复思虑',
  nap: '白天小睡',
  regularRoutine: '规律作息',
  reading: '睡前阅读',
  windDown: '放松练习（呼吸、冥想等）',
  calmRoom: '安静、昏暗的环境',
  daylight: '白天户外光照',
})

export function normalizeAnalysisLanguage(locale) {
  return String(locale ?? '').toLowerCase().startsWith('en') ? 'en' : 'zh'
}

function round(value, digits = 2) {
  if (value === null || value === undefined || !Number.isFinite(value)) return null
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

/** A stable, fast string hash. Used only to detect stale cached analyses. */
export function stringHash(value) {
  const text = String(value ?? '')
  let hash = 2166136261
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(36)
}

export function analysisKey(kind, start) {
  return `${kind}:${start}`
}

export function analysisFingerprint(payload) {
  const text = JSON.stringify(payload)
  return `${stringHash(text)}-${text.length}`
}

/** Whether a stored analysis belongs to the exact payload we'd send today. */
export function analysisEntryFresh(entry, fingerprint) {
  return Boolean(
    entry
    && fingerprint
    && entry.version === ANALYSIS_VERSION
    && entry.fingerprint === fingerprint
    && typeof entry.seen === 'string' && entry.seen.trim().length > 0
    && typeof entry.observation === 'string' && entry.observation.trim().length > 0
    && typeof entry.suggestion === 'string' && entry.suggestion.trim().length > 0
    && typeof entry.closing === 'string' && entry.closing.trim().length > 0,
  )
}

function factorText(key) {
  if (typeof key !== 'string') return ''
  if (key.startsWith(CUSTOM_FACTOR_PREFIX)) return key.slice(CUSTOM_FACTOR_PREFIX.length)
  return FACTOR_LABELS[key] ?? key
}

function statsForAnalysis(stats) {
  return {
    recordDays: stats.recordDays,
    cycleDays: stats.cycleDays,
    totalMinutes: stats.totalMinutes,
    totalCycles: round(stats.totalCycles),
    averageCycles: round(stats.averageCycles),
    targetCycles: stats.target,
    gapCycles: round(stats.gap),
    surplusCycles: round(stats.surplus),
    met: stats.met,
    ratio: round(stats.ratio, 3),
    progressPercent: round(stats.progressPercent, 1),
  }
}

function factorObservation(records) {
  const analysis = analyzeFactors(records)
  return {
    totalNights: analysis.totalNights,
    hasEnoughNights: analysis.hasEnoughNights,
    thresholds: analysis.thresholds,
    items: analysis.items
      .map(item => ({
        factor: factorText(item.key),
        withN: item.withN,
        withoutN: item.withoutN,
        withAvgCycles: round(item.withAvg),
        withoutAvgCycles: round(item.withoutAvg),
        diffCycles: round(item.diff),
        sufficient: item.sufficient,
        status: item.status,
      }))
      .sort((left, right) => right.withN - left.withN),
  }
}

function recordForAnalysis(state, record) {
  const cycles = cycleOf(record)
  const quote = quoteById(state.quotes?.[record.date] ?? '')
  return {
    date: record.date,
    bedtime: record.bedtime,
    waketime: record.waketime,
    sleepMinutes: Number.isFinite(record.sleepMinutes) ? record.sleepMinutes : null,
    sleepCycles: round(cycles),
    feeling: STATE_LABELS[record.state] ?? record.state ?? '',
    factors: (Array.isArray(record.factors) ? record.factors : []).map(factorText),
    sleepLog: record.sleepLog ?? '',
    dreamLog: record.dreamLog ?? '',
    awareness: record.note ?? '',
    successDiary: record.successLog ?? '',
    gratitudeDiary: record.gratitudeLog ?? '',
    afterSaveQuote: quote?.text ?? '',
    tuneInLine: dailyTuningLine(record.date),
  }
}

/**
 * Build the exact JSON-serializable payload for one week or one 3-week stage.
 * Text diaries are included in full (the model layer caps each field at 500
 * characters). Returns null for an invalid or unfinished period.
 */
export function buildAnalysisPayload(state, kind, start, locale = 'zh-CN') {
  const language = normalizeAnalysisLanguage(locale)
  if (kind === 'week') {
    const week = weekSummary(state, start)
    if (!week || week.weekStart !== start) return null
    const review = state.reviews?.[weekReviewKey(start)]
    return {
      analysisVersion: ANALYSIS_VERSION,
      kind: 'week',
      language,
      period: {
        start: week.weekStart,
        end: week.weekEnd,
        weekNumber: week.weekNumber,
      },
      stats: statsForAnalysis(week.stats),
      factorObservation: factorObservation(week.records),
      records: week.records.map(record => recordForAnalysis(state, record)),
      weeklyReview: review?.note ?? '',
    }
  }
  if (kind === 'stage') {
    const stage = stageSummary(state, start)
    if (!stage || stage.start !== start) return null
    const review = state.reviews?.[stageReviewKey(start)]
    return {
      analysisVersion: ANALYSIS_VERSION,
      kind: 'stage',
      language,
      period: {
        start: stage.start,
        end: stage.end,
        weekStarts: stage.weeks.map(week => week.weekStart),
      },
      stats: statsForAnalysis(stage.stats),
      factorObservation: factorObservation(stage.records),
      weeks: stage.weeks.map((week, index) => {
        const weekReview = state.reviews?.[weekReviewKey(week.weekStart)]
        return {
          label: `第 ${index + 1} 周`,
          weekStart: week.weekStart,
          weekEnd: week.weekEnd,
          recordDays: week.recordDays,
          cycleDays: week.cycleDays,
          totalCycles: round(week.totalCycles),
          hasRecord: week.hasRecord,
          reviewed: week.reviewed,
          weeklyReview: weekReview?.note ?? '',
        }
      }),
      records: stage.records.map(record => recordForAnalysis(state, record)),
      stageReview: review?.note ?? '',
    }
  }
  return null
}

/** Whether this period has enough content to ask for an observation. */
/**
 * The Client must not send the whole diary just to analyze one period. Build a
 * minimal state slice that sanitizeState() accepts and that carries only this
 * week/stage's records, their quotes and the related review notes.
 */
export function buildAnalysisRequestState(state, kind, start) {
  if (!state || (kind !== 'week' && kind !== 'stage')) return null
  const period = kind === 'week' ? weekSummary(state, start) : stageSummary(state, start)
  if (!period) return null
  const records = {}
  const quotes = {}
  for (const record of period.records) {
    records[record.date] = record
    if (state.quotes?.[record.date]) quotes[record.date] = state.quotes[record.date]
  }
  const reviews = {}
  if (kind === 'week') {
    const review = state.reviews?.[weekReviewKey(start)]
    if (review) reviews[weekReviewKey(start)] = review
  } else {
    const review = state.reviews?.[stageReviewKey(start)]
    if (review) reviews[stageReviewKey(start)] = review
    for (const week of period.weeks) {
      const weekly = state.reviews?.[weekReviewKey(week.weekStart)]
      if (weekly) reviews[weekReviewKey(week.weekStart)] = weekly
    }
  }
  return {
    version: state.version,
    records,
    reviews,
    quotes,
    ai: { enabled: true, consentedAt: state.ai?.consentedAt || 1 },
    analyses: {},
  }
}

export function analysisEligible(state, kind, start) {
  if (!state || (kind !== 'week' && kind !== 'stage')) return false
  if (kind === 'week') {
    const week = weekSummary(state, start)
    return Boolean(week) && week.stats.recordDays >= ANALYSIS_MIN_RECORD_DAYS
  }
  const stage = stageSummary(state, start)
  return Boolean(stage) && stageReportReady(stage)
}

export function buildSystemPrompt(language) {
  const languageName = language === 'en' ? 'English' : '简体中文'
  return [
    '你是一位温柔、清醒、非评判的睡眠疗愈陪伴者。你的内核来自《睡眠革命》的 R90 节律观、正念觉察、积极心理学，以及用户的「成功日记 / 感恩日记 / 三分钟未来日记」练习。',
    '',
    '你会收到用户直接在「睡眠疗愈」插件里写下的记录：睡眠与起床时间、实际睡眠周期、当天状态、睡前行为因素、睡眠记录、梦境记录、当下觉察、成功日记、感恩日记、周复盘或三周复盘，以及系统算好的统计与因素观察。',
    '',
    '请写一段「DeepSeek 的睡眠观察」，始终遵守：',
    '1. 先接纳，再调整。不评判睡眠好坏，不把没睡好归因于意志力或「不够努力」；用邀请而非命令。',
    '2. 只根据给定数据说话。数字必须来自统计或记录；不得编造数字、经历、诊断或因果。相关只是相关；样本少时明确说明「只是初步线索 / 暂时还看不出」。',
    '3. 看见心理与潜意识：梦境只作为可能的情绪、压力或未完成心事的联想，不宣称权威解梦、预知或创伤诊断。留意成功日记里的资源和力量、感恩日记里的连接与价值、当下觉察里的需要；把它们和睡眠节律谨慎地放在一起看，不硬凑因果。',
    '4. 睡眠建议遵循 R90：90 分钟一个周期、固定起床时间、困了再上床、错过一个窗口还有下一个、看周平均不纠结一晚、白天可合法小睡、睡前远离强光屏幕。只给一条小而具体、今天就能做的尝试，不列清单、不推荐药物、不替代医疗或心理治疗。若记录出现强烈绝望、自伤他伤念头或长期严重失眠，先温柔承接并鼓励寻求当地专业或紧急帮助，不诊断。',
    '5. 语气像陪伴自己走过低谷的朋友：有温度但不滥情，不空喊「加油」「一切都会好」。不要制造必须「变好」的压力，也不用强行正能量。',
    `6. 使用${languageName}，用「你」称呼用户。避免 Markdown 标题、表情符号和列表。`,
    '',
    '只输出一个 JSON 对象，不要代码块、不要额外解释。JSON 恰好包含四个字符串字段：',
    '- "seen"：≤60字。你「看见了什么」：肯定用户记录里的一点努力、资源、感受或关系，具体而不评判。',
    '- "observation"：≤320字。结合睡眠节律、周期与统计、因素观察和日记，给出 1–3 个可能的、试探性的联系；说清相关不等于因果，样本少要说明。',
    '- "suggestion"：≤120字。一个很小、可选择、今天能做的尝试，围绕 R90 或正念觉察。',
    '- "closing"：≤50字。一句温柔的收束或允许，不承诺疗效。',
  ].join('\n')
}

export function buildAnalysisUserText(payload) {
  return [
    '这是我这一时段的睡眠疗愈记录与统计（JSON）。请按你的规则写这段观察，并且只返回约定的 JSON 对象。',
    '',
    JSON.stringify(payload),
  ].join('\n')
}

function stripCodeFence(text) {
  const trimmed = text.trim()
  if (!trimmed.startsWith('```')) return trimmed
  return trimmed
    .replace(/^```(?:json|JSON)?\s*/, '')
    .replace(/\s*```$/, '')
    .trim()
}

/** Parse the model's JSON reply. Throws a plain Error with a short reason. */
export function parseAnalysisText(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('empty response')
  const body = stripCodeFence(text)
  let value
  try {
    value = JSON.parse(body)
  } catch {
    const first = body.indexOf('{')
    const last = body.lastIndexOf('}')
    if (first < 0 || last <= first) throw new Error('response was not JSON')
    try {
      value = JSON.parse(body.slice(first, last + 1))
    } catch {
      throw new Error('response was not JSON')
    }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('response was not an object')
  const result = {}
  for (const field of ['seen', 'observation', 'suggestion', 'closing']) {
    const raw = value[field]
    if (typeof raw !== 'string' || !raw.trim()) throw new Error(`missing ${field}`)
    result[field] = raw.trim().slice(0, ANALYSIS_LIMITS[field])
  }
  return result
}
