import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildRecordDraft,
  clearRecordDraft,
  loadRecordDraft,
  recordDraftIsDirty,
  recordDraftKey,
  sanitizeRecordDraft,
  saveRecordDraft,
} from '../src/recordDraft.js'
import { CUSTOM_FACTOR_PREFIX, STORAGE_KEY } from '../src/model.js'

function fakeStorage() {
  const data = new Map()
  return {
    data,
    getItem(key) { return data.has(key) ? data.get(key) : null },
    setItem(key, value) { data.set(key, String(value)) },
    removeItem(key) { data.delete(key) },
  }
}

test('builds a clean form baseline for new and existing records', () => {
  const blank = buildRecordDraft({ date: '2026-12-25', bedtime: '', waketime: '', sleepMinutes: null, state: '', factors: [] }, '2026-12-25')
  assert.equal(blank.date, '2026-12-25')
  assert.equal(blank.sleepText, '')
  assert.equal(blank.sleepTouched, false)
  assert.deepEqual(blank.factors, [])
  assert.equal(blank.quickText, '')

  const existing = buildRecordDraft({
    date: '2026-12-23',
    bedtime: '23:30',
    waketime: '07:00',
    sleepMinutes: 450,
    state: 'steady',
    factors: ['windDown', `${CUSTOM_FACTOR_PREFIX}泡脚`],
    sleepLog: '睡了。',
    note: '平静。',
  }, '2026-12-25')
  assert.equal(existing.date, '2026-12-23')
  assert.equal(existing.sleepText, '5.0')
  assert.equal(existing.sleepTouched, true)
  assert.deepEqual(existing.factors, ['windDown', `${CUSTOM_FACTOR_PREFIX}泡脚`])
  assert.equal(existing.sleepLog, '睡了。')
  assert.equal(existing.note, '平静。')
})

test('sanitizes drafts and drops unknown states/factors', () => {
  assert.equal(sanitizeRecordDraft(null), null)
  assert.equal(sanitizeRecordDraft([]), null)

  const draft = sanitizeRecordDraft({
    date: '2026-12-25',
    bedtime: '23:30',
    wakeTime: '07:35',
    sleepText: '5.5',
    sleepTouched: 1,
    stateId: 'invented',
    factors: ['caffeine', 'caffeine', 'invented', `${CUSTOM_FACTOR_PREFIX}泡脚`, `${CUSTOM_FACTOR_PREFIX}`],
    sleepLog: '睡了。',
    note: 123,
  })
  assert.equal(draft.bedtime, '23:30')
  assert.equal(draft.sleepTouched, false)
  assert.equal(draft.stateId, '')
  assert.deepEqual(draft.factors, ['caffeine', `${CUSTOM_FACTOR_PREFIX}泡脚`])
  assert.equal(draft.note, '')
  assert.equal(draft.quickText, '')
})

test('detects dirty fields and factor order', () => {
  const base = buildRecordDraft({ date: '2026-12-25', factors: ['caffeine', 'stress'] }, '2026-12-25')
  assert.equal(recordDraftIsDirty(base, base), false)
  assert.equal(recordDraftIsDirty({ ...base, quickText: '说点什么' }, base), true)
  assert.equal(recordDraftIsDirty({ ...base, factors: ['stress', 'caffeine'] }, base), true)
  assert.equal(recordDraftIsDirty({ ...base, factors: ['caffeine', 'stress'], note: '写了觉察' }, base), true)
  assert.equal(recordDraftIsDirty({ ...base, sleepText: '5.5', sleepTouched: true }, base), true)
})

test('drafts key off the record target and clear after use', () => {
  const storage = fakeStorage()
  const key = recordDraftKey('new', '2026-12-25')
  assert.equal(key, `${STORAGE_KEY}:record-draft:new:2026-12-25`)

  const draft = { ...buildRecordDraft({ date: '2026-12-25' }, '2026-12-25'), quickText: '昨晚 23:30 睡，今早 07:35 醒' }
  assert.equal(saveRecordDraft('new', '2026-12-25', draft, storage), true)
  assert.deepEqual(loadRecordDraft('new', '2026-12-25', storage), draft)
  assert.equal(loadRecordDraft('edit', '2026-12-25', storage), null)
  assert.equal(loadRecordDraft('new', '2026-12-24', storage), null)

  assert.equal(clearRecordDraft('new', '2026-12-25', storage), true)
  assert.equal(loadRecordDraft('new', '2026-12-25', storage), null)
})

test('corrupt draft storage is ignored safely', () => {
  const storage = fakeStorage()
  storage.setItem(recordDraftKey('new', '2026-12-25'), '{broken')
  assert.equal(loadRecordDraft('new', '2026-12-25', storage), null)

  storage.setItem(recordDraftKey('new', '2026-12-25'), JSON.stringify({ date: '2026-12-25', factors: 'not-array' }))
  const draft = loadRecordDraft('new', '2026-12-25', storage)
  assert.deepEqual(draft.factors, [])
  assert.equal(draft.quickText, '')
})
