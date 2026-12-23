/**
 * Export and restore sleep records as a JSON file.
 *
 * Records live in one localStorage key. A backup includes the sanitized sleep
 * state (records, reviews, quotes, saved observations, preferences around the
 * shared page) and deliberately excludes the web app's API key/settings.
 */

import {
  STATE_VERSION,
  STORAGE_KEY,
  emptyState,
  ensureWisdomStarted,
  sanitizeState,
} from '../../src/model.js'

export const BACKUP_APP = 'sleep-healing-web'
export const BACKUP_FORMAT_VERSION = 1

function fail(code, detail) {
  const error = new Error(detail || code)
  error.code = code
  return error
}

function storedState() {
  let raw
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    throw fail('storage')
  }
  if (!raw) return ensureWisdomStarted(emptyState())
  try {
    return ensureWisdomStarted(sanitizeState(JSON.parse(raw)))
  } catch {
    throw fail('invalid')
  }
}

export function summarizeState(state) {
  const dates = Object.keys(state.records || {}).sort()
  return {
    records: dates.length,
    reviews: Object.keys(state.reviews || {}).length,
    analyses: Object.keys(state.analyses || {}).length,
    from: dates[0] || '',
    to: dates[dates.length - 1] || '',
  }
}

function dateStamp(date = new Date()) {
  const pad = value => String(value).padStart(2, '0')
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    '-',
    pad(date.getHours()),
    pad(date.getMinutes()),
  ].join('')
}

export function buildBackupPackage() {
  const state = storedState()
  return {
    fileName: `sleep-healing-backup-${dateStamp()}.json`,
    data: {
      app: BACKUP_APP,
      formatVersion: BACKUP_FORMAT_VERSION,
      exportedAt: new Date().toISOString(),
      state,
    },
    summary: summarizeState(state),
  }
}

export function downloadBackup() {
  const { fileName, data } = buildBackupPackage()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  anchor.rel = 'noopener'
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 3000)
  return fileName
}

/**
 * Parse a backup file. Accepts our wrapper and a raw shared-page state object.
 * Returns the sanitized state that can be written back to STORAGE_KEY.
 */
export function parseBackup(text) {
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw fail('invalid')
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw fail('invalid')

  let state = parsed
  if (parsed.app === BACKUP_APP) {
    if (parsed.formatVersion !== BACKUP_FORMAT_VERSION) throw fail('unsupported')
    state = parsed.state
  }
  if (!state || typeof state !== 'object' || Array.isArray(state)) throw fail('invalid')
  if (state.version !== STATE_VERSION) {
    throw fail(typeof state.version === 'number' ? 'unsupported' : 'invalid')
  }

  let clean
  try {
    clean = sanitizeState(state)
  } catch {
    throw fail('invalid')
  }
  const hadRecords = state.records && typeof state.records === 'object'
    && Object.keys(state.records).length > 0
  if (hadRecords && Object.keys(clean.records || {}).length === 0) throw fail('invalid')
  return ensureWisdomStarted(clean)
}

/** Write an already-parsed backup, downloading a safety copy of current data first. */
export function restoreBackup(cleanState) {
  try {
    downloadBackup()
  } catch {
    // The safety copy is best-effort; the user already has the file being restored.
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanState))
  } catch {
    throw fail('storage')
  }
  return cleanState
}
