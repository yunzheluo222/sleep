/**
 * DSH client half of the Sleep healing bundle.
 *
 * Registers the shared page from app.jsx as a main-area panel and its icon in
 * the left sidebar. The standalone web app imports app.jsx directly.
 */
import { useState } from 'react'
import { SleepCycleIcon, SleepCyclePage } from './app.jsx'
import BackupDialog from '../web/src/BackupDialog.jsx'
import { STORAGE_KEY } from './model.js'
import { NS, en, zh } from './locales.js'

const PACKAGE_NAME = '@dsh-local/view-5eab93de-0087-4b04-b20e-8ae616200e0b'
const PANEL_ID = `${PACKAGE_NAME}:sleep-cycle`

/** Required Client services: slot registration, localized copy, and panel navigation. */
export const inject = ['slots', 'locale', 'layout']

/**
 * The DSH host has no standalone settings/backup toolbar of its own, so give
 * the shared page the same JSON backup flow as the web app. A restore is
 * written to the same localStorage key; the shared page already listens for
 * `storage`, so a synthetic event refreshes it without reloading DSH.
 */
export function SleepCyclePanel(props) {
  const [backupOpen, setBackupOpen] = useState(false)
  const t = props.t

  function handleRestored() {
    setBackupOpen(false)
    try {
      window.dispatchEvent(new StorageEvent('storage', {
        key: STORAGE_KEY,
        newValue: window.localStorage.getItem(STORAGE_KEY),
      }))
    } catch {
      // If the host does not allow constructing StorageEvent, the next open
      // of the page will still read the restored value from localStorage.
    }
  }

  return (
    <SleepCyclePage
      {...props}
      onOpenBackup={() => setBackupOpen(true)}
      extras={(
        <>
          {props.extras}
          {backupOpen ? (
            <BackupDialog
              t={t}
              onClose={() => setBackupOpen(false)}
              onRestored={handleRestored}
            />
          ) : null}
        </>
      )}
    />
  )
}

/**
 * Install the sidebar launcher and its page for the lifetime of this plugin.
 * @param ctx - the Client plugin context.
 */
export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'sleep-cycle: dictionaries')
  const t = ctx.locale.bind(NS)

  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ID,
    locale: NS,
  }, SleepCyclePanel))

  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ID,
    order: 20,
    locale: NS,
    label: () => t('panel.title'),
  }, SleepCycleIcon))

  // A removed page must not leave the layout pointing at a panel key that no
  // longer exists. Only leave when this plugin's own page is still selected.
  ctx.effect(() => () => {
    try {
      const layout = ctx.get('layout')
      if (layout && layout.panelInfo.getSnapshot().activePanelId === PANEL_ID) layout.selectPanel(null)
    } catch {
      // The layout may itself be unloading at profile shutdown; nothing to do.
    }
  }, 'sleep-cycle: leave own panel on unload')
}

export { SleepCycleIcon, SleepCyclePage }
