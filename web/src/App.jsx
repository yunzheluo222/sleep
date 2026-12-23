import { useCallback, useEffect, useMemo, useState } from 'react'
import { SleepCyclePage } from '../../src/app.jsx'
import { makeT } from './i18n.js'
import { loadSettings, saveSettings } from './settings.js'
import { analyzeWithProvider } from './ai.js'
import { qrDataUrl, resolveShareUrl } from './share.js'
import SettingsDialog from './SettingsDialog.jsx'
import BackupDialog from './BackupDialog.jsx'

function useDocumentTheme(theme) {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'auto' && media.matches)
      document.body.toggleAttribute('data-ds-dark-theme', dark)
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', dark ? '#0f1714' : '#faf8f3')
    }
    apply()
    if (theme !== 'auto' || typeof media.addEventListener !== 'function') return undefined
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [theme])
}

export default function App() {
  const [settings, setSettings] = useState(loadSettings)
  const [dialog, setDialog] = useState(null)
  const [analysisRevision, setAnalysisRevision] = useState(0)

  const t = useMemo(() => makeT(settings.language), [settings.language])

  useDocumentTheme(settings.theme)

  useEffect(() => {
    document.documentElement.lang = settings.language === 'en' ? 'en' : 'zh-CN'
    document.title = settings.language === 'en'
      ? 'Sleep Tracking and Healing'
      : '睡眠疗愈 · Sleep Tracking and Healing'
  }, [settings.language])

  const analyze = useCallback(
    async ({ payload }) => analyzeWithProvider({ settings, payload }),
    [settings],
  )

  const share = useMemo(() => {
    const url = resolveShareUrl()
    const offlineFile = typeof window !== 'undefined' && window.location.protocol === 'file:'
    return {
      url,
      qrImage: qrDataUrl(url),
      // The shared page falls back to its original WeChat QR image when no
      // qrImage is given. The web version has no such account; leave the QR
      // area blank rather than showing a code that cannot open this page.
      qrFallback: null,
      shareNote: offlineFile ? t('web.offlineShareNote') : '',
    }
  }, [t])

  const handleSaveSettings = useCallback(next => {
    const ok = saveSettings(next)
    setSettings(next)
    if (ok) {
      setDialog(null)
      setAnalysisRevision(value => value + 1)
    }
    return ok
  }, [])

  return (
    <SleepCyclePage
      t={t}
      analyze={analyze}
      analysisRevision={analysisRevision}
      share={share}
      onOpenSettings={() => setDialog('settings')}
      onOpenBackup={() => setDialog('backup')}
      extras={(
        <>
          {dialog === 'settings' ? (
            <SettingsDialog
              t={t}
              settings={settings}
              onSave={handleSaveSettings}
              onClose={() => setDialog(null)}
            />
          ) : null}
          {dialog === 'backup' ? (
            <BackupDialog t={t} onClose={() => setDialog(null)} />
          ) : null}
        </>
      )}
    />
  )
}
