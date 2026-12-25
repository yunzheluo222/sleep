import {
  CUSTOM_FACTOR_PREFIX,
  CYCLE_MINUTES,
  FACTOR_IDS,
  MAX_CUSTOM_FACTOR_LENGTH,
  STATE_IDS,
  STORAGE_KEY,
} from './model.js'

const STRING_FIELDS = [
  'date',
  'bedtime',
  'wakeTime',
  'sleepText',
  'sleepLog',
  'dreamLog',
  'successLog',
  'gratitudeLog',
  'note',
  'customText',
  'quickText',
]

export function recordDraftKey(mode, anchorDate) {
  return `${STORAGE_KEY}:record-draft:${mode}:${anchorDate}`
}

/**
 * The clean starting point for a record form. A saved draft is layered over
 * this, so unchanged values always fall back to the original record (or the
 * empty form) instead of whatever happened to be in local storage.
 */
export function buildRecordDraft(initial = {}, today = '') {
  const hasSleep = initial.sleepMinutes !== null && initial.sleepMinutes !== undefined
  return {
    date: initial.date ?? today,
    bedtime: initial.bedtime ?? '',
    wakeTime: initial.waketime ?? '',
    sleepText: hasSleep ? (initial.sleepMinutes / CYCLE_MINUTES).toFixed(1) : '',
    sleepTouched: hasSleep,
    stateId: initial.state ?? '',
    factors: Array.isArray(initial.factors) ? [...initial.factors] : [],
    sleepLog: initial.sleepLog ?? '',
    dreamLog: initial.dreamLog ?? '',
    successLog: initial.successLog ?? '',
    gratitudeLog: initial.gratitudeLog ?? '',
    note: initial.note ?? '',
    customText: '',
    quickText: '',
  }
}

export function sanitizeRecordDraft(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const draft = {}
  for (const field of STRING_FIELDS) {
    draft[field] = typeof raw[field] === 'string' ? raw[field] : ''
  }
  draft.sleepTouched = raw.sleepTouched === true
  draft.stateId = typeof raw.stateId === 'string' && STATE_IDS.includes(raw.stateId) ? raw.stateId : ''
  const factors = Array.isArray(raw.factors) ? raw.factors : []
  const cleanFactors = []
  for (const key of factors) {
    if (typeof key !== 'string' || cleanFactors.includes(key)) continue
    const fixed = FACTOR_IDS.includes(key)
    const custom = key.startsWith(CUSTOM_FACTOR_PREFIX)
      && key.length > CUSTOM_FACTOR_PREFIX.length
      && key.length <= CUSTOM_FACTOR_PREFIX.length + MAX_CUSTOM_FACTOR_LENGTH
    if (fixed || custom) cleanFactors.push(key)
  }
  draft.factors = cleanFactors
  return draft
}

function sameDraftValue(a, b) {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false
    return a.every((value, index) => value === b[index])
  }
  return a === b
}

export function recordDraftIsDirty(draft, base) {
  if (!draft || !base) return false
  const keys = new Set([...Object.keys(base), ...Object.keys(draft)])
  for (const key of keys) {
    if (!sameDraftValue(draft[key], base[key])) return true
  }
  return false
}

function getStorage(storage) {
  if (storage) return storage
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export function loadRecordDraft(mode, anchorDate, storage) {
  const store = getStorage(storage)
  if (!store) return null
  try {
    const raw = store.getItem(recordDraftKey(mode, anchorDate))
    if (!raw) return null
    return sanitizeRecordDraft(JSON.parse(raw))
  } catch {
    return null
  }
}

export function saveRecordDraft(mode, anchorDate, draft, storage) {
  const store = getStorage(storage)
  if (!store) return false
  try {
    store.setItem(recordDraftKey(mode, anchorDate), JSON.stringify(draft))
    return true
  } catch {
    return false
  }
}

export function clearRecordDraft(mode, anchorDate, storage) {
  const store = getStorage(storage)
  if (!store) return false
  try {
    store.removeItem(recordDraftKey(mode, anchorDate))
    return true
  } catch {
    return false
  }
}
