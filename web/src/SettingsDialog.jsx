import { useId, useState } from 'react'
import { Dialog } from '../../src/app.jsx'
import {
  PROVIDERS,
  PROVIDER_IDS,
  cleanSettings,
} from './settings.js'
import { isAiErrorCode, testProvider } from './ai.js'

function Field({ id, label, hint, children, className = '' }) {
  return (
    <div className={`web-field ${className}`.trim()}>
      <label className="sc-label" htmlFor={id}>{label}</label>
      {children}
      {hint ? <p className="web-hint">{hint}</p> : null}
    </div>
  )
}

/**
 * The web app's AI settings: provider, API key, model, and a direct connection
 * test. Nothing is stored until Save; the test uses the values in the dialog.
 */
export default function SettingsDialog({ t, settings, onSave, onClose }) {
  const ids = useId()
  const idFor = name => `${ids}-${name}`
  const [draft, setDraft] = useState(() => cleanSettings(settings))
  const [showKey, setShowKey] = useState(false)
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState(null)
  const [saveFailed, setSaveFailed] = useState(false)

  const provider = PROVIDERS[draft.provider]
  const providerSettings = draft.providers[draft.provider] || { baseUrl: '', model: '', apiKey: '' }

  function changeProvider(nextId) {
    if (!PROVIDERS[nextId]) return
    setDraft(prev => {
      const existing = prev.providers[nextId] || { baseUrl: '', model: '', apiKey: '' }
      const filled = {
        baseUrl: existing.baseUrl || PROVIDERS[nextId].baseUrl,
        model: existing.model || PROVIDERS[nextId].model,
        apiKey: existing.apiKey,
      }
      return {
        ...prev,
        provider: nextId,
        providers: { ...prev.providers, [nextId]: filled },
      }
    })
    setShowKey(false)
    setTestResult(null)
    setSaveFailed(false)
  }

  function updateProvider(patch) {
    setDraft(prev => ({
      ...prev,
      providers: {
        ...prev.providers,
        [prev.provider]: { ...prev.providers[prev.provider], ...patch },
      },
    }))
    setTestResult(null)
    setSaveFailed(false)
  }

  async function handleTest() {
    if (testing) return
    setTesting(true)
    setTestResult(null)
    try {
      await testProvider(cleanSettings(draft))
      setTestResult({ ok: true })
    } catch (error) {
      const code = isAiErrorCode(error?.code) ? error.code : 'request_failed'
      setTestResult({ ok: false, code })
    } finally {
      setTesting(false)
    }
  }

  function handleSave() {
    const ok = onSave(cleanSettings(draft))
    if (ok === false) {
      setSaveFailed(true)
      return
    }
    setSaveFailed(false)
  }

  const testMessage = testResult
    ? testResult.ok
      ? t('web.testOk')
      : t('web.testFail', { message: t(`ai.error.${testResult.code}`) })
    : ''

  return (
    <Dialog t={t} title={t('web.settingsTitle')} onClose={onClose} className="web-dialog">
      <div className="sc-dialogBody">
        <p className="web-intro">{t('web.settingsIntro')}</p>
        <p className="web-hint">{t('web.aiOptional')}</p>
        <p className="web-quickStart">{t('web.quickStart')}</p>

        <div className="web-formStack">
          <Field id={idFor('provider')} label={t('web.provider')} hint={t('web.providerHint')}>
            <select
              id={idFor('provider')}
              className="sc-input web-select"
              value={draft.provider}
              onChange={event => changeProvider(event.target.value)}
            >
              {PROVIDER_IDS.map(id => (
                <option key={id} value={id}>{t(PROVIDERS[id].labelKey)}</option>
              ))}
            </select>
          </Field>

          {provider.keyUrl ? (
            <a className="web-keyLink" href={provider.keyUrl} target="_blank" rel="noreferrer">
              {t('web.getKey')}
            </a>
          ) : null}

          <Field id={idFor('key')} label={t('web.apiKey')} hint={t('web.apiKeyNote')}>
            <div className="web-secretRow">
              <input
                id={idFor('key')}
                className="sc-input"
                type={showKey ? 'text' : 'password'}
                value={providerSettings.apiKey}
                onChange={event => updateProvider({ apiKey: event.target.value })}
                placeholder={t('web.apiKeyPlaceholder')}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
              />
              <button
                type="button"
                className="sc-btn sc-btnSmall"
                aria-pressed={showKey}
                onClick={() => setShowKey(value => !value)}
              >
                {showKey ? t('web.hide') : t('web.show')}
              </button>
            </div>
            {draft.provider === 'custom' ? <p className="web-hint">{t('web.customKeyOptional')}</p> : null}
          </Field>

          <Field id={idFor('base')} label={t('web.apiBase')} hint={t('web.apiBaseHint')}>
            <input
              id={idFor('base')}
              className="sc-input"
              type="url"
              inputMode="url"
              value={providerSettings.baseUrl}
              onChange={event => updateProvider({ baseUrl: event.target.value })}
              placeholder={provider.baseUrl || t('web.apiBasePlaceholder')}
              autoComplete="off"
              spellCheck={false}
            />
          </Field>

          <Field id={idFor('model')} label={t('web.model')} hint={t(provider.modelHintKey)}>
            <input
              id={idFor('model')}
              className="sc-input"
              type="text"
              value={providerSettings.model}
              onChange={event => updateProvider({ model: event.target.value })}
              placeholder={provider.model || t('web.modelPlaceholder')}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
          </Field>

          {draft.provider === 'deepseek' ? (
            <label className="web-check">
              <input
                type="checkbox"
                checked={draft.thinkingDisabled !== false}
                onChange={event => {
                  setDraft(prev => ({ ...prev, thinkingDisabled: event.target.checked }))
                  setTestResult(null)
                }}
              />
              <span>
                <span className="web-checkLabel">{t('web.deepseekThinking')}</span>
                <span className="web-hint">{t('web.deepseekThinkingHint')}</span>
              </span>
            </label>
          ) : null}
        </div>

        <p className="web-note">{t('web.privacyNote')}</p>

        <div className="web-rule" />

        <h3 className="web-subTitle">{t('web.preferences')}</h3>
        <div className="web-grid2">
          <Field id={idFor('language')} label={t('web.language')}>
            <select
              id={idFor('language')}
              className="sc-input web-select"
              value={draft.language}
              onChange={event => setDraft(prev => ({ ...prev, language: event.target.value }))}
            >
              <option value="zh">简体中文</option>
              <option value="en">English</option>
            </select>
          </Field>
          <Field id={idFor('theme')} label={t('web.theme')}>
            <select
              id={idFor('theme')}
              className="sc-input web-select"
              value={draft.theme}
              onChange={event => setDraft(prev => ({ ...prev, theme: event.target.value }))}
            >
              <option value="auto">{t('web.themeAuto')}</option>
              <option value="light">{t('web.themeLight')}</option>
              <option value="dark">{t('web.themeDark')}</option>
            </select>
          </Field>
        </div>

        {testMessage ? (
          <p
            className={testResult?.ok ? 'web-testResult web-testOk' : 'web-testResult web-testErr'}
            role="status"
          >
            {testMessage}
          </p>
        ) : null}
        <p className="web-hint web-testNotice">{t('web.testNotice')}</p>
        {saveFailed ? <p className="web-testResult web-testErr" role="alert">{t('web.saveFailed')}</p> : null}

        <div className="sc-dialogActions sc-dialogActionsInBody web-dialogActions">
          <button
            type="button"
            className="sc-btn"
            disabled={testing}
            onClick={handleTest}
          >
            {testing ? t('web.testing') : t('web.test')}
          </button>
          <span className="web-actionSpacer" />
          <button type="button" className="sc-btn" onClick={onClose}>{t('web.cancel')}</button>
          <button type="button" className="sc-btn sc-btnPrimary" onClick={handleSave}>{t('web.save')}</button>
        </div>
      </div>
    </Dialog>
  )
}
