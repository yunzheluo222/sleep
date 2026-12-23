/**
 * DSH client half of the Sleep healing bundle.
 *
 * Registers the shared page from app.jsx as a main-area panel and its icon in
 * the left sidebar. The standalone web app imports app.jsx directly.
 */
import { SleepCycleIcon, SleepCyclePage } from './app.jsx'
import { NS, en, zh } from './locales.js'

const PACKAGE_NAME = '@dsh-local/view-5eab93de-0087-4b04-b20e-8ae616200e0b'
const PANEL_ID = `${PACKAGE_NAME}:sleep-cycle`

/** Required Client services: slot registration, localized copy, and panel navigation. */
export const inject = ['slots', 'locale', 'layout']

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
  }, SleepCyclePage))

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
