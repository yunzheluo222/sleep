#!/usr/bin/env node
// Summarise a Sleep Healing state file for a Skill conversation.
// No dependencies. Usage:
//   node scripts/summary.mjs ~/sleep-healing-data/sleep-log.json --date 2027-01-01
// Also accepts a web backup envelope ({app, formatVersion, state}).
import { readFile } from 'node:fs/promises'
import { realpathSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const MS_DAY = 86400000
const CYCLE_MINUTES = 90
const WEEK_REF = { low: 30, high: 35 }
const STAGE_REF = 105
const STAGE_WEEKS = 3
const STAGE_ANCHOR = Date.UTC(1970, 0, 5)
const MIN_FACTOR_NIGHTS = 6
const MIN_FACTOR_GROUP_NIGHTS = 3
const FACTOR_DIFFERENCE_THRESHOLD = 0.5

const isDate = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [y, m, d] = value.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d
}
const isTime = value => typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
const stamp = value => {
  const [y, m, d] = value.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}
const iso = ms => new Date(ms).toISOString().slice(0, 10)
const addDays = (value, n) => iso(stamp(value) + n * MS_DAY)

function localDate(date = new Date()) {
  const pad = n => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function weekStartOf(value) {
  if (!isDate(value)) return null
  const day = new Date(stamp(value)).getUTCDay() || 7
  return addDays(value, 1 - day)
}

function stageForWeek(value) {
  const weekStart = weekStartOf(value)
  if (!weekStart) return null
  const weeksSince = Math.floor((stamp(weekStart) - STAGE_ANCHOR) / (7 * MS_DAY))
  const stageIndex = Math.floor(weeksSince / STAGE_WEEKS)
  const start = iso(STAGE_ANCHOR + stageIndex * STAGE_WEEKS * 7 * MS_DAY)
  return { start, end: addDays(start, STAGE_WEEKS * 7 - 1), weeks: Array.from({ length: STAGE_WEEKS }, (_, i) => addDays(start, i * 7)) }
}

const round = (value, digits = 2) => {
  if (value === null || value === undefined || !Number.isFinite(value)) return null
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function cyclesOf(record) {
  return Number.isFinite(record?.sleepMinutes) && record.sleepMinutes > 0 ? record.sleepMinutes / CYCLE_MINUTES : null
}

function summarize(records, reference) {
  const cycleRecords = records.filter(record => cyclesOf(record) !== null)
  const totalCycles = cycleRecords.reduce((sum, record) => sum + record.sleepMinutes, 0) / CYCLE_MINUTES
  return {
    recordDays: records.length,
    cycleDays: cycleRecords.length,
    totalCycles: round(totalCycles),
    averageCycles: cycleRecords.length ? round(totalCycles / cycleRecords.length) : null,
    reference,
  }
}

function factorItems(records) {
  const nights = records.filter(record => cyclesOf(record) !== null)
  const byFactor = new Map()
  for (const record of nights) {
    const seen = new Set(Array.isArray(record.factors) ? record.factors.filter(key => typeof key === 'string' && key.length > 0) : [])
    for (const key of seen) {
      const entry = byFactor.get(key) ?? { key, withN: 0, withSum: 0 }
      entry.withN += 1
      entry.withSum += record.sleepMinutes / CYCLE_MINUTES
      byFactor.set(key, entry)
    }
  }
  const total = nights.length
  const totalMinutes = nights.reduce((sum, record) => sum + record.sleepMinutes, 0)
  const items = [...byFactor.values()].map(entry => {
    const withoutN = total - entry.withN
    const withAvg = entry.withN > 0 ? entry.withSum / entry.withN : null
    const withoutAvg = withoutN > 0 ? (totalMinutes - entry.withSum * CYCLE_MINUTES) / CYCLE_MINUTES / withoutN : null
    const diff = withAvg !== null && withoutAvg !== null ? withAvg - withoutAvg : null
    const sufficient = total >= MIN_FACTOR_NIGHTS && entry.withN >= MIN_FACTOR_GROUP_NIGHTS && withoutN >= MIN_FACTOR_GROUP_NIGHTS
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
      withAvg: round(withAvg),
      withoutAvg: round(withoutAvg),
      diff: round(diff),
      sufficient,
      status,
    }
  })
  return {
    totalNights: total,
    hasEnoughNights: total >= MIN_FACTOR_NIGHTS,
    thresholds: { total: MIN_FACTOR_NIGHTS, perGroup: MIN_FACTOR_GROUP_NIGHTS, difference: FACTOR_DIFFERENCE_THRESHOLD },
    items,
    favorable: items.filter(item => item.status === 'favorable').sort((a, b) => b.diff - a.diff),
    unfavorable: items.filter(item => item.status === 'unfavorable').sort((a, b) => a.diff - b.diff),
    unclear: items.filter(item => item.status === 'unclear').sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff)),
    insufficient: items.filter(item => item.status === 'insufficient').sort((a, b) => b.withN - a.withN),
  }
}

function recentWakeRange(records, today) {
  const start = addDays(today, -6)
  const latest = records.filter(record => record.date >= start && record.date <= today && isTime(record.waketime))
  if (!latest.length) return { start, end: today, recordDays: 0, wakeRange: null }
  const minutes = value => { const [h, m] = value.split(':').map(Number); return h * 60 + m }
  const sorted = latest.map(record => record.waketime).sort((a, b) => minutes(a) - minutes(b))
  return {
    start,
    end: today,
    recordDays: latest.length,
    wakeRange: {
      earliest: sorted[0],
      latest: sorted[sorted.length - 1],
      spreadMinutes: minutes(sorted[sorted.length - 1]) - minutes(sorted[0]),
    },
  }
}

export function summarizeState(input, { date, now = Date.now() } = {}) {
  const state = input?.state && !input.version ? input.state : input
  if (!state || typeof state !== 'object' || state.version !== 1) throw new Error('不是有效的睡眠疗愈档案（需要 version: 1）。')
  const today = date ?? localDate(new Date(now))
  if (!isDate(today)) throw new Error(`日期无效：${today}（应为 YYYY-MM-DD）。`)
  const rawRecords = state.records && typeof state.records === 'object' && !Array.isArray(state.records) ? state.records : {}
  const ignoredRecords = []
  const records = []
  for (const [key, record] of Object.entries(rawRecords)) {
    if (!isDate(key) || !record || record.date !== key || !isTime(record.bedtime) || !isTime(record.waketime) || record.bedtime === record.waketime) {
      ignoredRecords.push(key)
      continue
    }
    records.push(record)
  }
  records.sort((a, b) => a.date.localeCompare(b.date))

  const weekStart = weekStartOf(today)
  const weekEnd = addDays(weekStart, 6)
  const weekRecords = records.filter(record => record.date >= weekStart && record.date <= weekEnd)
  const week = { weekStart, weekEnd, ...summarize(weekRecords, WEEK_REF) }

  const stageInfo = stageForWeek(today)
  const stageDates = new Set(Array.from({ length: STAGE_WEEKS * 7 }, (_, i) => addDays(stageInfo.start, i)))
  const stageRecords = records.filter(record => stageDates.has(record.date))
  const weekHasRecord = weekStartValue => records.some(record => record.date >= weekStartValue && record.date <= addDays(weekStartValue, 6))
  const weeks = stageInfo.weeks.map(weekStartValue => {
    const weekRecordsForStage = records.filter(record => record.date >= weekStartValue && record.date <= addDays(weekStartValue, 6))
    return {
      weekStart: weekStartValue,
      ...summarize(weekRecordsForStage, WEEK_REF),
      reviewed: Boolean(state.reviews?.[`week:${weekStartValue}`]),
    }
  })
  const recordedWeeks = stageInfo.weeks.filter(weekHasRecord).length
  const stage = {
    start: stageInfo.start,
    end: stageInfo.end,
    weeks,
    recordedWeeks,
    reviewedWeeks: weeks.filter(week => week.reviewed).length,
    reportReady: recordedWeeks >= 2,
    ...summarize(stageRecords, STAGE_REF),
  }

  const latestRecord = records[records.length - 1] ?? null
  const skillInput = state.skill && typeof state.skill === 'object' ? state.skill : {}
  return {
    ok: true,
    today,
    now,
    week,
    stage,
    factors: factorItems(records),
    recent7: recentWakeRange(records, today),
    allTime: summarize(records, null),
    latest: latestRecord ? {
      date: latestRecord.date,
      cycles: round(cyclesOf(latestRecord)),
      state: latestRecord.state || '',
      factors: Array.isArray(latestRecord.factors) ? latestRecord.factors : [],
      updatedAt: Number.isFinite(latestRecord.updatedAt) ? latestRecord.updatedAt : 0,
    } : null,
    skill: {
      startedOn: skillInput.startedOn || '',
      wakeGoal: skillInput.wakeGoal || '',
      chronotype: skillInput.chronotype || 'unknown',
      lastAdvice: skillInput.lastAdvice || '',
      lastPractice: skillInput.lastPractice || '',
    },
    ignoredRecords,
  }
}

async function main() {
  const args = process.argv.slice(2)
  let file = null
  let date = null
  let now = Date.now()
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i]
    if (arg === '--date') date = args[++i]
    else if (arg === '--now') now = Number(args[++i])
    else if (arg === '--help' || arg === '-h') {
      console.log('用法: node summary.mjs <sleep-log.json> [--date YYYY-MM-DD] [--now 毫秒时间戳]')
      return
    } else if (!arg.startsWith('--') && !file) file = arg
    else throw new Error(`不认识的参数：${arg}`)
  }
  if (!file) throw new Error('请给出档案文件路径，例如 node summary.mjs ~/sleep-healing-data/sleep-log.json')
  if (!Number.isFinite(now)) throw new Error('--now 必须是毫秒时间戳。')
  const absolute = resolve(file)
  let parsed
  try {
    parsed = JSON.parse(await readFile(absolute, 'utf8'))
  } catch (error) {
    throw new Error(`读不了档案 ${absolute}：${error.message}`)
  }
  const result = summarizeState(parsed, { date, now: Math.floor(now) })
  console.log(JSON.stringify({ ...result, file: absolute }, null, 2))
}

function isEntryPoint() {
  if (!process.argv[1]) return false
  try {
    return realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url))
  } catch {
    return false
  }
}

if (isEntryPoint()) {
  main().catch(error => {
    console.error(JSON.stringify({ ok: false, error: error.message }))
    process.exitCode = 1
  })
}
