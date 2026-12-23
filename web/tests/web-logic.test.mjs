import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  SETTINGS_KEY,
  activeConfig,
  cleanSettings,
  completionsUrl,
  defaultSettings,
  loadSettings,
  saveSettings,
} from '../src/settings.js'
import { validateConfig, webSystemPrompt } from '../src/ai.js'
import {
  BACKUP_APP,
  BACKUP_FORMAT_VERSION,
  buildBackupPackage,
  parseBackup,
  summarizeState,
} from '../src/backup.js'
import { qrDataUrl, resolveShareUrl } from '../src/share.js'
import { WEB_COPY } from '../src/webCopy.js'
import { makeT } from '../src/i18n.js'
import { STORAGE_KEY, STATE_VERSION, emptyState } from '../../src/model.js'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function installWindow({ location } = {}) {
  const data = new Map()
  const localStorage = {
    getItem: key => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: key => data.delete(key),
    clear: () => data.clear(),
  }
  globalThis.window = {
    localStorage,
    navigator: { language: 'zh-CN' },
    location: location || {
      protocol: 'https:',
      hostname: 'yunzheluo222.github.io',
      origin: 'https://yunzheluo222.github.io',
      pathname: '/sleep/',
    },
  }
  return globalThis.window
}

function sampleState() {
  return {
    ...emptyState(),
    guideSeen: true,
    records: {
      '2026-12-23': {
        date: '2026-12-23',
        bedtime: '23:30',
        waketime: '07:00',
        sleepMinutes: 420,
        state: 'steady',
        factors: ['reading', 'windDown'],
        sleepLog: '睡前读了十页书。',
        dreamLog: '',
        successLog: '',
        gratitudeLog: '',
        note: '',
        createdAt: 1,
        updatedAt: 2,
      },
    },
    analyses: {
      'week:2026-12-21': {
        version: 1,
        fingerprint: 'abc-123',
        seen: '你认真记下了这一周。',
        observation: '只是一条初步线索。',
        suggestion: '今晚早点放下手机。',
        closing: '这样就很好。',
        generatedAt: 3,
        provider: 'custom',
        model: 'mock-model',
      },
    },
  }
}

test('settings: provider defaults and a clean round-trip', () => {
  installWindow()
  const defaults = defaultSettings()
  assert.equal(defaults.provider, 'deepseek')
  assert.equal(defaults.providers.deepseek.baseUrl, 'https://api.deepseek.com')
  assert.equal(defaults.providers.deepseek.model, 'deepseek-flash')
  assert.equal(defaults.providers.deepseek.apiKey, '')
  assert.equal(defaults.providers.doubao.baseUrl, 'https://ark.cn-beijing.volces.com/api/v3')

  const cleaned = cleanSettings({
    language: 'en',
    theme: 'dark',
    thinkingDisabled: false,
    provider: 'doubao',
    providers: {
      deepseek: { baseUrl: ' https://api.deepseek.com ', model: ' deepseek-flash ', apiKey: ' ' },
      doubao: { baseUrl: ' https://ark.cn-beijing.volces.com/api/v3/ ', model: ' ep-test ', apiKey: ' secret ' },
    },
  })
  assert.equal(cleaned.providers.doubao.apiKey, 'secret')
  assert.equal(cleaned.providers.doubao.baseUrl, 'https://ark.cn-beijing.volces.com/api/v3/')
  assert.equal(cleaned.providers.deepseek.apiKey, '')
  assert.equal(cleaned.thinkingDisabled, false)

  assert.equal(saveSettings(cleaned), true)
  assert.deepEqual(loadSettings(), cleaned)
  assert.ok(window.localStorage.getItem(SETTINGS_KEY))
})

test('settings: corrupt storage falls back to safe defaults', () => {
  installWindow()
  // An invalid language / theme / provider must never reach the page.
  const clean = cleanSettings({ language: 'fr', theme: 'blue', provider: 'unknown' })
  assert.equal(clean.language, 'zh')
  assert.equal(clean.theme, 'auto')
  assert.equal(clean.provider, 'deepseek')
  assert.equal(clean.thinkingDisabled, true)

  window.localStorage.setItem(SETTINGS_KEY, '{not json')
  assert.equal(loadSettings().provider, 'deepseek')
  assert.equal(loadSettings().providers.deepseek.model, 'deepseek-flash')
})

test('settings: completion URLs and active provider', () => {
  installWindow()
  assert.equal(completionsUrl('https://api.deepseek.com/'), 'https://api.deepseek.com/chat/completions')
  assert.equal(completionsUrl('https://api.deepseek.com/v1'), 'https://api.deepseek.com/v1/chat/completions')
  assert.equal(completionsUrl('https://example.com/v1/chat/completions'), 'https://example.com/v1/chat/completions')
  assert.equal(completionsUrl('   '), '')

  const settings = defaultSettings()
  settings.provider = 'custom'
  settings.providers.custom = { baseUrl: ' https://example.com/v1 ', model: ' m ', apiKey: '' }
  assert.deepEqual(activeConfig(settings), {
    provider: 'custom',
    baseUrl: 'https://example.com/v1',
    model: 'm',
    apiKey: '',
  })
})

test('AI config: a key is required for hosted providers but not for a custom endpoint', () => {
  installWindow()
  const noKey = defaultSettings()
  assert.throws(() => validateConfig(noKey), error => error.code === 'missing_key')

  noKey.providers.deepseek.apiKey = 'test-key'
  const valid = validateConfig(noKey)
  assert.equal(valid.endpoint, 'https://api.deepseek.com/chat/completions')
  assert.equal(valid.config.provider, 'deepseek')

  const custom = defaultSettings()
  custom.provider = 'custom'
  custom.providers.custom = { baseUrl: 'http://127.0.0.1:11434/v1/', model: 'local-model', apiKey: '' }
  assert.equal(validateConfig(custom).endpoint, 'http://127.0.0.1:11434/v1/chat/completions')

  const badProtocol = defaultSettings()
  badProtocol.provider = 'custom'
  badProtocol.providers.custom = { baseUrl: 'ftp://example.com', model: 'm', apiKey: '' }
  assert.throws(() => validateConfig(badProtocol), error => error.code === 'invalid_config')

  const noModel = defaultSettings()
  noModel.provider = 'custom'
  noModel.providers.custom = { baseUrl: 'http://127.0.0.1:11434/v1', model: '', apiKey: '' }
  assert.throws(() => validateConfig(noModel), error => error.code === 'invalid_config')
})

test('AI prompt: the web prompt does not call itself a DSH plugin or DeepSeek', () => {
  const original = webSystemPrompt('zh')
  assert.ok(original.length > 100)
  assert.ok(!original.includes('插件'))
  assert.ok(!original.includes('DeepSeek'))
  assert.ok(original.includes('「睡眠疗愈」里'))
  assert.ok(original.includes('睡眠观察'))
})

test('web copy: both languages are complete for every t() key the shared page renders', () => {
  assert.deepEqual(Object.keys(WEB_COPY.en).sort(), Object.keys(WEB_COPY.zh).sort())
  const source = fs.readFileSync(path.join(packageRoot, '..', 'src', 'app.jsx'), 'utf8')
  const tEn = makeT('en')
  const tZh = makeT('zh')
  for (const match of source.matchAll(/\bt\('([^'\n]+)'/g)) {
    const key = match[1]
    assert.notEqual(tEn(key), key, `missing web en key ${key}`)
    assert.notEqual(tZh(key), key, `missing web zh key ${key}`)
  }
  assert.match(tZh('web.aiOptional'), /不填 API Key/u)
  assert.match(tEn('web.backup'), /Backup/u)
  assert.match(tEn('share.subtitle'), /share it/u)
  assert.match(tZh('share.subtitle'), /分享/u)
  assert.equal(tEn('web.testFail', { message: 'x' }), 'Connection failed: x')
  assert.equal(tZh('web.testFail', { message: 'x' }), '连接未通过：x')
})

test('backup: package excludes settings and round-trips through the parser', () => {
  installWindow()
  const state = sampleState()
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  // The settings key holds an API key and must never leak into the backup.
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify({ providers: { deepseek: { apiKey: 'sk-do-not-export' } } }))

  const pkg = buildBackupPackage()
  assert.equal(pkg.data.app, BACKUP_APP)
  assert.equal(pkg.data.formatVersion, BACKUP_FORMAT_VERSION)
  assert.match(pkg.fileName, /^sleep-healing-backup-\d{4}\d{2}\d{2}-\d{2}\d{2}\.json$/u)
  assert.deepEqual(pkg.summary, { records: 1, reviews: 0, analyses: 1, from: '2026-12-23', to: '2026-12-23' })
  // sanitizeState moves 420 minutes onto the shared half-cycle grid: 4.5 × 90 = 405.
  assert.equal(pkg.data.state.records['2026-12-23'].sleepMinutes, 405)
  assert.equal(JSON.stringify(pkg.data).includes('apiKey'), false)
  assert.equal(JSON.stringify(pkg.data).includes('sk-do-not-export'), false)

  const parsed = parseBackup(JSON.stringify(pkg.data))
  assert.equal(parsed.version, STATE_VERSION)
  assert.equal(parsed.records['2026-12-23'].sleepLog, '睡前读了十页书。')
  assert.equal(parsed.analyses['week:2026-12-21'].seen, '你认真记下了这一周。')
  assert.ok(parsed.wisdom.startedOn, 'parsed backups start the wisdom rotation')

  // A raw shared-page state (same shape as the DSH plugin storage) is accepted too.
  const raw = parseBackup(JSON.stringify(state))
  assert.equal(raw.records['2026-12-23'].sleepMinutes, 405)
  assert.equal(summarizeState(raw).records, 1)
})

test('backup: invalid and incompatible files are rejected with stable error codes', () => {
  installWindow()
  assert.throws(() => parseBackup('not json'), error => error.code === 'invalid')
  assert.throws(() => parseBackup('[]'), error => error.code === 'invalid')
  assert.throws(() => parseBackup(JSON.stringify({ app: BACKUP_APP, formatVersion: 2, state: sampleState() })), error => error.code === 'unsupported')
  assert.throws(() => parseBackup(JSON.stringify({ ...sampleState(), version: 99 })), error => error.code === 'unsupported')
  assert.throws(() => parseBackup(JSON.stringify({ version: 1, records: { '2026-12-23': { bedtime: 'nope' } } })), error => error.code === 'invalid')
  assert.deepEqual(summarizeState(emptyState()), { records: 0, reviews: 0, analyses: 0, from: '', to: '' })
})

test('share: public URL, localhost placeholder and QR data URL', () => {
  installWindow()
  assert.equal(resolveShareUrl(), 'https://yunzheluo222.github.io/sleep/')

  installWindow({
    location: { protocol: 'https:', hostname: 'yunzheluo222.github.io', origin: 'https://yunzheluo222.github.io', pathname: '/sleep/index.html' },
  })
  assert.equal(resolveShareUrl(), 'https://yunzheluo222.github.io/sleep/')

  installWindow({
    location: { protocol: 'http:', hostname: '127.0.0.1', origin: 'http://127.0.0.1:4173', pathname: '/' },
  })
  assert.equal(resolveShareUrl(), '')

  installWindow({
    location: { protocol: 'https:', hostname: 'example.com', origin: 'https://example.com', pathname: '/sleep' },
  })
  const url = 'https://example.com/sleep/'
  const qr = qrDataUrl(url)
  assert.match(qr, /^data:image\//u)
  assert.notEqual(qrDataUrl(url), qrDataUrl('https://example.com/sleep/?another=1'))
  assert.equal(qrDataUrl(''), '')

  installWindow({
    location: { protocol: 'file:', hostname: '', origin: 'null', pathname: '/Users/xiao/sleep-healing-offline.html' },
  })
  assert.equal(resolveShareUrl(), '', 'a local HTML file must not pretend to have a public share link')
})

test('web copy: an offline share card has its own wording instead of a scan prompt', () => {
  for (const language of ['en', 'zh']) {
    const copy = WEB_COPY[language]
    assert.ok(copy['web.offlineShareNote'], `missing offline note (${language})`)
    assert.ok(copy['share.qrOfflineLabel'], `missing offline label (${language})`)
    assert.ok(copy['share.qrOfflinePlaceholder'], `missing offline placeholder (${language})`)
    assert.ok(copy['share.qrOfflineHint'], `missing offline hint (${language})`)
  }
  assert.match(makeT('zh')('web.offlineShareNote'), /二维码留空/u)
  assert.match(makeT('en')('web.offlineShareNote'), /QR area/u)
})
