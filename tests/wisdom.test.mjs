import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as M from '../src/model.js'
import { en, zh } from '../src/locales.js'
import { SLEEP_WISDOM, SLEEP_WISDOM_GROUPS, wisdomDayState } from '../src/wisdom.js'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('fourteen sleep wisdom points stay in two distinct groups', () => {
  assert.equal(SLEEP_WISDOM.length, 14)
  assert.equal(new Set(SLEEP_WISDOM.map(point => point.id)).size, 14)
  assert.deepEqual(SLEEP_WISDOM_GROUPS.map(group => group.id), ['type', 'routine'])
  for (const group of SLEEP_WISDOM_GROUPS) {
    const points = SLEEP_WISDOM.filter(point => point.group === group.id)
    assert.equal(points.length, 7, `expected seven points in ${group.id}`)
  }
  for (const point of SLEEP_WISDOM) {
    assert.ok(point.label.trim().length > 0)
    assert.ok(point.text.trim().length > 20)
    assert.ok(point.label.length <= 24)
    assert.ok(point.text.length <= 120)
  }
})

test('wisdom rotates one featured point each calendar day, then cycles after fourteen days', () => {
  const dayOne = wisdomDayState('2026-12-23', '2026-12-23')
  assert.equal(dayOne.elapsedDays, 0)
  assert.equal(dayOne.todayIndex, 0)
  assert.equal(dayOne.total, 14)
  assert.equal(dayOne.todayPoint.id, 'wisdom-type-01')

  assert.equal(wisdomDayState('2026-12-23', '2026-12-24').todayIndex, 1)
  assert.equal(wisdomDayState('2026-12-23', '2026-12-30').todayIndex, 7)
  const dayFourteen = wisdomDayState('2026-12-23', '2027-01-05')
  assert.equal(dayFourteen.todayIndex, 13)
  assert.equal(dayFourteen.todayPoint.id, 'wisdom-routine-07')
  assert.equal(wisdomDayState('2026-12-23', '2027-01-06').todayIndex, 0)
  assert.equal(wisdomDayState('2026-12-23', '2026-12-20').todayIndex, 0)
  assert.equal(wisdomDayState('bad-date', '2026-12-23'), null)
})

test('older stored state starts the wisdom clock once and keeps its first date', () => {
  const legacy = { version: 1, records: {}, reviews: {}, quotes: {}, ai: { enabled: false, consentedAt: 0 }, analyses: {} }
  const clean = M.sanitizeState(legacy)
  assert.deepEqual(clean.wisdom, { startedOn: '' })
  const started = M.ensureWisdomStarted(clean, '2026-12-23')
  assert.deepEqual(started.wisdom, { startedOn: '2026-12-23' })
  assert.equal(M.ensureWisdomStarted(started, '2026-12-25'), started)
  assert.deepEqual(M.sanitizeState({ ...clean, wisdom: { startedOn: '2026-12-20' } }).wisdom, { startedOn: '2026-12-20' })
  assert.deepEqual(M.sanitizeState({ ...clean, wisdom: { startedOn: 'nope' } }).wisdom, { startedOn: '' })
  assert.deepEqual(M.sanitizeState(M.sanitizeState({ ...clean, wisdom: { startedOn: '2026-12-20' } })).wisdom, { startedOn: '2026-12-20' })
})

test('weekly overview shows one clickable daily point and puts all fourteen in a dialog', () => {
  const source = fs.readFileSync(path.join(packageRoot, 'src/client.jsx'), 'utf8')
  const css = fs.readFileSync(path.join(packageRoot, 'src/styles.css'), 'utf8')
  assert.doesNotMatch(source, /week\.cycleNights/)
  assert.doesNotMatch(source, /overview\.scaleNote/)
  assert.equal('week.cycleNights' in en, false)
  assert.equal('week.cycleNights' in zh, false)
  assert.equal('overview.scaleNote' in en, false)
  assert.equal('overview.scaleNote' in zh, false)
  assert.match(source, /function WisdomTeaser/)
  assert.match(source, /function WisdomDialog/)
  assert.match(source, /const point = day\.todayPoint/)
  assert.match(source, /SLEEP_WISDOM\.map\(/)
  assert.match(source, /<WisdomTeaser t=\{t\} today=\{today\} startedOn=\{wisdomStartedOn\} onOpen=\{onOpenWisdom\} \/>/)
  assert.match(source, /onOpenWisdom=\{\(\) => setDialog\(\{ type: 'wisdom' \}\)\}/)
  assert.match(source, /<WisdomDialog\b/)
  assert.match(source, /\{dialog\?\.type === 'wisdom' \? \(/)
  assert.doesNotMatch(source, /wisdom\.lockedAria/)
  assert.doesNotMatch(source, /aria-hidden=\{unlocked/)
  assert.match(source, /ensureWisdomStarted\(clean\)/)
  assert.match(source, /ensureWisdomStarted\(emptyState\(\)\)/)
  assert.match(css, /\.sc-wisdomTeaser \{/)
  assert.match(css, /\.sc-wisdomDialog \{/)
  assert.doesNotMatch(css, /filter: blur\(4px\)/)
  assert.equal(zh['wisdom.eyebrow'], '睡眠革命 · 智慧睡眠')
  assert.match(zh['wisdom.listAria'], /睡眠革命/)
  assert.match(zh['wisdom.viewAll'], /14/)
  assert.doesNotMatch(source, /sc-wisdomTeaserLead|sc-wisdomTeaserTitle|sc-weekMeta/)
  assert.doesNotMatch(css, /\.sc-wisdomTeaserLead|\.sc-wisdomTeaserTitle|\.sc-weekMeta/)
  for (const key of ['wisdom.teaserLead', 'week.recorded', 'review.noteHint']) {
    assert.equal(key in en, false, `old en ${key} should be removed`)
    assert.equal(key in zh, false, `old zh ${key} should be removed`)
  }
  for (const key of ['wisdom.progress', 'wisdom.lockedAria', 'wisdom.hint', 'wisdom.complete']) {
    assert.equal(key in en, false, `old en ${key} should be removed`)
    assert.equal(key in zh, false, `old zh ${key} should be removed`)
  }
  for (const key of ['wisdom.eyebrow', 'wisdom.title', 'wisdom.today', 'wisdom.viewAll', 'wisdom.dialogIntro', 'wisdom.group.type', 'wisdom.group.routine', 'wisdom.listAria']) {
    assert.ok(en[key], `missing en ${key}`)
    assert.ok(zh[key], `missing zh ${key}`)
  }
})
