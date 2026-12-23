/**
 * Browser-local settings for the standalone web app.
 *
 * The API key never leaves this browser except in the direct request the user
 * makes to their own model provider. It is not part of the sleep data backup
 * and is never sent to the static site host.
 */

export const SETTINGS_KEY = 'sleep-healing-web:settings:v1'

export const PROVIDERS = {
  deepseek: {
    id: 'deepseek',
    labelKey: 'web.providerDeepseek',
    baseUrl: 'https://api.deepseek.com',
    model: 'deepseek-flash',
    modelHintKey: 'web.modelHintDeepseek',
    keyUrl: 'https://platform.deepseek.com/api_keys',
  },
  doubao: {
    id: 'doubao',
    labelKey: 'web.providerDoubao',
    baseUrl: 'https://ark.cn-beijing.volces.com/api/v3',
    model: '',
    modelHintKey: 'web.modelHintDoubao',
    keyUrl: 'https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey',
  },
  custom: {
    id: 'custom',
    labelKey: 'web.providerCustom',
    baseUrl: '',
    model: '',
    modelHintKey: 'web.modelHintCustom',
    keyUrl: '',
  },
}

export const PROVIDER_IDS = Object.keys(PROVIDERS)

export function detectLanguage() {
  try {
    return String(window.navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en'
  } catch {
    return 'zh'
  }
}

export function defaultSettings() {
  const providers = {}
  for (const id of PROVIDER_IDS) {
    providers[id] = { baseUrl: PROVIDERS[id].baseUrl, model: PROVIDERS[id].model, apiKey: '' }
  }
  return {
    language: detectLanguage(),
    theme: 'auto',
    thinkingDisabled: true,
    provider: 'deepseek',
    providers,
  }
}

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

/** Read stored settings, merging every provider so partial/older values stay usable. */
export function loadSettings() {
  const base = defaultSettings()
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY)
    if (!raw) return base
    const stored = JSON.parse(raw)
    if (!stored || typeof stored !== 'object') return base
    if (stored.language === 'zh' || stored.language === 'en') base.language = stored.language
    if (stored.theme === 'auto' || stored.theme === 'light' || stored.theme === 'dark') base.theme = stored.theme
    if (typeof stored.thinkingDisabled === 'boolean') base.thinkingDisabled = stored.thinkingDisabled
    if (PROVIDER_IDS.includes(stored.provider)) base.provider = stored.provider
    if (stored.providers && typeof stored.providers === 'object') {
      for (const id of PROVIDER_IDS) {
        const item = stored.providers[id]
        if (!item || typeof item !== 'object') continue
        base.providers[id] = {
          baseUrl: cleanString(item.baseUrl),
          model: cleanString(item.model),
          apiKey: cleanString(item.apiKey),
        }
      }
    }
    return base
  } catch {
    return base
  }
}

export function saveSettings(settings) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    return true
  } catch {
    return false
  }
}

/** Normalize values typed by the user before they are stored or sent. */
export function cleanSettings(settings) {
  const next = {
    language: settings.language === 'en' ? 'en' : 'zh',
    theme: ['auto', 'light', 'dark'].includes(settings.theme) ? settings.theme : 'auto',
    thinkingDisabled: settings.thinkingDisabled !== false,
    provider: PROVIDER_IDS.includes(settings.provider) ? settings.provider : 'deepseek',
    providers: {},
  }
  for (const id of PROVIDER_IDS) {
    const item = settings.providers?.[id] || {}
    next.providers[id] = {
      baseUrl: cleanString(item.baseUrl),
      model: cleanString(item.model),
      apiKey: cleanString(item.apiKey),
    }
  }
  return next
}

export function activeConfig(settings) {
  const provider = PROVIDERS[settings.provider] ? settings.provider : 'deepseek'
  const item = settings.providers?.[provider] || {}
  return {
    provider,
    baseUrl: cleanString(item.baseUrl),
    model: cleanString(item.model),
    apiKey: cleanString(item.apiKey),
  }
}

export function completionsUrl(baseUrl) {
  const base = cleanString(baseUrl).replace(/\/+$/u, '')
  if (!base) return ''
  return /\/chat\/completions$/iu.test(base) ? base : `${base}/chat/completions`
}
