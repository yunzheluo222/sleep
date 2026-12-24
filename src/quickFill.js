import {
  CYCLE_MINUTES,
  FACTOR_IDS,
  HALF_CYCLE_MINUTES,
  MAX_SLEEP_CYCLES,
  STATE_IDS,
} from './model.js'

/**
 * Parse a pasted sleep check-in into a partial record.
 *
 * This is deliberately conservative: a field is returned only when its value
 * was found in the text. It never invents a time, state or diary section.
 * The record dialog shows the parsed values for confirmation before saving.
 */

const CN = '[零〇○一二两三四五六七八九十]+'
const CN_DIGITS = {
  '零': 0, '〇': 0, '○': 0, '一': 1, '二': 2, '两': 2, '三': 3, '四': 4,
  '五': 5, '六': 6, '七': 7, '八': 8, '九': 9,
}

const DIARY_KEYS = ['sleepLog', 'dreamLog', 'successLog', 'gratitudeLog', 'note']

const SECTION_ALIASES = [
  ['sleepData', ['睡眠数据', '睡眠数据记录', '睡眠情况', '睡眠信息', 'sleep data', 'sleep summary']],
  ['sleepLog', ['睡眠记录', '睡眠日记', '睡眠情况记录', 'sleep notes', 'sleep note', 'sleep log']],
  ['dreamLog', ['梦境记录', '梦境日记', '梦的记录', 'dream notes', 'dream note', 'dream log']],
  ['successLog', ['成功日记', '成功记录', '今日成功', '成功小事', 'success diary', 'success log']],
  ['gratitudeLog', ['感恩日记', '感恩记录', '今日感恩', '感谢日记', 'gratitude diary', 'gratitude log']],
  ['note', ['当下觉察', '此刻觉察', '当下感受', '当下记录', '此刻感受', 'present awareness', 'reflection']],
]

const ALL_ALIASES = SECTION_ALIASES
  .flatMap(([key, aliases]) => aliases.map(alias => ({ key, alias })))
  .sort((a, b) => b.alias.length - a.alias.length)

const FACTOR_MATCHERS = [
  { id: 'caffeine', words: ['咖啡因', '咖啡', '拿铁', '美式', '浓茶', '奶茶', '能量饮料', '功能性饮料'] },
  { id: 'alcohol', words: ['喝酒', '饮酒', '酒精', '啤酒', '红酒', '白酒', '鸡尾酒', '威士忌', '伏特加', '米酒', '梅子酒'] },
  { id: 'lateMeal', words: ['宵夜', '夜宵', '吃得太饱', '吃太饱', '吃得很饱', '吃得过饱', '吃撑', '睡前吃东西', '晚饭太晚', '晚饭吃得太晚'] },
  {
    id: 'screens',
    words: ['刷手机', '玩手机', '看手机', '刷视频', '刷短视频', '追剧', '打游戏', '玩游戏', '看屏幕', '强光', '屏幕'],
    patterns: [
      /刷[^。\n]{0,5}手机/,
      /玩[^。\n]{0,5}手机/,
      /看[^。\n]{0,5}手机/,
      /刷[^。\n]{0,5}(?:视频|短视频)/,
      /玩[^。\n]{0,5}游戏/,
    ],
  },
  { id: 'hardExercise', words: ['剧烈运动', '高强度运动', '撸铁', '力量训练', 'HIIT', '夜跑', '睡前跑步', '睡前健身'] },
  { id: 'stress', words: ['压力大', '压力很大', '有压力', '焦虑', '想太多', '胡思乱想', '反复思虑', '心事', '心烦', '紧张'] },
  { id: 'nap', words: ['午睡', '午休', '午觉', '小睡', '打盹', '打瞌睡', '白天睡'] },
  { id: 'regularRoutine', words: ['规律作息', '作息规律', '定时睡', '按时睡', '按时睡觉', '固定时间睡'] },
  { id: 'reading', words: ['睡前阅读'], patterns: [/睡前[^。\n]{0,8}(?:看书|读书|阅读|翻书)/] },
  { id: 'windDown', words: ['放松练习', '呼吸练习', '深呼吸', '冥想', '正念', '拉伸', '泡脚', '瑜伽', '听轻音乐'] },
  { id: 'calmRoom', words: ['环境安静', '很安静', '安静', '昏暗', '遮光', '隔音', '黑暗', '房间很黑'] },
  { id: 'daylight', words: ['晒太阳', '白天户外', '户外活动', '白天出门', '日照', '阳光'] },
]

const STATE_MATCHERS = [
  ['energized', ['精力充沛', '精神饱满', '精力很好', '精力不错', '元气满满', '神清气爽', '充满活力', '状态很好', '状态不错', '睡得很好', '睡得不错', '休息好了', '休息得很好', '恢复得不错', '神采奕奕']],
  ['steady', ['平稳', '平静', '放松', '状态还好', '状态一般', '还可以', '挺好', '正常', '踏实', '自在']],
  ['tired', ['有些疲惫', '很疲惫', '疲惫', '有点累', '很累', '好累', '累了', '犯困', '困倦', '没精神', '没有精神', '乏力', '提不起劲']],
  ['foggy', ['昏沉', '昏昏沉沉', '脑子发沉', '脑雾', '迷迷糊糊', '昏昏欲睡', '头昏', '脑子不清']],
  ['tense', ['紧绷', '紧张', '焦虑', '压力大', '压力很大', '不安', '忐忑', '心烦']],
  ['low', ['低落', '沮丧', '难过', '心情不好', '伤心', '失落']],
]

function cnToInt(text) {
  if (!text) return NaN
  if (/^\d+$/.test(text)) return Number(text)
  let total = 0
  let current = 0
  for (const ch of text) {
    if (ch === '十') {
      total += (current || 1) * 10
      current = 0
    } else if (Object.prototype.hasOwnProperty.call(CN_DIGITS, ch)) {
      current = CN_DIGITS[ch]
    } else {
      return NaN
    }
  }
  return total + current
}

function pad2(value) {
  return String(value).padStart(2, '0')
}

function normalizeForParsing(text) {
  let s = text.replace(/\r\n?/g, '\n')
  s = s.replace(/[０-９]/g, ch => String.fromCharCode(ch.codePointAt(0) - 0xfee0))
  s = s.replace(/：/g, ':')

  // Chinese clock times: 十一点半 → 11:30, 六点五十七 → 6:57.
  s = s.replace(new RegExp(`(${CN})\\s*点\\s*半`, 'g'), (match, hour) => {
    const h = cnToInt(hour)
    return Number.isFinite(h) ? `${h}:30` : match
  })
  s = s.replace(new RegExp(`(${CN})\\s*点\\s*(?:一刻)`, 'g'), (match, hour) => {
    const h = cnToInt(hour)
    return Number.isFinite(h) ? `${h}:15` : match
  })
  s = s.replace(new RegExp(`(${CN})\\s*点\\s*(?:三刻)`, 'g'), (match, hour) => {
    const h = cnToInt(hour)
    return Number.isFinite(h) ? `${h}:45` : match
  })
  s = s.replace(new RegExp(`(${CN})\\s*点\\s*(${CN})\\s*分?`, 'g'), (match, hour, minute) => {
    const h = cnToInt(hour)
    const m = cnToInt(minute)
    return Number.isFinite(h) && Number.isFinite(m) && m < 60 ? `${h}:${pad2(m)}` : match
  })
  s = s.replace(new RegExp(`(${CN})\\s*点`, 'g'), (match, hour) => {
    const h = cnToInt(hour)
    return Number.isFinite(h) ? `${h}:00` : match
  })
  s = s.replace(/(\d{1,2})\s*[点时]\s*(\d{1,2})\s*分?/g, (match, hour, minute) => {
    const h = Number(hour)
    const m = Number(minute)
    return h <= 23 && m < 60 ? `${h}:${pad2(m)}` : match
  })
  s = s.replace(/(\d{1,2})\s*[点时]\s*半/g, (match, hour) => {
    const h = Number(hour)
    return h <= 23 ? `${h}:30` : match
  })
  s = s.replace(/(\d{1,2})\s*[点时]\s*整?/g, (match, hour) => {
    const h = Number(hour)
    return h <= 23 ? `${h}:00` : match
  })
  s = s.replace(/(\d{1,2})\s*:\s*(\d{1,2})/g, (match, hour, minute) => {
    const h = Number(hour)
    const m = Number(minute)
    return h <= 23 && m < 60 ? `${h}:${pad2(m)}` : match
  })

  // Chinese durations and cycle counts. Handle N个半小时 before hour/minute.
  s = s.replace(new RegExp(`半个\\s*(小时|钟头)`, 'g'), '0.5个$1')
  s = s.replace(new RegExp(`(${CN})\\s*个\\s*半\\s*(小时|钟头)`, 'g'), (match, n, unit) => {
    const value = cnToInt(n)
    return Number.isFinite(value) ? `${value}个半${unit}` : match
  })
  s = s.replace(new RegExp(`(${CN})\\s*个?\\s*(小时|钟头|分钟|周期)`, 'g'), (match, n, unit) => {
    const value = cnToInt(n)
    return Number.isFinite(value) ? `${value}${unit}` : match
  })
  // “睡眠周期六个” has the number after the label, so handle that order too.
  s = s.replace(new RegExp(`((?:睡眠)?周期(?:数)?\\s*(?:是|为|有|约|大约|大概|:)?\\s*)(${CN})(?=\\s*个?(?:\\s*周期|\\s*半)?)`, 'g'), (match, prefix, n) => {
    const value = cnToInt(n)
    return Number.isFinite(value) ? `${prefix}${value}` : match
  })

  return s
}

function cleanSectionText(text) {
  let value = String(text ?? '').replace(/\r\n?/g, '\n').trim()
  value = value.replace(/^[：:]\s*/, '').replace(/\s*】\s*$/, '').trim()
  return value
}

function appendSection(sections, key, value) {
  if (!DIARY_KEYS.includes(key)) return
  const clean = cleanSectionText(value)
  if (!clean) return
  sections[key] = sections[key] ? `${sections[key]}\n${clean}` : clean
}

function stripLinePrefix(line) {
  let value = line.trim()
  value = value.replace(/^#{1,6}\s*/, '')
  value = value.replace(/^[-*+•]\s+/, '')
  value = value.replace(/^\d+\s*[.、．)）]\s*/, '')
  value = value.replace(/^[（(]\d+[)）]\s*/, '')
  value = value.replace(/^\*+|\*+$/g, '').trim()
  value = value.replace(/^【\s*/, '').replace(/\s*】$/, '').trim()
  return value
}

function matchHeadingLine(line) {
  const value = stripLinePrefix(line)
  if (!value) return null
  const lower = value.toLowerCase()
  for (const { key, alias } of ALL_ALIASES) {
    if (!lower.startsWith(alias.toLowerCase())) continue
    let rest = value.slice(alias.length)
    if (/^[。.!！?？]+$/.test(rest.trim())) rest = ''
    // A heading line is either the label alone or label + colon/dash. If
    // prose follows the label directly (common in dictation), let the inline
    // section finder split it instead.
    if (rest && !/^[:：\-—]/.test(rest.trimStart())) continue
    rest = rest.replace(/^\s*[:：\-—]?\s*/, '')
    return { key, content: cleanSectionText(rest) }
  }
  return null
}

function splitByLineHeadings(text) {
  const lines = text.split('\n')
  const headings = []
  let offset = 0
  for (const line of lines) {
    const head = matchHeadingLine(line)
    if (head) headings.push({ ...head, lineStart: offset, lineEnd: offset + line.length })
    offset += line.length + 1
  }
  if (!headings.length) return null

  const sections = {}
  const blocks = []
  for (let i = 0; i < headings.length; i += 1) {
    const heading = headings[i]
    const next = headings[i + 1]
    let body = text.slice(Math.min(text.length, heading.lineEnd + 1), next ? next.lineStart : text.length)
    if (heading.content) body = heading.content + (body.trim() ? `\n${body}` : '')
    const content = cleanSectionText(body)
    blocks.push({ key: heading.key, content })
    appendSection(sections, heading.key, content)
  }

  const first = headings[0]
  const preamble = text.slice(0, first.lineStart)
  const sleepData = blocks.filter(block => block.key === 'sleepData').map(block => block.content).join('\n')
  const dataText = [preamble, sleepData].filter(part => part.trim()).join('\n')
  return { sections, dataText }
}

function findInlineHeadings(text) {
  const matches = []
  const lowerText = text.toLowerCase()
  for (const { key, alias } of ALL_ALIASES) {
    const needle = alias.toLowerCase()
    let from = 0
    while (from <= lowerText.length - needle.length) {
      const index = lowerText.indexOf(needle, from)
      if (index === -1) break
      const before = text.slice(Math.max(0, index - 4), index)
      const atBoundary = index === 0
        || /[\s。！？!?；;，,、:：>#*\-\]）)】]$/.test(before)
      if (atBoundary) matches.push({ key, start: index, end: index + alias.length })
      from = index + needle.length
    }
  }
  matches.sort((a, b) => a.start - b.start || b.end - a.end)
  const headings = []
  for (const match of matches) {
    if (headings.length && match.start < headings[headings.length - 1].end) continue
    headings.push(match)
  }
  return headings
}

function splitByInlineHeadings(text) {
  const headings = findInlineHeadings(text)
  if (!headings.length) return null
  const sections = {}
  const blocks = []
  for (let i = 0; i < headings.length; i += 1) {
    const heading = headings[i]
    const next = headings[i + 1]
    let body = text.slice(heading.end, next ? next.start : text.length)
    body = body.replace(/^\s*[:：\-—]?\s*/, '')
    body = body.replace(/^[。.、，,；;]\s*/, '')
    const content = cleanSectionText(body)
    blocks.push({ key: heading.key, content })
    appendSection(sections, heading.key, content)
  }
  const preamble = text.slice(0, headings[0].start)
  const sleepData = blocks.filter(block => block.key === 'sleepData').map(block => block.content).join('\n')
  const dataText = [preamble, sleepData].filter(part => part.trim()).join('\n')
  return { sections, dataText }
}

function isNegatedAt(text, index, length) {
  const before = text.slice(Math.max(0, index - 10), index)
  const clause = before.split(/[。！？!?；;，,\n]/).pop() || ''
  if (/(?:并没有|没有|没|不|未|无|并非|不是|不太|不怎么|不够|并不)[^，。！？；;\n]{0,3}$/.test(clause)) return true
  const after = text.slice(index + length, index + length + 3)
  return /^(?:没|没有|未)/.test(after)
}

function hasAffirmedWord(text, word) {
  let from = 0
  while (from <= text.length - word.length) {
    const index = text.indexOf(word, from)
    if (index === -1) break
    if (!isNegatedAt(text, index, word.length)) return true
    from = index + word.length
  }
  return false
}

function hasAffirmedPattern(text, pattern) {
  const copy = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`)
  let match
  while ((match = copy.exec(text)) !== null) {
    if (!/没有|没|不|未|无/.test(match[0]) && !isNegatedAt(text, match.index, match[0].length)) return true
    if (match[0].length === 0) copy.lastIndex += 1
  }
  return false
}

function findFactors(text) {
  const found = []
  for (const matcher of FACTOR_MATCHERS) {
    if (!FACTOR_IDS.includes(matcher.id)) continue
    const hit = (matcher.words || []).some(word => hasAffirmedWord(text, word))
      || (matcher.patterns || []).some(pattern => hasAffirmedPattern(text, pattern))
    if (hit) found.push(matcher.id)
  }
  return FACTOR_IDS.filter(id => found.includes(id))
}

function findState(text) {
  let best = null
  for (const stateId of STATE_IDS) {
    const words = STATE_MATCHERS.find(([id]) => id === stateId)?.[1] || []
    let index = Infinity
    for (const word of words) {
      let from = 0
      while (from <= text.length - word.length) {
        const at = text.indexOf(word, from)
        if (at === -1) break
        if (!isNegatedAt(text, at, word.length)) {
          index = Math.min(index, at)
          break
        }
        from = at + word.length
      }
    }
    if (index !== Infinity && (!best || index < best.index)) best = { state: stateId, index }
  }
  return best?.state
}

const TIME = '(\\d{1,2}):([0-5]\\d)'
const MORNING = /(?:早上|早晨|上午|清晨|今早|今晨)/
const EVENING = /(?:昨晚|昨夜|晚上|夜间|夜里|今晚|睡前)/
const AFTERNOON = /(?:下午|傍晚|中午)/
const EARLY = /凌晨/

function normalizeMeridiem(hour, minute, kind, before) {
  if (hour > 23 || minute > 59) return null
  const clause = before.split(/[。！？!?；;\n]/).pop() || before
  const lastClause = clause.split(/[，,]/).pop() || clause
  if (EARLY.test(lastClause)) return hour === 12 ? 0 : hour
  if (MORNING.test(lastClause)) return hour === 12 ? 0 : hour
  if (AFTERNOON.test(lastClause)) return hour < 12 ? hour + 12 : hour
  if (EVENING.test(lastClause)) {
    if (hour === 12) return 0
    if (hour >= 6 && hour < 12) return hour + 12
    return hour
  }
  if (kind === 'bedtime') {
    if (hour === 12) return 0
    if (hour >= 6 && hour < 12) return hour + 12
  }
  return hour
}

function extractTime(text, kind) {
  const rules = kind === 'bedtime'
    ? [
      new RegExp(`(?:入睡时间|入睡时刻|上床时间|上床时刻|睡觉时间|睡觉时刻|入睡|上床|睡着(?:时间|时刻)?)\\s*(?:是|为|在|:)?\\s*${TIME}`),
      new RegExp(`${TIME}\\s*(?:左右|前后|上下)?\\s*(?:入睡|上床|睡着|睡觉|睡)`),
    ]
    : [
      new RegExp(`(?:起床时间|起床时刻|醒来时间|醒来时刻|醒的时间|起床|醒来|醒了|醒)\\s*(?:是|为|在|:)?\\s*${TIME}`),
      new RegExp(`${TIME}\\s*(?:左右|前后|上下)?\\s*(?:起床|起来|醒来|醒了|醒的|醒)`),
    ]

  for (const rule of rules) {
    const match = rule.exec(text)
    if (!match) continue
    const rawHour = Number(match[1])
    const minute = Number(match[2])
    const before = text.slice(Math.max(0, match.index - 18), match.index)
    const hour = normalizeMeridiem(rawHour, minute, kind, before)
    if (hour === null) continue
    return `${pad2(hour)}:${pad2(minute)}`
  }
  return undefined
}

function normalizeCycles(value) {
  if (!Number.isFinite(value)) return null
  const cycles = Math.round(value * 2) / 2
  if (cycles < 0.5 || cycles > MAX_SLEEP_CYCLES) return null
  return cycles * CYCLE_MINUTES
}

function extractSleepMinutes(text) {
  const cycleRules = [
    new RegExp(`(?:睡眠周期|睡眠循环|周期数|周期)\\s*(?:是|为|有|约|大约|大概|:)?\\s*(\\d+(?:\\.\\d+)?)\\s*个?(?:\\s*周期)?`),
    /(?:睡了|睡眠)\s*(?:约|大约|大概)?\s*(\d+(?:\.\d+)?)\s*个?\s*周期/,
    /(\d+(?:\.\d+)?)\s*个?\s*周期/,
  ]
  for (const rule of cycleRules) {
    const match = rule.exec(text)
    if (!match) continue
    return normalizeCycles(Number(match[1])) ?? undefined
  }

  const hourRules = [
    new RegExp(`(?:实际睡眠(?:时长|时间)?|睡眠时长|总睡眠|总共睡(?:了)?|一共睡(?:了)?|睡眠时间)\\s*(?:是|为|有|约|大约|大概|:)?\\s*(\\d+(?:\\.\\d+)?)\\s*个?\\s*(半)?\\s*(?:小时|钟头|h)\\s*(?:(\\d+)\\s*(?:分钟|分))?`, 'i'),
    new RegExp(`睡(?:了|着|得|足)?\\s*(?:约|大约|大概|足|满)?\\s*(\\d+(?:\\.\\d+)?)\\s*个?\\s*(半)?\\s*(?:小时|钟头|h)\\s*(?:(\\d+)\\s*(?:分钟|分))?`, 'i'),
  ]
  for (const rule of hourRules) {
    const match = rule.exec(text)
    if (!match) continue
    const hours = Number(match[1]) + (match[2] ? 0.5 : 0)
    const minutes = hours * 60 + (match[3] ? Number(match[3]) : 0)
    if (!Number.isFinite(minutes) || minutes <= 0) continue
    const cycles = Math.round(minutes / HALF_CYCLE_MINUTES) / 2
    return normalizeCycles(cycles) ?? undefined
  }
  const minuteRule = new RegExp(`(?:实际睡眠(?:时长|时间)?|睡眠时长|总睡眠|总共睡(?:了)?|睡(?:了)?)\\s*(?:是|为|有|约|大约|大概|:)?\\s*(\\d+)\\s*(?:分钟|分)`, 'i')
  const minuteMatch = minuteRule.exec(text)
  if (minuteMatch) {
    const cycles = Math.round(Number(minuteMatch[1]) / HALF_CYCLE_MINUTES) / 2
    return normalizeCycles(cycles) ?? undefined
  }
  return undefined
}

export function parseRecordText(text) {
  const raw = String(text ?? '').replace(/\r\n?/g, '\n')
  if (!raw.trim()) return {}

  let split = splitByLineHeadings(raw)
  if (!split || Object.keys(split.sections).length === 0) {
    const inline = splitByInlineHeadings(raw)
    if (inline && (!split || Object.keys(inline.sections).length > 0)) split = inline
  }
  const sections = split?.sections || {}
  const dataText = split?.dataText || raw
  const normalizedData = normalizeForParsing(dataText)

  const result = {}
  const bedtime = extractTime(normalizedData, 'bedtime')
  const waketime = extractTime(normalizedData, 'wake')
  const sleepMinutes = extractSleepMinutes(normalizedData)
  const state = findState(raw)
  const factors = findFactors(raw)

  if (bedtime) result.bedtime = bedtime
  if (waketime) result.waketime = waketime
  if (sleepMinutes !== undefined) result.sleepMinutes = sleepMinutes
  if (state) result.state = state
  if (factors.length) result.factors = factors
  for (const key of DIARY_KEYS) {
    if (sections[key]) result[key] = sections[key]
  }
  return result
}

export { normalizeForParsing as normalizeQuickText }
