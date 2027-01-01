import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const skillRoot = path.join(packageRoot, 'skills', 'sleep-healing')
const script = path.join(skillRoot, 'scripts', 'save.mjs')
const template = JSON.parse(fs.readFileSync(path.join(skillRoot, 'assets', 'sleep-log.json'), 'utf8'))
const NOW = 1798761600000

function tempStore(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'sleep-save-'))
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }))
  return path.join(directory, 'sleep-log.json')
}

function save(store, patch, flags = [], { now = NOW } = {}) {
  const args = [script, '--store', store, '--now', String(now), '--today', '2027-01-01', ...flags]
  const result = spawnSync(process.execPath, args, {
    encoding: 'utf8',
    input: JSON.stringify(patch),
  })
  assert.ok(result.stdout, `脚本应总是给出 JSON；stderr: ${result.stderr}`)
  return { status: result.status, ...JSON.parse(result.stdout) }
}

function basePatch(date = '2027-01-01') {
  return {
    date,
    bedtime: '23:30',
    waketime: '07:00',
    sleepMinutes: 450,
    state: 'steady',
    factors: ['caffeine'],
  }
}

test('首次保存用空白模板建档，只多一条记录，并带回一句当日晨间句', t => {
  const store = tempStore(t)
  const result = save(store, basePatch(), ['--create'])
  assert.equal(result.status, 0)
  assert.equal(result.ok, true)
  assert.equal(result.action, 'created')
  assert.equal(result.createdNewFile, true)
  assert.equal(result.record.sleepMinutes, 450)
  assert.equal(result.record.createdAt, NOW)
  assert.ok(result.quote)
  assert.equal(result.quote.added, true)
  assert.ok(result.quote.text.length > 5)
  assert.ok(result.quote.source.length > 3)

  const state = JSON.parse(fs.readFileSync(store, 'utf8'))
  assert.equal(state.version, 1)
  assert.deepEqual(Object.keys(state.records), ['2027-01-01'])
  assert.equal(state.records['2027-01-01'].note, '')
  assert.equal(state.records['2027-01-01'].state, 'steady')
  assert.deepEqual(state.records['2027-01-01'].factors, ['caffeine'])
  assert.equal(state.quotes['2027-01-01'], result.quote.id)
  assert.equal(state.skill.startedOn, '2027-01-01')
  assert.equal(state.wisdom.startedOn, '2027-01-01')
  assert.equal(state.skill.lastAdvice, '')
  assert.deepEqual(fs.readdirSync(path.dirname(store)), ['sleep-log.json'])
})

test('同一晚补充时只改指定字段，保留别的夜、原始 createdAt 和已有晨间句', t => {
  const store = tempStore(t)
  assert.equal(save(store, basePatch('2026-12-31'), ['--create'], { now: NOW - 1000 }).ok, true)
  const first = save(store, { ...basePatch('2027-01-01'), lastAdvice: 'caffeine', lastPractice: 'breath-three' }, [], { now: NOW })
  assert.equal(first.ok, true)
  const before = JSON.parse(fs.readFileSync(store, 'utf8'))

  const changed = save(store, { date: '2027-01-01', sleepMinutes: 420, factors: ['caffeine', 'custom:热牛奶'] }, [], { now: NOW + 1 })
  assert.equal(changed.status, 0)
  assert.equal(changed.action, 'updated')
  assert.equal(changed.quote.added, false)
  assert.equal(changed.quote.id, first.quote.id)
  assert.ok(changed.changedFields.includes('sleepMinutes'))
  assert.ok(changed.changedFields.includes('factors'))
  assert.ok(!changed.changedFields.includes('bedtime'))
  assert.equal(changed.record.createdAt, NOW)
  assert.equal(changed.record.updatedAt, NOW + 1)
  assert.equal(changed.record.bedtime, '23:30')
  assert.equal(changed.record.state, 'steady')
  // 420 分钟取最近的 45 分钟格：4.5 周期 = 405 分钟。
  assert.equal(changed.record.sleepMinutes, 405)

  const after = JSON.parse(fs.readFileSync(store, 'utf8'))
  assert.deepEqual(Object.keys(after.records), ['2026-12-31', '2027-01-01'])
  assert.deepEqual(after.records['2026-12-31'], before.records['2026-12-31'])
  assert.equal(after.quotes['2027-01-01'], before.quotes['2027-01-01'])
  assert.equal(after.quotes['2026-12-31'], before.quotes['2026-12-31'])
  assert.equal(after.skill.lastAdvice, 'caffeine')
  assert.equal(after.skill.lastPractice, 'breath-three')

  // 同一天再次只改 notes 时，用文件做 --input 的路径也应工作。
  const secondFile = path.join(path.dirname(store), 'second-patch.json')
  fs.writeFileSync(secondFile, JSON.stringify({ date: '2027-01-01', note: '今天想早点休息。' }))
  const second = spawnSync(process.execPath, [script, '--store', store, '--now', String(NOW + 2), '--today', '2027-01-01', '--input', secondFile], { encoding: 'utf8' })
  assert.equal(second.status, 0)
  const final = JSON.parse(fs.readFileSync(store, 'utf8'))
  assert.equal(final.records['2027-01-01'].note, '今天想早点休息。')
  assert.equal(final.records['2027-01-01'].sleepMinutes, 405)
  assert.deepEqual(final.records['2026-12-31'], before.records['2026-12-31'])
})

test('不合法的日期、时间、状态和过长文字会被拒绝，原档案逐字节不变', t => {
  const store = tempStore(t)
  assert.equal(save(store, basePatch(), ['--create']).ok, true)
  const original = fs.readFileSync(store)
  const cases = [
    [{ date: '2026-12-31', bedtime: '23:00' }, 'MISSING_TIME'],
    [{ ...basePatch('2027-02-30'), bedtime: '22:00' }, 'INVALID_DATE'],
    [{ ...basePatch('2026-12-31'), waketime: '25:00' }, 'INVALID_TIME'],
    [{ ...basePatch('2026-12-31'), state: 'great' }, 'INVALID_STATE'],
    [{ ...basePatch('2026-12-31'), factors: ['caffeine', 'moon'] }, 'INVALID_FACTOR'],
    [{ ...basePatch('2026-12-31'), sleepMinutes: 630 }, 'SLEEP_TOO_LONG'],
    [{ ...basePatch('2026-12-31'), note: '很长'.repeat(150) }, 'TEXT_TOO_LONG'],
    [{ ...basePatch('2027-01-02') }, 'FUTURE_DATE'],
    [{ date: '2027-01-01', createdAt: 1 }, 'INVALID_PATCH'],
  ]
  for (const [patch, code] of cases) {
    const result = save(store, patch)
    assert.equal(result.ok, false, `应拒绝：${JSON.stringify(patch)}`)
    assert.equal(result.status, 2)
    assert.equal(result.error.code, code)
    assert.deepEqual(fs.readFileSync(store), original, `拒绝后不能改动档案：${code}`)
  }
  // 拒绝超长日记时不应悄悄截断。
  assert.equal(JSON.parse(original).records['2027-01-01'].note, '')
})

test('不存在时没有 --create 不新建；--dry-run 不写；坏 JSON 不覆盖', t => {
  const store = tempStore(t)
  const missing = save(store, basePatch())
  assert.equal(missing.ok, false)
  assert.equal(missing.error.code, 'STORE_NOT_FOUND')
  assert.equal(fs.existsSync(store), false)

  const preview = save(store, basePatch(), ['--create', '--dry-run'])
  assert.equal(preview.status, 0)
  assert.equal(preview.action, 'would-created')
  assert.equal(preview.quote.added, true)
  assert.equal(fs.existsSync(store), false)

  assert.equal(save(store, basePatch(), ['--create']).ok, true)
  const original = fs.readFileSync(store, 'utf8')
  const previewUpdate = save(store, { date: '2027-01-01', sleepMinutes: null }, ['--dry-run'])
  assert.equal(previewUpdate.ok, true)
  assert.equal(previewUpdate.action, 'would-updated')
  assert.equal(fs.readFileSync(store, 'utf8'), original)

  fs.writeFileSync(store, '{not json')
  const corrupt = save(store, basePatch())
  assert.equal(corrupt.ok, false)
  assert.equal(corrupt.error.code, 'STORE_READ')
  assert.equal(fs.readFileSync(store, 'utf8'), '{not json')
})

test('网页备份外壳原样保留；旧记录与未知字段不动；允许不知道实际睡眠和自定义因素', t => {
  const store = tempStore(t)
  const state = structuredClone(template)
  state.guideSeen = true
  state.quotes['2026-12-31'] = 'hanh-waiting-day'
  state.records['2026-12-31'] = {
    date: '2026-12-31', bedtime: '23:00', waketime: '07:00', sleepMinutes: 450,
    state: 'tired', factors: ['reading'], sleepLog: '旧日记', dreamLog: '', note: '',
    successLog: '', gratitudeLog: '', createdAt: 11, updatedAt: 11, legacyExtra: { keep: true },
  }
  state.reviews['week:2026-12-28'] = { note: '保留的复盘', doneAt: 22 }
  fs.writeFileSync(store, JSON.stringify({ app: 'sleep-healing-web', formatVersion: 1, state }))

  const result = save(store, {
    date: '2027-01-01', bedtime: '00:30', waketime: '07:00', sleepMinutes: null,
    factors: ['custom:热牛奶'], note: '睡得安稳',
  })
  assert.equal(result.status, 0)
  assert.equal(result.record.sleepMinutes, null)
  assert.deepEqual(result.record.factors, ['custom:热牛奶'])
  assert.equal(result.changedFields.includes('sleepMinutes'), true)
  assert.ok(result.quote)
  assert.notEqual(result.quote.id, 'hanh-waiting-day')

  const envelope = JSON.parse(fs.readFileSync(store, 'utf8'))
  assert.equal(envelope.app, 'sleep-healing-web')
  assert.equal(envelope.formatVersion, 1)
  assert.equal(envelope.state.version, 1)
  assert.equal(envelope.state.records['2026-12-31'].legacyExtra.keep, true)
  assert.equal(envelope.state.records['2026-12-31'].sleepLog, '旧日记')
  assert.deepEqual(envelope.state.reviews['week:2026-12-28'], { note: '保留的复盘', doneAt: 22 })
  assert.equal(envelope.state.quotes['2026-12-31'], 'hanh-waiting-day')
  assert.equal(envelope.state.quotes['2027-01-01'], result.quote.id)
  assert.equal(envelope.state.records['2027-01-01'].createdAt, NOW)
  assert.equal(envelope.state.skill.startedOn, '2027-01-01')
})
