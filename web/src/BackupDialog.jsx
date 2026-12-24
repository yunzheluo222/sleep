import { useRef, useState } from 'react'
import { Dialog } from '../../src/app.jsx'
import {
  downloadBackup,
  parseBackup,
  restoreBackup,
  summarizeState,
} from './backup.js'

function importErrorKey(error) {
  if (error?.code === 'unsupported') return 'web.importUnsupported'
  if (error?.code === 'invalid') return 'web.importInvalid'
  return 'web.importFileError'
}

/**
 * The web app stores everything in localStorage, which browsers may clear.
 * This dialog gives a plain JSON export and a guarded restore flow.
 */
export default function BackupDialog({ t, onClose, onRestored }) {
  const fileInput = useRef(null)
  const [pending, setPending] = useState(null)
  const [errorKey, setErrorKey] = useState('')
  const [busy, setBusy] = useState(false)

  function handleDownload() {
    setErrorKey('')
    try {
      downloadBackup()
    } catch {
      setErrorKey('web.exportFailed')
    }
  }

  function openPicker() {
    setErrorKey('')
    if (fileInput.current) {
      fileInput.current.value = ''
      fileInput.current.click()
    }
  }

  async function handleFile(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setPending(null)
    setErrorKey('')
    if (file.size > 8 * 1024 * 1024) {
      setErrorKey('web.importInvalid')
      return
    }
    try {
      const text = await file.text()
      const state = parseBackup(text)
      setPending({ name: file.name, state, summary: summarizeState(state) })
    } catch (error) {
      setErrorKey(importErrorKey(error))
    }
  }

  function handleRestore() {
    if (!pending || busy) return
    setBusy(true)
    setErrorKey('')
    try {
      const restored = restoreBackup(pending.state)
      // The web app has no host page to refresh it, so reload. A host that
      // embeds the shared page (the DSH plugin) can refresh its own state.
      if (onRestored) onRestored(restored)
      else window.location.reload()
    } catch {
      setBusy(false)
      setErrorKey('web.importFailed')
    }
  }

  const summary = pending?.summary

  return (
    <Dialog t={t} title={t('web.backupTitle')} onClose={onClose} className="web-dialog">
      <div className="sc-dialogBody">
        <p className="web-intro">{t('web.backupIntro')}</p>
        <p className="web-note">{t('web.backupNote')}</p>

        <div className="web-backupActions">
          <button type="button" className="sc-btn sc-btnPrimary" onClick={handleDownload}>
            {t('web.backupDownload')}
          </button>
          <button type="button" className="sc-btn" onClick={openPicker}>
            {t('web.backupRestore')}
          </button>
          <input
            ref={fileInput}
            className="web-fileInput"
            type="file"
            accept=".json,application/json"
            tabIndex={-1}
            aria-hidden="true"
            onChange={handleFile}
          />
        </div>

        {errorKey ? (
          <p className="web-testResult web-testErr" role="alert">{t(errorKey)}</p>
        ) : null}

        {pending && summary ? (
          <section className="web-backupPreview" aria-label={t('web.backupFileChosen', { name: pending.name })}>
            <p className="web-backupFile">{t('web.backupFileChosen', { name: pending.name })}</p>
            <p className="web-backupStats">
              <span>{t('web.statsRecords', { n: summary.records })}</span>
              <span>{t('web.statsReviews', { n: summary.reviews })}</span>
              <span>{t('web.statsAnalyses', { n: summary.analyses })}</span>
            </p>
            {summary.from ? (
              <p className="web-hint">{t('web.backupRange', { from: summary.from, to: summary.to })}</p>
            ) : null}
            <p className="web-warning">{t('web.importWarning')}</p>
            <div className="web-backupConfirm">
              <button
                type="button"
                className="sc-btn sc-btnPrimary"
                disabled={busy}
                onClick={handleRestore}
              >
                {t('web.importConfirm')}
              </button>
              <button
                type="button"
                className="sc-btn"
                disabled={busy}
                onClick={() => { setPending(null); setErrorKey('') }}
              >
                {t('web.cancel')}
              </button>
            </div>
          </section>
        ) : null}

        <div className="sc-dialogActions sc-dialogActionsInBody web-dialogActions">
          <span className="web-actionSpacer" />
          <button type="button" className="sc-btn" onClick={onClose}>{t('action.close')}</button>
        </div>
      </div>
    </Dialog>
  )
}
