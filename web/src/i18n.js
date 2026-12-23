import { en, zh } from '../../src/locales.js'
import { WEB_COPY } from './webCopy.js'

const DICTIONARIES = {
  en: { ...en, ...WEB_COPY.en },
  zh: { ...zh, ...WEB_COPY.zh },
}

/**
 * Build the same small `t(key, params)` helper the shared page expects.
 * Web-only copy and web wording overrides live in WEB_COPY.
 */
export function makeT(language) {
  const dictionary = DICTIONARIES[language === 'en' ? 'en' : 'zh']
  const fallback = DICTIONARIES.en
  return function t(key, params) {
    let value = dictionary[key]
    if (value === undefined) value = fallback[key]
    if (value === undefined) value = key
    if (!params) return value
    return value.replace(/\{(\w+)\}/gu, (match, name) => (
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
    ))
  }
}
