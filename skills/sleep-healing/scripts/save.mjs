#!/usr/bin/env node
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { summarizeState } from './summary.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SKILL_ROOT = path.resolve(HERE, '..')
const TEMPLATE_PATH = path.join(SKILL_ROOT, 'assets', 'sleep-log.json')
const QUOTES_PATH = path.join(SKILL_ROOT, 'references', 'morning-quotes.md')
const STATE_IDS = ['energized', 'steady', 'tired', 'foggy', 'tense', 'low']
const FACTOR_IDS = ['caffeine', 'alcohol', 'lateMeal', 'screens', 'hardExercise', 'stress', 'nap', 'regularRoutine', 'reading', 'windDown', 'calmRoom', 'daylight']
const CUSTOM_FACTOR_PREFIX = 'custom:'
const TEXT_LIMITS = { sleepLog: 500, dreamLog: 500, successLog: 500, gratitudeLog: 500, note: 200 }
const PATCH_KEYS = new Set([
  'date', 'bedtime', 'waketime', 'sleepMinutes', 'state', 'factors',
  ...Object.keys(TEXT_LIMITS), 'quoteId', 'lastAdvice', 'lastPractice',
])
const USAGE = `用法：
  node save.mjs --store <sleep-log.json> [--input <patch.json>] [--create] [--dry-run] [--now <毫秒>] [--today <YYYY-MM-DD>]
  < patch.json | node save.mjs --store <sleep-log.json>

一次只校验并保存一条记录。新记录至少包含 date、bedtime、waketime。
--create 允许在档案不存在时用空白模板新建；--dry-run 只预览，不写文件。
成功时输出 {ok:true, action, record, quote, skill, ...}；失败时输出 {ok:false, error}。
`

class CliError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'CliError'
    this.code = code
  }
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function has(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key)
}

function parseArgs(argv) {
  const options = { store: null, input: null, create: false, dryRun: false, now: Date.now(), today: null }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--help' || arg === '-h') {
      options.help = true
    } else if (arg === '--create') {
      options.create = true
    } else if (arg === '--dry-run') {
      options.dryRun = true
    } else if (arg === '--store' || arg === '--input' || arg === '--now' || arg === '--today') {
      const value = argv[index + 1]
      if (value === undefined || value.startsWith('--')) throw new CliError('USAGE', `${arg} 后面缺少值。`)
      index += 1
      if (arg === '--store') options.store = value
      else if (arg === '--input') options.input = value
      else if (arg === '--now') options.now = Number(value)
      else options.today = value
    } else {
      throw new CliError('USAGE', `不认识的参数：${arg}`)
    }
  }
  if (options.help) return options
  if (!options.store) throw new CliError('USAGE', '请用 --store 指定睡眠档案路径。')
  if (!Number.isFinite(options.now) || options.now < 0) throw new CliError('USAGE', '--now 必须是非负的毫秒时间戳。')
  options.now = Math.floor(options.now)
  if (options.today !== null && !isValidDate(options.today)) throw new CliError('USAGE', '--today 必须是有效的 YYYY-MM-DD。')
  return options
}

function expandHome(value) {
  if (value === '~') return os.homedir()
  if (value.startsWith('~/')) return path.join(os.homedir(), value.slice(2))
  return value
}

function localDate(ms) {
  const date = new Date(ms)
  const pad = number => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function isValidDate(value) {
  if (typeof value !== 'string') return false
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
}

function minutes(value) {
  const match = typeof value === 'string' ? value.match(/^(\d{2}):(\d{2})$/) : null
  if (!match) return null
  const hour = Number(match[1])
  const minute = Number(match[2])
  if (hour > 23 || minute > 59) return null
  return hour * 60 + minute
}

function isValidTime(value) {
  return minutes(value) !== null
}

function inBedMinutes(bedtime, waketime) {
  const bed = minutes(bedtime)
  const wake = minutes(waketime)
  if (bed === null || wake === null || bed === wake) return null
  return wake > bed ? wake - bed : wake + 1440 - bed
}

function normalizeSleepMinutes(value) {
  if (value === null) return null
  if (!Number.isInteger(value) || value < 1 || value > 1440) {
    throw new CliError('INVALID_SLEEP', 'sleepMinutes 应为 1–1440 的整数分钟，或 null（不知道）。')
  }
  // 与网页版相同：取最近的 45 分钟（0.5 周期），最少 0.5 周期，最多 16 周期。
  const cycles = Math.min(16, Math.max(0.5, Math.round(value / 45) / 2))
  return cycles * 90
}

function parseQuotes() {
  const text = fs.readFileSync(QUOTES_PATH, 'utf8')
  const quotes = []
  let current = null
  for (const line of text.split(/\r?\n/)) {
    const heading = line.match(/^### `([^`]+)`\s*$/)
    if (heading) {
      if (current) quotes.push(current)
      current = { id: heading[1], text: '', source: '' }
    } else if (current && !current.text && line.startsWith('> ')) {
      current.text = line.slice(2).trim()
    } else if (current && !current.source && line.startsWith('出处：')) {
      current.source = line.slice('出处：'.length).trim()
    }
  }
  if (current) quotes.push(current)
  return quotes.filter(quote => quote.id && quote.text)
}

function quoteResult(quote, added) {
  return quote ? { id: quote.id, text: quote.text, source: quote.source, added } : null
}

function pickAndSaveQuote(state, date, requestedId, warnings) {
  const quotes = parseQuotes()
  const byId = new Map(quotes.map(quote => [quote.id, quote]))
  const existing = typeof state.quotes[date] === 'string' ? state.quotes[date].trim() : ''
  if (existing) {
    if (requestedId && requestedId !== existing) warnings.push('这一天已有晨间句，本次没有更换。')
    return { quote: byId.get(existing) ?? { id: existing, text: '', source: '' }, added: false }
  }
  if (state.quotes[date] !== undefined && state.quotes[date] !== null && state.quotes[date] !== '') {
    warnings.push('quotes 里这一天已有非文本值，未覆盖。')
    return { quote: null, added: false }
  }

  const used = new Set(Object.values(state.quotes).filter(value => typeof value === 'string' && value))
  let chosen = null
  if (requestedId) {
    if (typeof requestedId !== 'string') throw new CliError('INVALID_QUOTE', 'quoteId 应为字符串。')
    chosen = byId.get(requestedId)
    if (!chosen) throw new CliError('INVALID_QUOTE', `找不到 quoteId：${requestedId}`)
    if (used.has(requestedId)) throw new CliError('QUOTE_USED', '这句晨间句已经在别的日期用过了，请换一条没用过的。')
  } else {
    const unused = quotes.filter(quote => !used.has(quote.id))
    if (unused.length > 0) {
      let hash = 0
      for (const char of date) hash = (hash * 31 + char.codePointAt(0)) >>> 0
      chosen = unused[hash % unused.length]
    }
  }
  if (!chosen) return { quote: null, added: false }
  state.quotes[date] = chosen.id
  return { quote: chosen, added: true }
}

function normalizeNewPatch(patch) {
  if (!isPlainObject(patch) || Array.isArray(patch)) throw new CliError('INVALID_PATCH', '保存内容应是一个 JSON 对象。')
  for (const key of Object.keys(patch)) {
    if (!PATCH_KEYS.has(key)) {
      throw new CliError('INVALID_PATCH', `不认识的字段：${key}。日期和创建/更新时间由脚本处理，不能直接传入。`)
    }
  }
  const normalized = { ...patch }
  if (!has(normalized, 'date')) throw new CliError('MISSING_DATE', '保存内容缺少 date（醒来那天，YYYY-MM-DD）。')
  if (!isValidDate(normalized.date)) throw new CliError('INVALID_DATE', `日期无效：${normalized.date}（应为 YYYY-MM-DD）。`)
  if (has(normalized, 'bedtime')) {
    if (typeof normalized.bedtime !== 'string' || !isValidTime(normalized.bedtime.trim())) throw new CliError('INVALID_TIME', 'bedtime 应为 24 小时制 HH:mm。')
    normalized.bedtime = normalized.bedtime.trim()
  }
  if (has(normalized, 'waketime')) {
    if (typeof normalized.waketime !== 'string' || !isValidTime(normalized.waketime.trim())) throw new CliError('INVALID_TIME', 'waketime 应为 24 小时制 HH:mm。')
    normalized.waketime = normalized.waketime.trim()
  }
  if (has(normalized, 'sleepMinutes')) {
    if (normalized.sleepMinutes !== null) normalizeSleepMinutes(normalized.sleepMinutes)
  }
  if (has(normalized, 'state')) {
    if (normalized.state === null) normalized.state = ''
    if (typeof normalized.state !== 'string' || (normalized.state !== '' && !STATE_IDS.includes(normalized.state))) {
      throw new CliError('INVALID_STATE', `状态无效：${String(normalized.state)}。允许为空或：${STATE_IDS.join('、')}。`)
    }
  }
  if (has(normalized, 'factors')) {
    if (!Array.isArray(normalized.factors)) throw new CliError('INVALID_FACTOR', 'factors 应为字符串数组。')
    const factors = []
    for (const value of normalized.factors) {
      if (typeof value !== 'string') throw new CliError('INVALID_FACTOR', 'factors 里只能放字符串。')
      const factor = value.trim()
      if (!factor) throw new CliError('INVALID_FACTOR', 'factors 里不能有空值。')
      if (factor.startsWith(CUSTOM_FACTOR_PREFIX)) {
        if (factor.length === CUSTOM_FACTOR_PREFIX.length) throw new CliError('INVALID_FACTOR', '自定义因素要写成 custom:用户原话，不能只有前缀。')
      } else if (!FACTOR_IDS.includes(factor)) {
        throw new CliError('INVALID_FACTOR', `不认识的因素：${factor}。请用预设 id，或把原话写成 custom:原话。`)
      }
      if (factor.length > 64) throw new CliError('INVALID_FACTOR', '因素最长为 64 个字符。')
      if (!factors.includes(factor)) factors.push(factor)
    }
    if (factors.length > 40) throw new CliError('INVALID_FACTOR', '一条记录最多 40 个因素。')
    normalized.factors = factors
  }
  for (const [key, limit] of Object.entries(TEXT_LIMITS)) {
    if (!has(normalized, key)) continue
    if (typeof normalized[key] !== 'string') throw new CliError('INVALID_TEXT', `${key} 应为文本。`)
    const value = normalized[key].trim()
    if (value.length > limit) throw new CliError('TEXT_TOO_LONG', `${key} 最多 ${limit} 个字；这条有 ${value.length} 个字，请先缩短，不能悄悄截断。`)
    normalized[key] = value
  }
  for (const key of ['lastAdvice', 'lastPractice']) {
    if (!has(normalized, key)) continue
    if (typeof normalized[key] !== 'string') throw new CliError('INVALID_PATCH', `${key} 应为字符串。`)
    normalized[key] = normalized[key].trim()
    if (normalized[key].length > 120) throw new CliError('INVALID_PATCH', `${key} 太长了，只会放一个提醒/练习的 key。`)
  }
  if (has(normalized, 'quoteId')) {
    if (typeof normalized.quoteId !== 'string' || !normalized.quoteId.trim()) throw new CliError('INVALID_QUOTE', 'quoteId 应为非空字符串；不想指定可以不写。')
    normalized.quoteId = normalized.quoteId.trim()
  }
  return normalized
}

function validateRecord(record) {
  if (!isPlainObject(record)) throw new CliError('INVALID_RECORD', '这条记录不是一个对象。')
  if (!isValidDate(record.date)) throw new CliError('INVALID_DATE', `记录日期无效：${String(record.date)}。`)
  if (typeof record.bedtime !== 'string' || !isValidTime(record.bedtime)) throw new CliError('INVALID_TIME', '上床时间应为 24 小时制 HH:mm。')
  if (typeof record.waketime !== 'string' || !isValidTime(record.waketime)) throw new CliError('INVALID_TIME', '起床时间应为 24 小时制 HH:mm。')
  if (record.bedtime === record.waketime) throw new CliError('INVALID_TIME', '上床和起床时间不能相同。')
  const window = inBedMinutes(record.bedtime, record.waketime)
  if (record.sleepMinutes === null) {
    // 不知道实际睡了多久也允许保存。
  } else {
    const normalized = normalizeSleepMinutes(record.sleepMinutes)
    record.sleepMinutes = normalized
    const maxCycles = Math.max(0.5, Math.min(16, Math.ceil(window / 45) / 2))
    if (normalized > maxCycles * 90) {
      throw new CliError('SLEEP_TOO_LONG', `实际睡眠（取整后 ${normalized} 分钟）超过了这次在床 ${window} 分钟窗口允许的上限（${maxCycles * 90} 分钟）。请检查时间或实际睡眠。`)
    }
  }
  if (!STATE_IDS.includes(record.state) && record.state !== '') throw new CliError('INVALID_STATE', '状态不在允许值内。')
  if (!Array.isArray(record.factors)) throw new CliError('INVALID_FACTOR', 'factors 应为数组。')
  for (const key of Object.keys(TEXT_LIMITS)) {
    if (typeof record[key] !== 'string') throw new CliError('INVALID_TEXT', `${key} 应为文本。`)
  }
  return record
}

function readStateFile(store, options) {
  if (!fs.existsSync(store)) {
    if (!options.create) throw new CliError('STORE_NOT_FOUND', `档案不存在：${store}。确认路径；如果这是第一次记录，加 --create。`)
    const template = JSON.parse(fs.readFileSync(TEMPLATE_PATH, 'utf8'))
    return { raw: template, envelope: null, isNewFile: true }
  }
  let raw
  try {
    raw = JSON.parse(fs.readFileSync(store, 'utf8'))
  } catch (error) {
    throw new CliError('STORE_READ', `读不了档案：${error.message}。不会覆盖原文件。`)
  }
  const envelope = isPlainObject(raw) && raw.version !== 1 && isPlainObject(raw.state) ? raw : null
  return { raw, envelope, isNewFile: false }
}

function describeChangedFields(before, after) {
  if (!before) return Object.keys(after).filter(key => !['createdAt', 'updatedAt'].includes(key))
  const fields = []
  for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
    if (key === 'createdAt' || key === 'updatedAt') continue
    if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) fields.push(key)
  }
  return fields
}

function prepareSave(raw, patch, options) {
  const envelope = isPlainObject(raw) && raw.version !== 1 && isPlainObject(raw.state) ? raw : null
  const state = envelope ? raw.state : raw
  if (!isPlainObject(state) || state.version !== 1) throw new CliError('ARCHIVE_INVALID', '这不是有效的睡眠疗愈档案（需要 version: 1）。不会修改原文件。')
  if (!isPlainObject(state.records)) throw new CliError('ARCHIVE_INVALID', '档案缺少 records 对象。不会修改原文件。')
  if (!isPlainObject(state.quotes)) throw new CliError('ARCHIVE_INVALID', '档案缺少 quotes 对象。不会修改原文件。')
  if (state.skill === undefined) state.skill = {}
  if (!isPlainObject(state.skill)) throw new CliError('ARCHIVE_INVALID', '档案里的 skill 不是对象。不会修改原文件。')
  if (state.wisdom === undefined) state.wisdom = {}
  if (!isPlainObject(state.wisdom)) throw new CliError('ARCHIVE_INVALID', '档案里的 wisdom 不是对象。不会修改原文件。')

  const today = options.today ?? localDate(options.now)
  if (patch.date > today) throw new CliError('FUTURE_DATE', `日期 ${patch.date} 在今天 ${today} 之后。请确认是否把醒来日期写错了。`)
  const existed = has(state.records, patch.date)
  const before = existed ? state.records[patch.date] : null
  if (existed && !isPlainObject(before)) throw new CliError('INVALID_RECORD', `档案中 ${patch.date} 的记录格式不对，未修改。`)
  if (!existed && (!has(patch, 'bedtime') || !has(patch, 'waketime'))) {
    throw new CliError('MISSING_TIME', '新记录需要 bedtime 和 waketime（要保存的这一晚上床、起床时间）。')
  }

  const record = existed
    ? { ...before }
    : {
        date: patch.date,
        bedtime: '',
        waketime: '',
        sleepMinutes: null,
        state: '',
        factors: [],
        sleepLog: '',
        dreamLog: '',
        note: '',
        successLog: '',
        gratitudeLog: '',
        createdAt: options.now,
        updatedAt: options.now,
      }
  for (const key of ['bedtime', 'waketime', 'sleepMinutes', 'state', 'factors', ...Object.keys(TEXT_LIMITS)]) {
    if (has(patch, key)) record[key] = patch[key]
  }
  record.date = patch.date
  record.createdAt = existed && Number.isFinite(before.createdAt) ? before.createdAt : options.now
  record.updatedAt = options.now
  for (const [key, limit] of Object.entries(TEXT_LIMITS)) {
    if (record[key] === undefined) record[key] = ''
    if (typeof record[key] === 'string' && has(patch, key) && patch[key].length > limit) {
      throw new CliError('TEXT_TOO_LONG', `${key} 最多 ${limit} 个字，请缩短。`)
    }
  }
  validateRecord(record)
  const changedFields = describeChangedFields(existed ? before : null, record)

  const warnings = []
  const quoteChoice = pickAndSaveQuote(state, patch.date, patch.quoteId, warnings)

  for (const key of ['lastAdvice', 'lastPractice']) {
    if (has(patch, key)) state.skill[key] = patch[key]
  }
  if (!state.skill.startedOn) state.skill.startedOn = today
  if (!state.wisdom.startedOn) state.wisdom.startedOn = today
  state.skill.updatedAt = options.now

  // 保持和网页版/摘要脚本相同的字段外形；如果原档案里有网页额外字段，原样保留。
  state.records[patch.date] = record
  // 用摘要脚本做一次独立读取校验；它失败就不会写入。
  summarizeState(state, { date: today, now: options.now })

  return {
    state,
    envelope,
    record,
    quoteChoice,
    warnings,
    changedFields,
    existed,
    today,
  }
}

function writeStore(store, raw) {
  const directory = path.dirname(store)
  fs.mkdirSync(directory, { recursive: true })
  const temporary = `${store}.${process.pid}.${Date.now()}.tmp`
  try {
    fs.writeFileSync(temporary, `${JSON.stringify(raw, null, 2)}\n`, { encoding: 'utf8', mode: 0o600 })
    fs.renameSync(temporary, store)
  } catch (error) {
    try { fs.rmSync(temporary, { force: true }) } catch {}
    throw new CliError('STORE_WRITE', `没有写入成功：${error.message}`)
  }
}

function readInput(inputPath) {
  let text
  try {
    if (inputPath) text = fs.readFileSync(path.resolve(expandHome(inputPath)), 'utf8')
    else {
      if (process.stdin.isTTY) throw new CliError('USAGE', '没有提供 --input，也没有从标准输入收到保存内容。')
      text = fs.readFileSync(0, 'utf8')
    }
  } catch (error) {
    if (error instanceof CliError) throw error
    throw new CliError('INPUT_READ', `读不了保存内容：${error.message}`)
  }
  try {
    return JSON.parse(text.replace(/^\uFEFF/, ''))
  } catch (error) {
    throw new CliError('INPUT_JSON', `保存内容不是有效 JSON：${error.message}`)
  }
}

function run(argv) {
  const options = parseArgs(argv)
  if (options.help) return { help: USAGE }
  const store = path.resolve(expandHome(options.store))
  const patch = normalizeNewPatch(readInput(options.input))
  const { raw, isNewFile } = readStateFile(store, options)
  // prepareSave 直接修改读到的对象；有网页备份外层时也只改其中的 state。
  const prepared = prepareSave(raw, patch, options)
  if (!options.dryRun) writeStore(store, raw)

  const quote = prepared.quoteChoice.quote
    ? quoteResult(prepared.quoteChoice.quote, prepared.quoteChoice.added)
    : null
  const action = (prepared.existed ? 'updated' : 'created')
  return {
    ok: true,
    dryRun: options.dryRun,
    action: options.dryRun ? `would-${action}` : action,
    store,
    date: patch.date,
    record: prepared.record,
    quote,
    skill: prepared.state.skill,
    changedFields: prepared.changedFields,
    warnings: prepared.warnings,
    createdNewFile: isNewFile && !options.dryRun,
    today: prepared.today,
  }
}

function main() {
  try {
    const result = run(process.argv.slice(2))
    if (result.help) {
      process.stdout.write(result.help)
      return
    }
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)
  } catch (error) {
    const expected = error instanceof CliError
    process.stdout.write(`${JSON.stringify({ ok: false, error: { code: expected ? error.code : 'UNEXPECTED', message: error.message } }, null, 2)}\n`)
    process.exitCode = expected ? 2 : 1
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
