/**
 * Pure data rules for the Sleep healing page.
 *
 * No DOM, storage or React access lives here: the Client entry owns
 * persistence, while these functions stay deterministic and testable.
 */

export const STORAGE_KEY = 'dsh:sleep-cycle:5eab93de-0087-4b04-b20e-8ae616200e0b:v1'
export const STATE_VERSION = 1

export const CYCLE_MINUTES = 90
export const HALF_CYCLE_MINUTES = CYCLE_MINUTES / 2
export const MAX_SLEEP_CYCLES = 16
export const WEEKLY_TARGET_CYCLES = 35
export const WEEKLY_PROGRESS_MARKS = Object.freeze([30, WEEKLY_TARGET_CYCLES])
export const WEEKLY_PROGRESS_HEADROOM_CYCLES = 5
export const WEEKS_PER_STAGE = 3
export const STAGE_TARGET_CYCLES = WEEKLY_TARGET_CYCLES * WEEKS_PER_STAGE
export const STAGE_REPORT_MIN_RECORDED_WEEKS = 2

/**
 * Upper bound for the weekly bar. It keeps at least five cycles of room past
 * the 35-cycle reference, and keeps expanding in five-cycle steps when a week
 * goes beyond that so totals above 35 are never clipped.
 */
export function weeklyProgressMax(totalCycles) {
  const value = Number.isFinite(totalCycles) ? Math.max(0, totalCycles) : 0
  const rounded = Math.ceil(value / WEEKLY_PROGRESS_HEADROOM_CYCLES) * WEEKLY_PROGRESS_HEADROOM_CYCLES
  return Math.max(WEEKLY_TARGET_CYCLES + WEEKLY_PROGRESS_HEADROOM_CYCLES, rounded)
}

/** Sample rules for the descriptive factor comparison. */
export const MIN_FACTOR_NIGHTS = 6
export const MIN_FACTOR_GROUP_NIGHTS = 3
export const FACTOR_DIFFERENCE_THRESHOLD = 0.5

export const POINTS = Object.freeze({
  record: 10,
  weekReview: 20,
  stageReview: 30,
})

/** Single-select "current state" options. Values are locale keys. */
export const STATE_IDS = Object.freeze(['energized', 'steady', 'tired', 'foggy', 'tense', 'low'])

/** Preset wind-down habits and factors. Custom values carry the `custom:` prefix. */
export const FACTOR_IDS = Object.freeze([
  'caffeine',
  'alcohol',
  'lateMeal',
  'screens',
  'hardExercise',
  'stress',
  'nap',
  'regularRoutine',
  'reading',
  'windDown',
  'calmRoom',
  'daylight',
])

export const CUSTOM_FACTOR_PREFIX = 'custom:'
export const MAX_CUSTOM_FACTOR_LENGTH = 24
export const MAX_LOG_LENGTH = 500

const MS_PER_DAY = 24 * 60 * 60 * 1000
/** A Monday. Stage blocks are fixed 3-week blocks counted from this date. */
const STAGE_ANCHOR_MS = Date.UTC(1970, 0, 5)

function pad2(value) {
  return String(value).padStart(2, '0')
}

function formatLocalDate(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
}

/** Current local calendar date as YYYY-MM-DD. */
export function todayISO(now = new Date()) {
  return formatLocalDate(now)
}

/** Parse a YYYY-MM-DD date as a local calendar date. */
export function parseISODate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null
  return date
}

export function isValidISODate(value) {
  return parseISODate(value) !== null
}

export function isValidTime(value) {
  return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
}

/**
 * Length and overnight direction of the in-bed window. `date` itself is the
 * wake-up date, so a window that starts after it ends belongs to the previous
 * calendar day. Equal times are invalid (an in-bed window of zero minutes).
 */
export function nightWindow(bedtime, waketime) {
  if (!isValidTime(bedtime) || !isValidTime(waketime)) return null
  const [bedHour, bedMinute] = bedtime.split(':').map(Number)
  const [wakeHour, wakeMinute] = waketime.split(':').map(Number)
  const bed = bedHour * 60 + bedMinute
  const wake = wakeHour * 60 + wakeMinute
  const crossesMidnight = wake < bed
  return {
    crossesMidnight,
    durationMinutes: crossesMidnight ? (1440 - bed) + wake : wake - bed,
  }
}

/**
 * Default actual-sleep cycles from the in-bed window, rounded to the nearest
 * half cycle (45 minutes). The result is only an estimate the user may adjust.
 */
export function defaultSleepCycles(bedtime, waketime) {
  const window = nightWindow(bedtime, waketime)
  if (!window || window.durationMinutes <= 0) return null
  const cycles = Math.round(window.durationMinutes / HALF_CYCLE_MINUTES) / 2
  return Math.min(MAX_SLEEP_CYCLES, Math.max(0.5, cycles))
}

/** The largest half-cycle sleep value that still makes sense for this window. */
export function maxSleepCyclesForWindow(bedtime, waketime) {
  const window = nightWindow(bedtime, waketime)
  if (!window || window.durationMinutes <= 0) return null
  const cycles = Math.min(MAX_SLEEP_CYCLES, Math.ceil(window.durationMinutes / HALF_CYCLE_MINUTES) / 2)
  return Math.max(0.5, cycles)
}

/**
 * Bring previously stored minute values onto the same half-cycle grid so an
 * older record uses the same rounding rule as a new one.
 */
export function normalizeSleepMinutes(minutes) {
  if (!Number.isFinite(minutes) || minutes <= 0) return null
  const cycles = Math.min(MAX_SLEEP_CYCLES, Math.max(0.5, Math.round(minutes / HALF_CYCLE_MINUTES) / 2))
  return cycles * CYCLE_MINUTES
}

export function addDays(value, amount) {
  const date = parseISODate(value)
  if (!date || !Number.isInteger(amount)) return null
  date.setDate(date.getDate() + amount)
  return formatLocalDate(date)
}

/** Monday-first weekday index: 0 = Monday … 6 = Sunday. */
export function weekdayIndex(value) {
  const date = parseISODate(value)
  if (!date) return null
  return (date.getDay() + 6) % 7
}

/** Monday of the local week containing `value`. */
export function weekStartOf(value) {
  const index = weekdayIndex(value)
  if (index === null) return null
  return addDays(value, -index)
}

export function weekDates(weekStart) {
  return Array.from({ length: 7 }, (_, index) => addDays(weekStart, index))
}

/** ISO 8601 week number, used only as a label next to the date range. */
export function isoWeekNumber(value) {
  const date = parseISODate(value)
  if (!date) return null
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const day = utc.getUTCDay() || 7
  utc.setUTCDate(utc.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1))
  return Math.ceil((((utc.getTime() - yearStart.getTime()) / MS_PER_DAY) + 1) / 7)
}

function isoFromUTCDate(date) {
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`
}

/**
 * The fixed three-calendar-week stage containing a week (or any date in it).
 * The returned week starts are Mondays and are contiguous.
 */
export function stageForWeek(value) {
  const weekStart = weekStartOf(value)
  if (!weekStart) return null
  const date = parseISODate(weekStart)
  const utcMs = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const weeksSinceAnchor = Math.floor((utcMs - STAGE_ANCHOR_MS) / (7 * MS_PER_DAY))
  const stageIndex = Math.floor(weeksSinceAnchor / WEEKS_PER_STAGE)
  const startMs = STAGE_ANCHOR_MS + stageIndex * WEEKS_PER_STAGE * 7 * MS_PER_DAY
  const start = isoFromUTCDate(new Date(startMs))
  const weeks = Array.from({ length: WEEKS_PER_STAGE }, (_, index) => addDays(start, index * 7))
  return { start, end: addDays(start, WEEKS_PER_STAGE * 7 - 1), weeks }
}

export function weekReviewKey(weekStart) {
  return `week:${weekStart}`
}

export function stageReviewKey(stageStart) {
  return `stage:${stageStart}`
}

export function emptyAiSettings() {
  return { enabled: false, consentedAt: 0 }
}

export function emptyWisdomSettings() {
  return { startedOn: '' }
}

export function emptyState() {
  return {
    version: STATE_VERSION,
    records: {},
    reviews: {},
    quotes: {},
    ai: emptyAiSettings(),
    analyses: {},
    wisdom: emptyWisdomSettings(),
    guideSeen: false,
  }
}

/**
 * The wisdom list starts on the day the page first meets the user and keeps
 * that date in the stored state. Older saved states have no wisdom field, so
 * seed it here instead of letting every visit look like day one.
 */
export function ensureWisdomStarted(state, today = todayISO()) {
  if (state && state.wisdom && isValidISODate(state.wisdom.startedOn)) return state
  const fallback = todayISO()
  return { ...state, wisdom: { startedOn: isValidISODate(today) ? today : fallback } }
}

/** The cycle value of one record, or null when actual sleep was not filled in. */
export function cycleOf(record) {
  if (!record || typeof record.sleepMinutes !== 'number' || !Number.isFinite(record.sleepMinutes) || record.sleepMinutes <= 0) return null
  return record.sleepMinutes / CYCLE_MINUTES
}

export function summarizeRecords(records, target) {
  const list = Array.isArray(records) ? records : []
  const withCycles = list.filter(record => cycleOf(record) !== null)
  const totalMinutes = withCycles.reduce((sum, record) => sum + record.sleepMinutes, 0)
  const totalCycles = totalMinutes / CYCLE_MINUTES
  const averageCycles = withCycles.length > 0 ? totalCycles / withCycles.length : null
  const gap = Math.max(0, target - totalCycles)
  return {
    recordDays: list.length,
    cycleDays: withCycles.length,
    totalMinutes,
    totalCycles,
    averageCycles,
    target,
    gap,
    surplus: Math.max(0, totalCycles - target),
    met: totalCycles >= target,
    ratio: target > 0 ? totalCycles / target : 0,
    progressPercent: target > 0 ? Math.min(100, (totalCycles / target) * 100) : 0,
  }
}

export function weekSummary(state, value) {
  const weekStart = weekStartOf(value)
  if (!weekStart) return null
  const dates = weekDates(weekStart)
  const records = dates
    .map(date => state.records[date])
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date))
  return {
    weekStart,
    weekEnd: dates[6],
    dates,
    weekNumber: isoWeekNumber(weekStart),
    records,
    stats: summarizeRecords(records, WEEKLY_TARGET_CYCLES),
  }
}

export function stageSummary(state, value) {
  const stage = stageForWeek(value)
  if (!stage) return null
  const dates = Array.from({ length: WEEKS_PER_STAGE * 7 }, (_, index) => addDays(stage.start, index))
  const records = dates
    .map(date => state.records[date])
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date))
  const weeks = stage.weeks.map(weekStart => {
    const week = weekSummary(state, weekStart)
    return {
      weekStart,
      weekEnd: week.weekEnd,
      recordDays: week.stats.recordDays,
      cycleDays: week.stats.cycleDays,
      totalCycles: week.stats.totalCycles,
      hasRecord: week.stats.recordDays > 0,
      reviewed: Boolean(state.reviews[weekReviewKey(weekStart)]),
    }
  })
  return {
    ...stage,
    dates,
    records,
    weeks,
    reviewedWeeks: weeks.filter(week => week.reviewed).length,
    recordedWeeks: weeks.filter(week => week.hasRecord).length,
    stats: summarizeRecords(records, STAGE_TARGET_CYCLES),
  }
}

/** The stage detail waits until records cover at least two of its three weeks. */
export function stageReportReady(stage) {
  return Number(stage?.recordedWeeks) >= STAGE_REPORT_MIN_RECORDED_WEEKS
}

export function factorLabel(key, t) {
  if (typeof key !== 'string') return ''
  if (key.startsWith(CUSTOM_FACTOR_PREFIX)) return key.slice(CUSTOM_FACTOR_PREFIX.length)
  return t(`factor.${key}`)
}

/**
 * Describe how each observed factor co-occurs with actual-sleep cycles.
 *
 * Nights with a positive actual-sleep duration are compared. Selected
 * factors count as present and unselected factors count as absent. A factor
 * is classified only when the period has enough nights and the factor is
 * seen in enough nights both with and without it; everything else stays
 * explicitly "insufficient sample".
 */
export function analyzeFactors(records) {
  const cycleRecords = (Array.isArray(records) ? records : []).filter(record => cycleOf(record) !== null)
  const nights = cycleRecords
  const byFactor = new Map()

  for (const record of nights) {
    const cycle = cycleOf(record)
    const seen = new Set(Array.isArray(record.factors) ? record.factors.filter(key => typeof key === 'string' && key.length > 0) : [])
    for (const key of seen) {
      const entry = byFactor.get(key) ?? { key, withN: 0, withSum: 0 }
      entry.withN += 1
      entry.withSum += cycle
      byFactor.set(key, entry)
    }
  }

  const total = nights.length
  const items = [...byFactor.values()].map(entry => {
    const withoutN = total - entry.withN
    const withAvg = entry.withN > 0 ? entry.withSum / entry.withN : null
    const withoutAvg = withoutN > 0 ? (nights.reduce((sum, record) => sum + cycleOf(record), 0) - entry.withSum) / withoutN : null
    const diff = withAvg !== null && withoutAvg !== null ? withAvg - withoutAvg : null
    const sufficient = total >= MIN_FACTOR_NIGHTS
      && entry.withN >= MIN_FACTOR_GROUP_NIGHTS
      && withoutN >= MIN_FACTOR_GROUP_NIGHTS
    let status = 'insufficient'
    if (sufficient) {
      if (diff >= FACTOR_DIFFERENCE_THRESHOLD) status = 'favorable'
      else if (diff <= -FACTOR_DIFFERENCE_THRESHOLD) status = 'unfavorable'
      else status = 'unclear'
    }
    return {
      key: entry.key,
      withN: entry.withN,
      withoutN,
      withAvg,
      withoutAvg,
      diff,
      sufficient,
      status,
    }
  })

  return {
    totalNights: total,
    cycleDays: total,
    cycleNights: cycleRecords.length,
    hasEnoughNights: total >= MIN_FACTOR_NIGHTS,
    thresholds: {
      total: MIN_FACTOR_NIGHTS,
      perGroup: MIN_FACTOR_GROUP_NIGHTS,
      difference: FACTOR_DIFFERENCE_THRESHOLD,
    },
    items,
    favorable: items.filter(item => item.status === 'favorable').sort((a, b) => b.diff - a.diff),
    unfavorable: items.filter(item => item.status === 'unfavorable').sort((a, b) => a.diff - b.diff),
    unclear: items.filter(item => item.status === 'unclear').sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff)),
    insufficient: items.filter(item => item.status === 'insufficient').sort((a, b) => b.withN - a.withN),
  }
}

/** Points derive from the data that currently exists; there is no separate ledger to drift. */
export function pointsSummary(state) {
  const recordCount = Object.keys(state.records).length
  const reviewKeys = Object.keys(state.reviews)
  const weekReviewCount = reviewKeys.filter(key => key.startsWith('week:')).length
  const stageReviewCount = reviewKeys.filter(key => key.startsWith('stage:')).length
  return {
    recordCount,
    weekReviewCount,
    stageReviewCount,
    recordPoints: recordCount * POINTS.record,
    weekReviewPoints: weekReviewCount * POINTS.weekReview,
    stageReviewPoints: stageReviewCount * POINTS.stageReview,
    total: recordCount * POINTS.record + weekReviewCount * POINTS.weekReview + stageReviewCount * POINTS.stageReview,
  }
}

function sanitizeReview(review) {
  if (!review || typeof review !== 'object') return null
  return {
    note: typeof review.note === 'string' ? review.note.slice(0, 1000) : '',
    doneAt: Number.isFinite(review.doneAt) ? review.doneAt : 0,
  }
}

/** Turn possibly damaged or older stored JSON into the current state shape. */
export function sanitizeState(value) {
  const state = emptyState()
  if (!value || typeof value !== 'object' || value.version !== STATE_VERSION) return state

  if (value.records && typeof value.records === 'object' && !Array.isArray(value.records)) {
    for (const [date, record] of Object.entries(value.records)) {
      if (!isValidISODate(date) || !record || typeof record !== 'object') continue
      if (!isValidTime(record.bedtime) || !isValidTime(record.waketime)) continue
      const rawSleep = record.sleepMinutes
      const sleepMinutes = rawSleep === null || rawSleep === undefined
        ? null
        : Number.isInteger(rawSleep) && rawSleep > 0 && rawSleep <= 1440 ? normalizeSleepMinutes(rawSleep) : null
      const factors = Array.isArray(record.factors)
        ? [...new Set(record.factors.filter(key => typeof key === 'string' && key.length > 0 && key.length <= 64 && (key.startsWith(CUSTOM_FACTOR_PREFIX) ? key.length > CUSTOM_FACTOR_PREFIX.length : true)))].slice(0, 40)
        : []
      state.records[date] = {
        date,
        bedtime: record.bedtime,
        waketime: record.waketime,
        sleepMinutes,
        state: typeof record.state === 'string' ? record.state : '',
        factors,
        sleepLog: typeof record.sleepLog === 'string' ? record.sleepLog.slice(0, MAX_LOG_LENGTH) : '',
        dreamLog: typeof record.dreamLog === 'string' ? record.dreamLog.slice(0, MAX_LOG_LENGTH) : '',
        successLog: typeof record.successLog === 'string' ? record.successLog.slice(0, MAX_LOG_LENGTH) : '',
        gratitudeLog: typeof record.gratitudeLog === 'string' ? record.gratitudeLog.slice(0, MAX_LOG_LENGTH) : '',
        note: typeof record.note === 'string' ? record.note.slice(0, 300) : '',
        createdAt: Number.isFinite(record.createdAt) ? record.createdAt : 0,
        updatedAt: Number.isFinite(record.updatedAt) ? record.updatedAt : 0,
      }
    }
  }

  if (value.reviews && typeof value.reviews === 'object' && !Array.isArray(value.reviews)) {
    for (const [key, review] of Object.entries(value.reviews)) {
      if (!key.startsWith('week:') && !key.startsWith('stage:')) continue
      const clean = sanitizeReview(review)
      if (clean) state.reviews[key] = clean
    }
  }

  if (value.quotes && typeof value.quotes === 'object' && !Array.isArray(value.quotes)) {
    for (const [date, quoteId] of Object.entries(value.quotes)) {
      if (isValidISODate(date) && typeof quoteId === 'string' && quoteId.length > 0) state.quotes[date] = quoteId
    }
  }

  if (
    value.wisdom
    && typeof value.wisdom === 'object'
    && !Array.isArray(value.wisdom)
    && isValidISODate(value.wisdom.startedOn)
  ) {
    state.wisdom = { startedOn: value.wisdom.startedOn }
  }

  if (value.guideSeen === true) state.guideSeen = true

  if (value.ai && typeof value.ai === 'object' && !Array.isArray(value.ai)) {
    const consentedAt = Number.isFinite(value.ai.consentedAt) && value.ai.consentedAt > 0 ? value.ai.consentedAt : 0
    state.ai = { enabled: value.ai.enabled === true && consentedAt > 0, consentedAt }
  }

  if (value.analyses && typeof value.analyses === 'object' && !Array.isArray(value.analyses)) {
    for (const [key, entry] of Object.entries(value.analyses)) {
      if (!/^(week|stage):\d{4}-\d{2}-\d{2}$/.test(key)) continue
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue
      if (!Number.isInteger(entry.version) || entry.version <= 0) continue
      const fingerprint = typeof entry.fingerprint === 'string' ? entry.fingerprint.slice(0, 80) : ''
      const seen = typeof entry.seen === 'string' ? entry.seen.slice(0, 500) : ''
      const observation = typeof entry.observation === 'string' ? entry.observation.slice(0, 2000) : ''
      const suggestion = typeof entry.suggestion === 'string' ? entry.suggestion.slice(0, 1000) : ''
      const closing = typeof entry.closing === 'string' ? entry.closing.slice(0, 500) : ''
      if (!fingerprint || !seen || !observation || !suggestion || !closing) continue
      state.analyses[key] = {
        version: entry.version,
        fingerprint,
        seen,
        observation,
        suggestion,
        closing,
        generatedAt: Number.isFinite(entry.generatedAt) ? entry.generatedAt : 0,
        provider: typeof entry.provider === 'string' ? entry.provider.slice(0, 100) : '',
        model: typeof entry.model === 'string' ? entry.model.slice(0, 200) : '',
      }
    }
  }

  return state
}

/** The latest date ("YYYY-MM-DD") whose record and quote both exist, or null. */
export function latestQuoteDate(state) {
  const dates = Object.keys(state.quotes)
    .filter(date => isValidISODate(date) && state.records && state.records[date])
    .sort()
  return dates.length ? dates[dates.length - 1] : null
}

/** All cycle-qualified records from a week, used by the analysis helper. */
export function recordsForWeek(state, weekStart) {
  return weekSummary(state, weekStart)?.records ?? []
}
