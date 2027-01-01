import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as M from '../src/model.js'
import { AFTER_SAVE_QUOTES, DAILY_TUNING_LINES } from '../src/quotes.js'
import { SLEEP_WISDOM } from '../src/wisdom.js'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const skillRoot = path.join(packageRoot, 'skills', 'sleep-healing')
const read = (...parts) => fs.readFileSync(path.join(...parts), 'utf8')
const skillText = read(skillRoot, 'SKILL.md')
const { summarizeState } = await import(pathToFileURL(path.join(skillRoot, 'scripts', 'summary.mjs')).href)

function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  assert.ok(match, 'SKILL.md 应以 YAML frontmatter 开始')
  const values = {}
  for (const line of match[1].split(/\r?\n/)) {
    if (!line || /^\s/.test(line) || line.startsWith('-')) continue
    const index = line.indexOf(':')
    if (index > 0) values[line.slice(0, index)] = line.slice(index + 1).trim()
  }
  return values
}

test('Skill frontmatter 可被通用 Agent Skills 宿主识别，且有中英文说明', () => {
  const meta = frontmatter(skillText)
  assert.equal(meta.name, 'sleep-healing')
  assert.match(meta.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  assert.ok(meta.description.length >= 50 && meta.description.length <= 1024)
  assert.ok(meta.description_en.length >= 50 && meta.description_en.length <= 1024)
  assert.ok(meta.compatibility.length <= 500)
  assert.equal(meta.version, '1.1.0')
  assert.equal(meta.license, 'MIT')
  assert.ok(meta.display_name)
  assert.match(meta.metadata, /^$/) // nested map is expected; parsed separately below
  assert.match(skillText, /\n  source: https:\/\/github\.com\/yunzheluo222\/sleep\n/)
  assert.match(skillText, /\n  language: zh-CN, en\n/)
  assert.match(skillText, /\n  category: sleep-journal\n/)
  assert.match(skillText, /examples_zh:/)
  assert.match(skillText, /examples_en:/)
  assert.ok(skillText.length < 30000, '主规则要够短到可以在需要时读入上下文')
})

test('Skill 按蓝图写清目标、输入、流程、判断、输出、清单与边界，判断卡有反例', () => {
  for (const heading of ['目标', '何时使用', '输入', '工作流程', '判断标准', '输出格式', '检查清单', '边界与未证明事项']) {
    assert.match(skillText, new RegExp(`^## ${heading}$`, 'm'), `缺少蓝图要求的分区：${heading}`)
  }
  const contract = read(skillRoot, 'references', 'contract.md')
  assert.match(contract, /## 输入清单/)
  assert.match(contract, /## 什么时候问、什么时候确认/)
  assert.match(contract, /## 输出契约/)
  assert.match(contract, /这条还没记进档案/)
  assert.match(contract, /这次没有存进去/)
  const cards = read(skillRoot, 'references', 'decision-cards.md')
  assert.ok((cards.match(/\*\*信号\*\*/g) ?? []).length >= 5)
  for (const part of ['信号', '判断', '动作', '反例', '检查']) {
    assert.ok((cards.match(new RegExp(`\\*\\*${part}\\*\\*`, 'g')) ?? []).length >= 5, `每个判断卡都要有“${part}”`)
  }
  assert.match(cards, /至少 6 个有周期/)
  assert.ok(fs.existsSync(path.join(skillRoot, 'assets', 'sleep-log.json')))
  assert.ok(fs.existsSync(path.join(skillRoot, 'scripts', 'save.mjs')))
  assert.ok(fs.existsSync(path.join(skillRoot, 'evals', 'README.md')))
})

test('Skill 主文件引用的资料文件全部存在，许可与出处随包分发', () => {
  const referenced = new Set(skillText.match(/references\/[a-z-]+\.md/g))
  assert.ok(referenced.size >= 6)
  for (const file of referenced) {
    assert.ok(fs.existsSync(path.join(skillRoot, file)), `缺少 ${file}`)
  }
  assert.equal(read(skillRoot, 'LICENSE'), read(packageRoot, 'LICENSE'))
  assert.match(read(skillRoot, 'NOTICE.md'), /are \*\*not\*\* licensed under the MIT License/)
  assert.ok(fs.existsSync(path.join(skillRoot, 'README.md')))
  assert.ok(fs.existsSync(path.join(packageRoot, 'skills', 'README.md')))
  assert.ok(fs.existsSync(path.join(packageRoot, 'release', 'sleep-healing-skill-prompt.md')))
})

test('晨间句、睡眠智慧、今日调频的引用资料与插件数据一致', () => {
  assert.equal(AFTER_SAVE_QUOTES.length, 56)
  assert.equal(SLEEP_WISDOM.length, 14)
  assert.equal(DAILY_TUNING_LINES.length, 30)
  const quotes = read(skillRoot, 'references', 'morning-quotes.md')
  for (const quote of AFTER_SAVE_QUOTES) {
    assert.ok(quotes.includes(`\`${quote.id}\``), `晨间句缺少 id ${quote.id}`)
    assert.ok(quotes.includes(quote.text), `晨间句缺少正文 ${quote.id}`)
    if (quote.source) assert.ok(quotes.includes(quote.source), `晨间句缺少出处 ${quote.id}`)
  }
  const wisdom = read(skillRoot, 'references', 'sleep-wisdom.md')
  for (const item of SLEEP_WISDOM) {
    assert.ok(wisdom.includes(`\`${item.id}\``))
    assert.ok(wisdom.includes(item.label))
    assert.ok(wisdom.includes(item.text))
  }
  const tuning = read(skillRoot, 'references', 'tuning-lines.md')
  const numbered = tuning.split('\n').filter(line => /^\d+\. /.test(line))
  assert.equal(numbered.length, 30)
  DAILY_TUNING_LINES.forEach((line, index) => assert.ok(tuning.includes(`${index + 1}. ${line}`)))
})

test('空白模板可被插件的状态清洗接受，不产生假记录', () => {
  const template = JSON.parse(read(skillRoot, 'assets', 'sleep-log.json'))
  const state = M.sanitizeState(template)
  assert.equal(state.version, 1)
  assert.equal(Object.keys(state.records).length, 0)
  assert.equal(state.guideSeen, true)
  assert.equal(template.skill.schema, 'sleep-healing-skill')
  assert.equal(template.skill.schemaVersion, 1)
  assert.equal(template.skill.startedOn, '')
  // 模板缺少可选的状态自定义字段时，摘要也应正常给出空结果。
  const summary = summarizeState(template, { date: '2027-01-01', now: 123 })
  assert.equal(summary.ok, true)
  assert.equal(summary.week.recordDays, 0)
  assert.equal(summary.stage.reportReady, false)
  assert.equal(summary.factors.hasEnoughNights, false)
  assert.equal(summary.now, 123)
})

function makeRecord(date, sleepMinutes, factors = []) {
  return {
    date,
    bedtime: '23:30',
    waketime: '07:00',
    sleepMinutes,
    state: 'steady',
    factors,
    sleepLog: '',
    dreamLog: '',
    note: '',
    successLog: '',
    gratitudeLog: '',
    createdAt: 1,
    updatedAt: 1,
  }
}

function sampleState() {
  const state = M.emptyState()
  state.skill = { schema: 'sleep-healing-skill', schemaVersion: 1, startedOn: '2026-12-28', wakeGoal: '07:00', chronotype: 'unknown', lastAdvice: 'caffeine', lastPractice: 'breath-three', updatedAt: 1 }
  const days = ['2026-12-28', '2026-12-29', '2026-12-30', '2027-01-03', '2027-01-04', '2027-01-05']
  for (const date of days) state.records[date] = makeRecord(date, 450, ['caffeine'])
  for (const date of ['2026-12-31', '2027-01-01', '2027-01-02']) state.records[date] = makeRecord(date, 270, ['reading'])
  state.reviews['week:2026-12-28'] = { note: 'week', doneAt: 1 }
  state.reviews['week:2027-01-04'] = { note: 'week2', doneAt: 1 }
  state.quotes['2027-01-04'] = 'q1'
  return state
}

test('摘要统计与网页版/插件的周、三周、因素公式一致', () => {
  const state = sampleState()
  const summary = summarizeState(state, { date: '2027-01-06', now: 777 })
  for (const value of ['2026-12-28', '2027-01-01', '2027-01-04', '2027-01-06']) {
    const app = M.weekSummary(state, value)
    const mine = summarizeState(state, { date: value }).week
    assert.equal(mine.weekStart, app.weekStart)
    assert.equal(mine.weekEnd, app.weekEnd)
    assert.equal(mine.recordDays, app.stats.recordDays)
    assert.equal(mine.cycleDays, app.stats.cycleDays)
    assert.equal(mine.totalCycles, Math.round(app.stats.totalCycles * 100) / 100)
    assert.equal(mine.averageCycles, app.stats.averageCycles === null ? null : Math.round(app.stats.averageCycles * 100) / 100)
  }
  assert.equal(summary.week.weekStart, '2027-01-04')
  assert.equal(summary.week.recordDays, 2)
  assert.equal(summary.week.totalCycles, 10)
  assert.equal(summary.stage.start, '2026-12-28')
  assert.equal(summary.stage.recordedWeeks, 2)
  assert.equal(summary.stage.reportReady, true)
  assert.equal(summary.stage.reviewedWeeks, 2)
  assert.equal(summary.stage.totalCycles, 39)
  assert.equal(summary.stage.averageCycles, Math.round((39 / 9) * 100) / 100)
  assert.equal(summary.stage.weeks.length, 3)
  assert.ok(summary.stage.weeks[0].reviewed)
  assert.equal(summary.stage.weeks[1].reviewed, true)
  assert.equal(summary.stage.weeks[2].reviewed, false)
  assert.equal(summary.stage.weeks[2].recordDays, 0)

  const appFactors = M.analyzeFactors(Object.values(state.records))
  for (const item of appFactors.items) {
    const mine = summary.factors.items.find(entry => entry.key === item.key)
    assert.ok(mine)
    assert.equal(mine.status, item.status)
    assert.equal(mine.withN, item.withN)
    assert.equal(mine.withoutN, item.withoutN)
    assert.equal(mine.sufficient, item.sufficient)
    assert.equal(mine.withAvg, Math.round(item.withAvg * 100) / 100)
    assert.equal(mine.withoutAvg, Math.round(item.withoutAvg * 100) / 100)
    assert.equal(mine.diff, Math.round(item.diff * 100) / 100)
  }
  assert.equal(summary.factors.items.find(entry => entry.key === 'caffeine').status, 'favorable')
  assert.equal(summary.factors.items.find(entry => entry.key === 'reading').status, 'unfavorable')
  assert.equal(summary.factors.favorable[0].key, 'caffeine')
  assert.equal(summary.factors.totalNights, 9)
  assert.equal(summary.factors.hasEnoughNights, true)
  assert.equal(summary.latest.date, '2027-01-05')
  assert.equal(summary.skill.wakeGoal, '07:00')
  assert.equal(summary.allTime.recordDays, 9)
})

test('手测用的三周合成档能产出清单里写明的复盘数字', () => {
  const fixture = JSON.parse(read(skillRoot, 'evals', 'fixtures', 'review-sample.json'))
  const summary = summarizeState(fixture, { date: '2027-01-06' })
  assert.equal(summary.stage.reportReady, true)
  assert.equal(summary.stage.recordedWeeks, 2)
  assert.equal(summary.stage.recordDays, 9)
  assert.equal(summary.stage.totalCycles, 39)
  assert.equal(summary.stage.averageCycles, 4.33)
  const caffeine = summary.factors.items.find(item => item.key === 'caffeine')
  assert.equal(caffeine.withN, 6)
  assert.equal(caffeine.withoutN, 3)
  assert.equal(caffeine.withAvg, 5)
  assert.equal(caffeine.withoutAvg, 3)
  assert.equal(caffeine.diff, 2)
  assert.equal(caffeine.sufficient, true)
  assert.match(read(skillRoot, 'evals', 'fixtures', 'README.md'), /专门造的测试数据/)
  assert.match(read(skillRoot, 'evals', 'cases.md'), /当前全部待测/)
  assert.ok((read(skillRoot, 'evals', 'cases.md').match(/\| T\d \|/g) ?? []).length >= 5)
  assert.ok((read(skillRoot, 'evals', 'cases.md').match(/\| N\d \|/g) ?? []).length >= 5)
})

test('因素样本门槛与三周报告门槛都按已有口径保留', () => {
  const few = M.emptyState()
  for (const [date, minutes, factors] of [['2026-12-28', 450, ['caffeine']], ['2026-12-29', 450, ['caffeine']], ['2026-12-30', 270, ['reading']]]) {
    few.records[date] = makeRecord(date, minutes, factors)
  }
  const summary = summarizeState(few, { date: '2026-12-31' })
  assert.equal(summary.stage.recordedWeeks, 1)
  assert.equal(summary.stage.reportReady, false)
  assert.equal(summary.factors.totalNights, 3)
  assert.equal(summary.factors.hasEnoughNights, false)
  assert.ok(summary.factors.items.every(entry => entry.status === 'insufficient'))
  assert.ok(summary.factors.items.every(entry => entry.sufficient === false))

  const enough = sampleState()
  const beforeRead = summarizeState(enough, { date: '2027-01-06' }).factors
  // 去掉一个没有该因素的夜晚后，即便总数仍够，某组少于 3 晚也不能下结论。
  const trimmed = structuredClone(enough)
  delete trimmed.records['2027-01-02']
  const trimmedFactors = summarizeState(trimmed, { date: '2027-01-06' }).factors
  const reading = trimmedFactors.items.find(entry => entry.key === 'reading')
  assert.equal(reading.sufficient, false)
  assert.equal(reading.status, 'insufficient')
  assert.equal(beforeRead.items.find(entry => entry.key === 'reading').sufficient, true)
  assert.equal(trimmedFactors.totalNights, 8)
  assert.ok(trimmedFactors.totalNights >= 6)
})

test('没有分钟数的夜只计天数，不计入周期与均值；缺失因素与状态不影响保存', () => {
  const state = M.emptyState()
  state.records['2027-01-01'] = makeRecord('2027-01-01', null, [])
  state.records['2027-01-02'] = { ...makeRecord('2027-01-02', undefined, []), state: '' }
  state.records['2027-01-03'] = makeRecord('2027-01-03', 450, [])
  const summary = summarizeState(state, { date: '2027-01-03' })
  assert.equal(summary.week.recordDays, 3)
  assert.equal(summary.week.cycleDays, 1)
  assert.equal(summary.week.totalCycles, 5)
  assert.equal(summary.week.averageCycles, 5)
  // 模板不带向导状态这些记录仍应被摘要器保留，清洗交给各宿主自己决定。
  assert.deepEqual(summary.ignoredRecords, [])
})

test('新记录提醒依据：最近 7 天起床时间跨度与睡眠时长可被直接读出', () => {
  const state = M.emptyState()
  state.records['2027-01-01'] = { ...makeRecord('2027-01-01', 270), waketime: '06:30' }
  state.records['2027-01-02'] = { ...makeRecord('2027-01-02', 330), waketime: '07:15' }
  state.records['2027-01-03'] = { ...makeRecord('2027-01-03', 420), waketime: '08:00' }
  const summary = summarizeState(state, { date: '2027-01-03' })
  assert.equal(summary.recent7.recordDays, 3)
  assert.equal(summary.recent7.wakeRange.earliest, '06:30')
  assert.equal(summary.recent7.wakeRange.latest, '08:00')
  assert.equal(summary.recent7.wakeRange.spreadMinutes, 90)
  assert.equal(summary.latest.cycles, Math.round((420 / 90) * 100) / 100)
})

test('非法、缺时间或日期不对上的记录会被列出来且不进入统计', () => {
  const state = M.emptyState()
  state.records['2027-01-01'] = makeRecord('2027-01-01', 360)
  state.records['2027-01-02'] = { ...makeRecord('2027-01-02'), waketime: '25:00' }
  state.records['2027-01-03'] = { ...makeRecord('2027-01-04') }
  state.records['2027-01-04'] = { ...makeRecord('2027-01-04'), bedtime: '' }
  state.records['2027-01-05'] = { ...makeRecord('2027-01-05'), bedtime: '07:00', waketime: '07:00' }
  state.records['bad-key'] = { ...makeRecord('2027-01-06') }
  const summary = summarizeState(state, { date: '2027-01-06' })
  assert.equal(summary.week.recordDays, 0)
  assert.equal(summary.allTime.recordDays, 1)
  assert.deepEqual(summary.ignoredRecords.sort(), ['2027-01-02', '2027-01-03', '2027-01-04', '2027-01-05', 'bad-key'])
})

test('网页版备份外壳可以直接喂给摘要工具，日期不合法会给出错误', () => {
  const state = sampleState()
  const envelope = { app: 'sleep-healing-web', formatVersion: 1, state }
  const summary = summarizeState(envelope, { date: '2027-01-06' })
  assert.equal(summary.week.recordDays, 2)
  assert.throws(() => summarizeState(state, { date: '2027-02-30' }), /日期无效/)
  assert.throws(() => summarizeState({ version: 99 }, { date: '2027-01-06' }), /不是有效/)
})

test('summary.mjs 命令行能读 JSON 并输出可直接用的周、阶段和影响因素摘要', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'sleep-skill-'))
  const file = path.join(directory, 'sleep-log.json')
  fs.writeFileSync(file, JSON.stringify({ app: 'sleep-healing-web', formatVersion: 1, state: sampleState() }))
  const raw = execFileSync(process.execPath, [path.join(skillRoot, 'scripts', 'summary.mjs'), file, '--date', '2027-01-06', '--now', '12345'], { encoding: 'utf8' })
  const summary = JSON.parse(raw)
  assert.equal(summary.ok, true)
  assert.equal(summary.file, file)
  assert.equal(summary.now, 12345)
  assert.equal(summary.today, '2027-01-06')
  assert.equal(summary.week.recordDays, 2)
  assert.equal(summary.stage.reportReady, true)
  assert.equal(summary.factors.favorable[0].key, 'caffeine')
  const linkedScript = path.join(directory, 'summary-link.mjs')
  fs.symlinkSync(path.join(skillRoot, 'scripts', 'summary.mjs'), linkedScript)
  const viaLink = execFileSync(process.execPath, [linkedScript, file, '--date', '2027-01-06', '--now', '12345'], { encoding: 'utf8' })
  assert.equal(JSON.parse(viaLink).ok, true, '脚本经软链接路径运行时也应正常输出')
  fs.rmSync(directory, { recursive: true, force: true })
  assert.throws(
    () => execFileSync(process.execPath, [path.join(skillRoot, 'scripts', 'summary.mjs'), path.join(directory, 'nope.json')], { encoding: 'utf8', stdio: 'pipe' }),
    error => /读不了档案/.test(String(error.stderr)),
  )
})

test('纯提示词版保留核心安全与记录规则，可以独立分享', () => {
  const prompt = read(packageRoot, 'release', 'sleep-healing-skill-prompt.md')
  assert.ok(prompt.length > 5000)
  assert.match(prompt, /不诊断/)
  assert.match(prompt, /12356/)
  assert.match(prompt, /sleepMinutes/)
  assert.match(prompt, /SLEEP-HEALING-ARCHIVE v1/)
  assert.match(prompt, /30–35/)
  assert.match(prompt, /至少 6 个/)
  assert.match(prompt, /纯对话/)
  assert.ok(!prompt.includes('{{'), '不应留下模板占位符')
})
