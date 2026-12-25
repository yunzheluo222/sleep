/**
 * Sleep healing page — shared by the DSH plugin and the standalone web app.
 *
 * All page state is local to the browser. The optional `analyze` prop lets the
 * web app call a model provider directly; without it the page posts to the DSH
 * host route as before. Everything else about the UI is shared verbatim.
 */

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import CSS from './styles.css'
import {
  CUSTOM_FACTOR_PREFIX,
  CYCLE_MINUTES,
  FACTOR_IDS,
  MAX_CUSTOM_FACTOR_LENGTH,
  MAX_LOG_LENGTH,
  MAX_SLEEP_CYCLES,
  POINTS,
  STATE_IDS,
  STORAGE_KEY,
  stageReportReady,
  WEEKLY_PROGRESS_MARKS,
  WEEKLY_TARGET_CYCLES,
  weeklyProgressMax,
  addDays,
  analyzeFactors,
  cycleOf,
  defaultSleepCycles,
  emptyState,
  ensureWisdomStarted,
  maxSleepCyclesForWindow,
  isValidISODate,
  isValidTime,
  latestQuoteDate,
  nightWindow,
  pointsSummary,
  sanitizeState,
  stageReviewKey,
  stageSummary,
  todayISO,
  weekReviewKey,
  weekStartOf,
  weekSummary,
  weekdayIndex,
} from './model.js'
import {
  ANALYSIS_ENDPOINT,
  analysisEligible,
  analysisEntryFresh,
  analysisFingerprint,
  analysisKey,
  buildAnalysisPayload,
  buildAnalysisRequestState,
} from './analysis.js'
import { dailyTuningLine, pickQuote, quoteById, quoteSourceLabel } from './quotes.js'
import { parseRecordText } from './quickFill.js'
import {
  buildRecordDraft,
  clearRecordDraft,
  loadRecordDraft,
  recordDraftIsDirty,
  saveRecordDraft,
} from './recordDraft.js'
import { drawShareCard, loadShareImage } from './shareCard.js'
import { MINI_PROGRAM_CODE_URL } from './miniProgram.js'
import { SUPPORT_QR_DATA_URL } from './supportQr.js'
import { SLEEP_WISDOM, SLEEP_WISDOM_GROUPS, wisdomDayState } from './wisdom.js'

const FEEDBACK_URL = 'https://my.feishu.cn/share/base/form/shrcnq2oHo6vMJ3QStf7omevxxh'

const WEEKDAY_KEYS = ['weekday.mon', 'weekday.tue', 'weekday.wed', 'weekday.thu', 'weekday.fri', 'weekday.sat', 'weekday.sun']

/* --------------------------------------------------------------------------
 * Small formatting helpers
 * ------------------------------------------------------------------------ */

function shortDate(value, t) {
  const parts = value.split('-').map(Number)
  return t('date.md', { month: parts[1], day: parts[2] })
}

function fullDate(value, t) {
  const parts = value.split('-').map(Number)
  return t('date.ymd', { year: parts[0], month: parts[1], day: parts[2] })
}

function rangeText(start, end, t) {
  const startYear = start.slice(0, 4)
  const endYear = end.slice(0, 4)
  if (startYear === endYear) {
    return `${startYear} · ${t('week.dayRange', { start: shortDate(start, t), end: shortDate(end, t) })}`
  }
  return t('week.dayRange', { start: fullDate(start, t), end: fullDate(end, t) })
}

function weekdayText(value, t) {
  const index = weekdayIndex(value)
  return index === null ? '' : t(WEEKDAY_KEYS[index])
}

function monthDayText(value, t) {
  const parts = value.split('-').map(Number)
  return t('date.mdLong', { month: parts[1], day: parts[2] })
}

function monthYearText(value, t) {
  const parts = value.split('-').map(Number)
  try {
    return new Intl.DateTimeFormat(t('locale.code'), { year: 'numeric', month: 'long' }).format(new Date(parts[0], parts[1] - 1, 1))
  } catch {
    return `${parts[0]} · ${parts[1]}`
  }
}

function stateText(value, t) {
  if (STATE_IDS.includes(value)) return t(`state.${value}`)
  return value || t('overview.none')
}

function factorText(value, t) {
  if (FACTOR_IDS.includes(value)) return t(`factor.${value}`)
  if (value.startsWith(CUSTOM_FACTOR_PREFIX)) return value.slice(CUSTOM_FACTOR_PREFIX.length)
  return value
}

function durationText(minutes, t) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours > 0) return t('duration.hoursMinutes', { h: hours, m: rest })
  return t('duration.minutes', { n: rest })
}

function sleepHoursText(minutes) {
  return String(Number((minutes / 60).toFixed(2)))
}

function signed(value) {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}`
}

function readStoredState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const initial = ensureWisdomStarted(emptyState())
      writeStoredState(initial)
      return initial
    }
    const clean = sanitizeState(JSON.parse(raw))
    const repaired = normalizeQuoteState(ensureWisdomStarted(clean))
    if (repaired !== clean) writeStoredState(repaired)
    return repaired
  } catch {
    return ensureWisdomStarted(emptyState())
  }
}

/**
 * Quote IDs can disappear when the curated pool changes. Keep valid quotes,
 * drop orphan quotes, and give a current-pool line to any existing record that
 * still has none. This prevents a removed ID from blocking the next valid draw.
 */
function normalizeQuoteState(state) {
  const quotes = { ...state.quotes }
  let changed = false
  for (const date of Object.keys(quotes)) {
    if (!state.records[date] || !quoteById(quotes[date])) {
      delete quotes[date]
      changed = true
    }
  }
  for (const date of Object.keys(state.records).sort()) {
    if (!quotes[date]) {
      quotes[date] = pickQuote(quotes).id
      changed = true
    }
  }
  return changed ? { ...state, quotes } : state
}

function writeStoredState(next) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    return true
  } catch {
    return false
  }
}

/* --------------------------------------------------------------------------
 * Icons
 * ------------------------------------------------------------------------ */

export function Icon({ name, size = 16 }) {
  const shape = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: 'false',
  }
  if (name === 'plus') return <svg {...shape}><path d="M12 5v14M5 12h14" /></svg>
  if (name === 'chevronLeft') return <svg {...shape}><path d="M15 5l-7 7 7 7" /></svg>
  if (name === 'chevronRight') return <svg {...shape}><path d="M9 5l7 7-7 7" /></svg>
  if (name === 'chevronUp') return <svg {...shape}><path d="M5 15l7-7 7 7" /></svg>
  if (name === 'chevronDown') return <svg {...shape}><path d="M5 9l7 7 7-7" /></svg>
  if (name === 'x') return <svg {...shape}><path d="M6 6l12 12M18 6L6 18" /></svg>
  if (name === 'check') return <svg {...shape}><path d="M4.5 12.5l5 5 10-11" /></svg>
  if (name === 'edit') return <svg {...shape}><path d="M4 20h4L18.5 9.5a2.12 2.12 0 0 0-3-3L5 17v3Z" /><path d="M13.5 6.5l4 4" /></svg>
  if (name === 'trash') return <svg {...shape}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" /></svg>
  if (name === 'moon') return <svg {...shape}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
  if (name === 'quote') return <svg {...shape}><path d="M9 7H5v5h4c0 3-1.7 4.6-4 5M19 7h-4v5h4c0 3-1.7 4.6-4 5" /></svg>
  if (name === 'egg') return <svg {...shape}><path d="M12 3.4C9 3.4 5 8.2 5 13.1 5 17.5 8 20.7 12 20.7s7-3.2 7-7.6c0-4.9-4-9.7-7-9.7Z" /><path d="M8.6 9.7l2.1-1.1 1.8 1.4 2-1.4 1.7 1.1" /><path d="M19.6 .8l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" fill="currentColor" stroke="none" /></svg>
  if (name === 'share') return <svg {...shape}><path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" /></svg>
  if (name === 'download') return <svg {...shape}><path d="M12 4v11M8 11l4 4 4-4M5 20h14" /></svg>
  if (name === 'copy') return <svg {...shape}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" /></svg>
  if (name === 'settings') return <svg {...shape}><circle cx="12" cy="12" r="3.2" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.08a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.08a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1Z" /></svg>
  if (name === 'globe') return <svg {...shape}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" /></svg>
  if (name === 'sun') return <svg {...shape}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
  if (name === 'upload') return <svg {...shape}><path d="M12 16V5M8 9l4-4 4 4M5 20h14" /></svg>
  if (name === 'message') return <svg {...shape}><path d="M5 5h14v11H9l-4 3V5Z" /></svg>
  if (name === 'info') return <svg {...shape}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.5h.01" /></svg>
  if (name === 'heart') return <svg {...shape}><path d="M12 20S4 14.8 4 9.5A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20 9.5C20 14.8 12 20 12 20Z" /></svg>
  return null
}

/** Decorative glyph for the `sidebar.panellist` registration. The sidebar owns the row button and its name. */
export function SleepCycleIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" style={{ display: 'block' }}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="currentColor" />
      <circle cx="17.9" cy="18.1" r="1.05" fill="currentColor" opacity=".5" />
      <circle cx="19.9" cy="15.8" r="1.25" fill="currentColor" opacity=".8" />
      <circle cx="21.1" cy="13.1" r=".9" fill="currentColor" opacity=".5" />
    </svg>
  )
}

/* --------------------------------------------------------------------------
 * Shared pieces
 * ------------------------------------------------------------------------ */

function Metric({ t, label, value, unit, note }) {
  const [noteOpen, setNoteOpen] = useState(false)
  const noteId = useId()
  const metricRef = useRef(null)

  useEffect(() => {
    if (!noteOpen) return undefined
    function closeOnOutside(event) {
      if (metricRef.current && !metricRef.current.contains(event.target)) setNoteOpen(false)
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setNoteOpen(false)
        if (
          metricRef.current
          && metricRef.current.contains(document.activeElement)
          && typeof document.activeElement.blur === 'function'
        ) {
          document.activeElement.blur()
        }
      }
    }
    document.addEventListener('pointerdown', closeOnOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [noteOpen])

  return (
    <div ref={metricRef} className={`sc-metric${noteOpen ? ' sc-metricNoteOpen' : ''}`}>
      <div className="sc-metricLabel">{label}</div>
      <div
        className="sc-metricValueRow"
        tabIndex={note ? 0 : undefined}
        aria-label={note ? `${label} ${value}${unit ? ` ${unit}` : ''}` : undefined}
        aria-describedby={note ? noteId : undefined}
        onKeyDown={note
          ? (event) => {
            if (event.key === 'Escape') {
              setNoteOpen(false)
              event.currentTarget.blur()
            }
          }
          : undefined}
      >
        <span className="sc-metricValue">{value}</span>
        {unit ? <span className="sc-metricUnit">{unit}</span> : null}
        {note ? (
          <button
            type="button"
            className="sc-metricAiBtn"
            aria-label={t('overview.noteToggle', { label })}
            aria-expanded={noteOpen}
            aria-controls={noteId}
            onClick={() => setNoteOpen(open => !open)}
          >
            <span className="sc-metricAiSparkle" aria-hidden="true">✦</span>
            <span aria-hidden="true">AI</span>
          </button>
        ) : null}
      </div>
      {note ? <div id={noteId} className="sc-metricNote" role="tooltip">{note}</div> : null}
    </div>
  )
}

export function Dialog({ t, title, onClose, className = '', closeOnBackdrop = true, children }) {
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return undefined
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal()
      else dialog.setAttribute('open', '')
    }
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  function handleBackdropClick(event) {
    if (!closeOnBackdrop) return
    const dialog = ref.current
    // Only the dialog element itself is the backdrop. Keyboard and
    // programmatic clicks on controls inside can carry (0, 0) coordinates;
    // treating those as a backdrop click would close dialogs immediately.
    if (!dialog || event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    const outside = event.clientX < rect.left || event.clientX > rect.right
      || event.clientY < rect.top || event.clientY > rect.bottom
    if (outside) onClose()
  }

  return (
    <dialog
      ref={ref}
      className={`sc-dialog ${className}`.trim()}
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={handleBackdropClick}
    >
      <div className="sc-dialogInner">
        <div className="sc-dialogHead">
          <h2 id={titleId} className="sc-dialogTitle">{title}</h2>
          <button type="button" className="sc-iconBtn" aria-label={t('action.close')} onClick={onClose}>
            <Icon name="x" size={18} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

/* --------------------------------------------------------------------------
 * Week overview
 * ------------------------------------------------------------------------ */

/**
 * One quiet footnote in the weekly overview: today's single wisdom point.
 * The whole line opens the full, two-column collection in a dialog.
 */
function WisdomTeaser({ t, today, startedOn, onOpen }) {
  const day = wisdomDayState(startedOn, today) || wisdomDayState(today, today)
  if (!day) return null
  const point = day.todayPoint
  return (
    <button type="button" className="sc-wisdomTeaser" onClick={onOpen}>
      <span className="sc-wisdomTeaserCopy">{point.text}</span>
      <span className="sc-wisdomTeaserMore">
        {t('wisdom.viewAll')}
        <Icon name="chevronRight" size={14} />
      </span>
    </button>
  )
}

function WisdomDialog({ t, today, startedOn, onClose }) {
  const day = wisdomDayState(startedOn, today) || wisdomDayState(today, today)
  const todayIndex = day ? day.todayIndex : -1
  return (
    <Dialog t={t} title={t('wisdom.title')} onClose={onClose} className="sc-wisdomDialog">
      <div className="sc-dialogBody sc-wisdomDialogBody">
        <p className="sc-wisdomDialogIntro">{t('wisdom.dialogIntro')}</p>
        <div className="sc-wisdomGroups">
          {SLEEP_WISDOM_GROUPS.map(group => (
            <div key={group.id} className="sc-wisdomGroup">
              <h3 className="sc-wisdomGroupTitle">{t(group.key)}</h3>
              <ol className="sc-wisdomList">
                {SLEEP_WISDOM.map((point, index) => {
                  if (point.group !== group.id) return null
                  return (
                    <li key={point.id} className="sc-wisdomItem">
                      <span className="sc-wisdomNum" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <div className="sc-wisdomBody">
                        <div className="sc-wisdomItemHead">
                          <span className="sc-wisdomItemTitle">{point.label}</span>
                          {index === todayIndex ? <span className="sc-wisdomToday">{t('wisdom.today')}</span> : null}
                        </div>
                        <p className="sc-wisdomText">{point.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </Dialog>
  )
}

function WeekOverview({ t, week, currentWeek, onPrev, onNext, onThisWeek, onMissingSleep, today, wisdomStartedOn, onOpenWisdom }) {
  const stats = week.stats
  const isCurrent = week.weekStart === currentWeek
  const hasCycles = stats.cycleDays > 0
  const totalText = hasCycles ? stats.totalCycles.toFixed(1) : t('overview.none')
  const averageText = stats.averageCycles === null ? t('overview.none') : stats.averageCycles.toFixed(1)
  const progressValue = stats.totalCycles.toFixed(1)
  const progressMax = weeklyProgressMax(stats.totalCycles)
  const progressPercent = progressMax > 0 ? Math.min(100, (stats.totalCycles / progressMax) * 100) : 0

  return (
    <section className="sc-card sc-overview">
      <div className="sc-overviewTop">
        <div className="sc-weekSwitch">
          <button type="button" className="sc-iconBtn" aria-label={t('week.previous')} onClick={onPrev}>
            <Icon name="chevronLeft" size={18} />
          </button>
          <div className="sc-weekInfo">
            <div className="sc-weekKickerRow">
              <span className="sc-weekKicker">{t('week.label', { n: week.weekNumber })}</span>
              {isCurrent ? <span className="sc-badge sc-badgeBrand">{t('week.thisWeek')}</span> : null}
            </div>
            <div className="sc-weekRange">{rangeText(week.weekStart, week.weekEnd, t)}</div>
          </div>
          <button
            type="button"
            className="sc-iconBtn"
            aria-label={t('week.next')}
            disabled={week.weekStart >= currentWeek}
            onClick={onNext}
          >
            <Icon name="chevronRight" size={18} />
          </button>
        </div>
        {!isCurrent ? (
          <button type="button" className="sc-link" onClick={onThisWeek}>{t('action.backThisWeek')}</button>
        ) : null}
      </div>

      <div className="sc-metrics">
        <Metric t={t} label={t('overview.days')} value={String(stats.recordDays)} unit={t('unit.days')} note={t('overview.daysNote', { n: stats.cycleDays })} />
        <Metric t={t} label={t('overview.total')} value={totalText} unit={t('unit.cycles')} note={hasCycles ? t('overview.totalNote', { n: stats.cycleDays }) : undefined} />
        <Metric t={t} label={t('overview.avg')} value={averageText} unit={t('unit.cycles')} note={stats.averageCycles === null ? undefined : t('overview.avgNote', { n: stats.cycleDays })} />
      </div>

      <div
        className="sc-progress"
        role="progressbar"
        aria-label={t('overview.progressAria', { value: progressValue, target: WEEKLY_TARGET_CYCLES })}
        aria-valuemin={0}
        aria-valuemax={progressMax}
        aria-valuenow={Number(progressValue)}
      >
        <div className="sc-progressFill" style={{ width: `${progressPercent}%` }} />
      </div>
      <div className="sc-progressScale" aria-hidden="true">
        {WEEKLY_PROGRESS_MARKS.map(mark => (
          <span
            key={mark}
            className="sc-progressMark"
            style={{ left: `${(mark / progressMax) * 100}%` }}
          >
            <span className="sc-progressMarkTick" />
            <span className="sc-progressMarkLabel">{mark}</span>
          </span>
        ))}
      </div>

      <div className="sc-overviewFoot">
        {stats.recordDays === 0 ? <p className="sc-notice">{t('overview.empty')}</p> : null}
        {stats.recordDays > 0 && stats.cycleDays === 0 ? (
          <div className="sc-inlineNotice">
            <p className="sc-notice">{t('overview.noCycles', { n: stats.recordDays })}</p>
            {onMissingSleep ? (
              <button type="button" className="sc-link" onClick={onMissingSleep}>{t('action.addMissingSleep')}</button>
            ) : null}
          </div>
        ) : null}
        <WisdomTeaser t={t} today={today} startedOn={wisdomStartedOn} onOpen={onOpenWisdom} />
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
 * Quote card and points
 * ------------------------------------------------------------------------ */

function TodayStrip({ t, today, onOpenNote }) {
  const day = Number(today.slice(8, 10))
  const tuneIn = dailyTuningLine(today)
  return (
    <section className="sc-today" aria-label={t('today.aria')}>
      <div className="sc-todayDate">
        <div className="sc-todayEyebrow">{t('today.eyebrow')}</div>
        <div className="sc-todayDateRow">
          <span className="sc-todayDay" aria-hidden="true">{day}</span>
          <div className="sc-todayDateMeta">
            <time
              className="sc-todayMonth"
              dateTime={today}
              aria-label={`${fullDate(today, t)} ${weekdayText(today, t)}`}
            >
              {monthYearText(today, t)}
            </time>
            <span className="sc-todayWeekday">{weekdayText(today, t)}</span>
          </div>
        </div>
      </div>
      <div className="sc-todayTune">
        <div className="sc-todayTuneLabel">{t('today.tuneLabel')}</div>
        <blockquote className="sc-todayTuneText" lang="zh-CN">{tuneIn}</blockquote>
      </div>
      <button
        type="button"
        className="sc-todayEggBtn"
        onClick={onOpenNote}
        aria-label={t('quote.openAria')}
        aria-haspopup="dialog"
      >
        <Icon name="egg" size={24} />
      </button>
    </section>
  )
}

function QuoteEmptyDialog({ t, onClose }) {
  return (
    <Dialog t={t} title={t('quote.cardTitle')} onClose={onClose} className="sc-dialogWide">
      <div className="sc-dialogBody">
        <div className="sc-quoteEmptyDialog">
          <span className="sc-quoteEmptyIcon" aria-hidden="true"><Icon name="egg" size={26} /></span>
          <p className="sc-help">{t('quote.empty')}</p>
        </div>
        <div className="sc-dialogActions sc-dialogActionsInBody">
          <button type="button" className="sc-btn" onClick={onClose}>{t('action.close')}</button>
        </div>
      </div>
    </Dialog>
  )
}

function PointsCard({ t, points }) {
  return (
    <section className="sc-card sc-pointsCard">
      <div className="sc-pointsTop">
        <div>
          <h2 className="sc-sectionTitle">{t('points.title')}</h2>
          <p className="sc-help">{t('points.subtitle')}</p>
        </div>
        <div className="sc-pointsTotal">{points.total}</div>
      </div>
      <ul className="sc-pointsList">
        <li><span>{t('points.record', { n: points.recordCount })}</span><span>{points.recordPoints}</span></li>
        <li><span>{t('points.week', { n: points.weekReviewCount })}</span><span>{points.weekReviewPoints}</span></li>
        <li><span>{t('points.stage', { n: points.stageReviewCount })}</span><span>{points.stageReviewPoints}</span></li>
      </ul>
      <p className="sc-footnote">{t('points.rule')}</p>
    </section>
  )
}

/* --------------------------------------------------------------------------
 * Daily records
 * ------------------------------------------------------------------------ */

function RecordCard({ t, record, onEdit, onDelete }) {
  const cycles = cycleOf(record)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const detailsId = useId()
  const windowInfo = nightWindow(record.bedtime, record.waketime)
  const windowStart = windowInfo?.crossesMidnight ? addDays(record.date, -1) : record.date
  const hasDetails = Boolean(record.sleepLog || record.dreamLog || record.note || record.successLog || record.gratitudeLog || record.factors.length)
  return (
    <li className="sc-record">
      <div className="sc-recordTop">
        <div className="sc-dateBlock">
          <div className="sc-dateMain">{shortDate(record.date, t)}</div>
          <div className="sc-dateSub">{weekdayText(record.date, t)}</div>
        </div>

        <div className="sc-recordGrid">
          <div className="sc-mini">
            <div className="sc-miniLabel">{t('records.timeLabel')}</div>
            <div className="sc-miniValue">
              {windowStart ? `${shortDate(windowStart, t)} ${record.bedtime} → ${shortDate(record.date, t)} ${record.waketime}` : `${record.bedtime} → ${record.waketime}`}
            </div>
          </div>
          <div className="sc-mini">
            <div className="sc-miniLabel">{t('records.sleepLabel')}</div>
            {cycles === null ? (
              <div className="sc-miniValue">{t('records.sleepMissing')}</div>
            ) : (
              <>
                <div className="sc-sleepCycles">
                  <span className="sc-sleepCyclesValue">{cycles.toFixed(1)}</span>
                  <span className="sc-sleepCyclesUnit">{t('unit.cycles')}</span>
                </div>
                {record.sleepMinutes !== null ? (
                  <div className="sc-sleepHours">{t('records.sleepHours', { n: sleepHoursText(record.sleepMinutes) })}</div>
                ) : null}
              </>
            )}
          </div>
          <div className="sc-mini">
            <div className="sc-miniLabel">{t('records.stateLabel')}</div>
            <div className="sc-miniValue">{stateText(record.state, t)}</div>
          </div>
        </div>

        <div className="sc-recordActions">
          <button
            type="button"
            className="sc-iconBtn"
            aria-label={t('records.editAria', { date: shortDate(record.date, t) })}
            title={t('action.edit')}
            onClick={() => onEdit(record)}
          >
            <Icon name="edit" />
          </button>
          <button
            type="button"
            className="sc-iconBtn sc-iconBtnDanger"
            aria-label={t('records.deleteAria', { date: shortDate(record.date, t) })}
            title={t('action.delete')}
            onClick={() => onDelete(record.date)}
          >
            <Icon name="trash" />
          </button>
        </div>
      </div>

      {hasDetails ? (
        <div className="sc-recordDetails">
          <button
            type="button"
            className="sc-recordDetailsToggle"
            aria-expanded={detailsOpen}
            aria-controls={detailsId}
            onClick={() => setDetailsOpen(open => !open)}
          >
            {t(detailsOpen ? 'records.detailsHide' : 'records.detailsShow')}
            <Icon name={detailsOpen ? 'chevronUp' : 'chevronDown'} size={14} />
          </button>
          <div id={detailsId} className="sc-recordDetailsBody" hidden={!detailsOpen}>
            <div className="sc-recordMeta">
              <span className="sc-miniLabel">{t('records.factorsLabel')}</span>
              <div className="sc-chips">
                {record.factors.length === 0
                  ? <span className="sc-muted">{t('records.noFactors')}</span>
                  : record.factors.map(key => <span className="sc-chip" key={key}>{factorText(key, t)}</span>)}
              </div>
            </div>

            {record.sleepLog ? (
              <p className="sc-recordNote">
                <span className="sc-recordNoteLabel">{t('records.sleepLogLabel')}</span>
                {record.sleepLog}
              </p>
            ) : null}

            {record.dreamLog ? (
              <p className="sc-recordNote">
                <span className="sc-recordNoteLabel">{t('records.dreamLogLabel')}</span>
                {record.dreamLog}
              </p>
            ) : null}

            {record.note ? (
              <p className="sc-recordNote">
                <span className="sc-recordNoteLabel">{t('records.noteLabel')}</span>
                {record.note}
              </p>
            ) : null}

            {record.successLog ? (
              <p className="sc-recordNote">
                <span className="sc-recordNoteLabel">{t('records.successLogLabel')}</span>
                {record.successLog}
              </p>
            ) : null}

            {record.gratitudeLog ? (
              <p className="sc-recordNote">
                <span className="sc-recordNoteLabel">{t('records.gratitudeLogLabel')}</span>
                {record.gratitudeLog}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </li>
  )
}

function RecordsSection({ t, records, onAdd, onEdit, onDelete }) {
  const ordered = records.slice().sort((a, b) => b.date.localeCompare(a.date))
  return (
    <section className="sc-section sc-recordsSection">
      <div className="sc-sectionHead">
        <div className="sc-sectionHeading">
          <h2 className="sc-sectionTitle">{t('records.title')}</h2>
          {records.length > 0 ? <span className="sc-muted">{t('records.weekCount', { n: records.length })}</span> : null}
        </div>
        {onAdd ? (
          <button type="button" className="sc-btn" onClick={onAdd}>
            <Icon name="plus" /> {t('action.addRecord')}
          </button>
        ) : null}
      </div>
      {records.length === 0 ? (
        <div className="sc-empty">
          <div className="sc-emptyIcon"><Icon name="moon" size={28} /></div>
          <h3 className="sc-emptyTitle">{t('records.empty.title')}</h3>
          {onAdd ? (
            <button type="button" className="sc-btn sc-btnPrimary" onClick={onAdd}>
              <Icon name="plus" /> {t('action.addFirst')}
            </button>
          ) : null}
        </div>
      ) : (
        <ul className="sc-records">
          {ordered.map(record => (
            <RecordCard key={record.date} t={t} record={record} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  )
}

/* --------------------------------------------------------------------------
 * Factor comparison
 * ------------------------------------------------------------------------ */

function FactorItem({ t, item }) {
  return (
    <div className="sc-factorItem">
      <div className="sc-factorName">{factorText(item.key, t)}</div>
      <div className="sc-factorLine">{t('factor.with', { n: item.withN, avg: item.withAvg.toFixed(1) })}</div>
      <div className="sc-factorLine">{t('factor.without', { n: item.withoutN, avg: item.withoutAvg.toFixed(1) })}</div>
      <div className="sc-factorDelta">{t('factor.diff', { diff: signed(item.diff) })}</div>
    </div>
  )
}

function FactorComparison({ t, analysis }) {
  const thresholds = analysis.thresholds
  const groups = [
    ['favorable', analysis.favorable],
    ['unfavorable', analysis.unfavorable],
    ['unclear', analysis.unclear],
  ]
  return (
    <div className="sc-factor">
      <h3 className="sc-subTitle">{t('factor.title')}</h3>

      {!analysis.hasEnoughNights ? (
        <p className="sc-notice">{t('factor.insufficientTotal', { total: thresholds.total })}</p>
      ) : analysis.items.length === 0 ? (
        <p className="sc-notice">{t('factor.noFactors')}</p>
      ) : (
        <>
          <p className="sc-muted sc-factorCount">{t('factor.nightsCount', { n: analysis.totalNights })}</p>
          <div className="sc-factorGrid">
            {groups.map(([status, list]) => (
              <div className="sc-factorCol" data-status={status} key={status}>
                <div className="sc-factorColHead">
                  <span className="sc-factorDot" aria-hidden="true" />
                  <span>{t(`factor.group.${status}`)}</span>
                  <span className="sc-factorCountBubble">{list.length}</span>
                </div>
                {list.length === 0
                  ? <p className="sc-factorNone">{t('factor.group.none')}</p>
                  : list.map(item => <FactorItem key={item.key} t={t} item={item} />)}
              </div>
            ))}
          </div>

          {analysis.insufficient.length > 0 ? (
            <div className="sc-factorInsufficient">
              <div className="sc-factorSmallTitle">{t('factor.insufficient')}</div>
              <div className="sc-chips">
                {analysis.insufficient.map(item => (
                  <span className="sc-chip" key={item.key}>
                    {factorText(item.key, t)} · {t('factor.insufficientItem', { withN: item.withN, withoutN: item.withoutN })}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </>
      )}

      <p className="sc-caveat">{t('factor.correlation')}</p>
    </div>
  )
}

/* --------------------------------------------------------------------------
 * Review box, weekly summary, stage summary
 * ------------------------------------------------------------------------ */

function ReviewBox({ t, kind, review, canReview, onSave }) {
  const [editing, setEditing] = useState(!review)
  const [note, setNote] = useState(review?.note ?? '')

  useEffect(() => {
    setEditing(!review)
    setNote(review?.note ?? '')
  }, [review])

  const points = kind === 'week' ? POINTS.weekReview : POINTS.stageReview
  const title = t(kind === 'week' ? 'review.week.title' : 'review.stage.title')
  const placeholder = t(kind === 'week' ? 'review.placeholder' : 'review.stagePlaceholder')

  return (
    <div className="sc-review">
      <div className="sc-reviewHead">
        <h3 className="sc-subTitle">{title}</h3>
        {review ? <span className="sc-badge sc-badgeOK"><Icon name="check" size={12} />{t('review.done')}</span> : null}
      </div>

      {review && !editing ? (
        <>
          {review.note ? <p className="sc-reviewNote">{review.note}</p> : null}
          <div className="sc-reviewFoot">
            <span className="sc-muted">
              {review.doneAt ? t('review.doneAt', { date: shortDate(todayISO(new Date(review.doneAt)), t) }) : ''}
            </span>
            <button
              type="button"
              className="sc-btn"
              onClick={() => { setNote(review.note ?? ''); setEditing(true) }}
            >
              {t('action.editReview')}
            </button>
          </div>
        </>
      ) : !canReview ? (
        <p className="sc-help">{t('review.needRecord')}</p>
      ) : (
        <>
          <label className="sc-field">
            <textarea
              className="sc-textarea"
              aria-label={t('review.noteLabel')}
              rows={3}
              value={note}
              placeholder={placeholder}
              maxLength={1000}
              onChange={(event) => setNote(event.target.value)}
            />
          </label>
          <div className="sc-reviewFoot">
            <div className="sc-reviewButtons">
              {review ? (
                <button
                  type="button"
                  className="sc-btn"
                  onClick={() => { setNote(review.note ?? ''); setEditing(false) }}
                >
                  {t('action.cancel')}
                </button>
              ) : null}
              <button
                type="button"
                className="sc-btn sc-btnPrimary"
                onClick={() => { onSave(note); setEditing(false) }}
              >
                {review ? t('action.saveReview') : t('action.completeReview')}
                <span className="sc-pointsHint">+{points}</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

const AI_ERROR_CODES = new Set([
  'unauthorized', 'not_enough_records', 'invalid_period', 'model_unavailable',
  'model_timeout', 'model_failed', 'unreadable_response', 'network', 'unknown',
  'missing_key', 'invalid_config', 'rate_limited', 'insufficient_balance',
  'model_not_found', 'request_failed',
])

function aiErrorText(t, code) {
  const normalized = code === 'forbidden' ? 'unauthorized' : (typeof code === 'string' ? code : 'unknown')
  return t(`ai.error.${AI_ERROR_CODES.has(normalized) ? normalized : 'unknown'}`)
}

function AiObservationCard({ t, kind, ai, entry, busy, error, stale, onEnable, onDisable, onRegenerate }) {
  const title = t(kind === 'week' ? 'ai.weekTitle' : 'ai.stageTitle')
  const fields = ['seen', 'observation', 'suggestion', 'closing']
  const waiting = busy || (ai.enabled && !entry && !error)
  const generatedDate = entry?.generatedAt ? shortDate(todayISO(new Date(entry.generatedAt)), t) : ''
  return (
    <section className="sc-aiCard" aria-live="polite">
      <div className="sc-aiHead">
        <div>
          <div className="sc-eyebrow">{t('ai.eyebrow')}</div>
          <h3 className="sc-subTitle">{title}</h3>
        </div>
        {ai.enabled ? (
          <button type="button" className="sc-btn sc-btnSmall" onClick={onDisable}>{t('ai.turnOff')}</button>
        ) : null}
      </div>

      {entry ? (
        <>
          <div className="sc-aiFields">
            {fields.map(field => (
              <div className="sc-aiField" key={field}>
                <div className="sc-aiFieldLabel">{t(`ai.field.${field}`)}</div>
                <p className="sc-aiFieldText">{entry[field]}</p>
              </div>
            ))}
          </div>
          {stale ? (
            <p className="sc-aiStale">
              <span>{t('ai.stale')}</span>
              {!busy ? <button type="button" className="sc-btn sc-btnSmall" onClick={onRegenerate}>{t('ai.regenerate')}</button> : null}
            </p>
          ) : null}
          <p className="sc-aiFoot">
            {t('ai.generatedAt', { date: generatedDate })}
            {' · '}
            {t('ai.footerNote', { model: entry.model || 'DeepSeek' })}
          </p>
        </>
      ) : null}

      {waiting ? (
        <p className="sc-aiWaiting" role="status">
          {t('ai.loading')}
        </p>
      ) : null}

      {ai.enabled && error && !busy ? (
        <p className="sc-aiError" role="alert">
          {t('ai.errorPrefix')} {aiErrorText(t, error)}
          <button type="button" className="sc-btn sc-btnSmall" onClick={onRegenerate}>{t('ai.retry')}</button>
        </p>
      ) : null}

      {!ai.enabled ? (
        <div className="sc-aiEnable">
          {entry ? <p className="sc-help">{t('ai.disabled')}</p> : null}
          <button type="button" className="sc-btn sc-btnPrimary" onClick={onEnable}>{t('ai.enable')}</button>
        </div>
      ) : null}
    </section>
  )
}

function AiConsentDialog({ t, onAgree, onClose }) {
  return (
    <Dialog t={t} title={t('ai.consentTitle')} onClose={onClose}>
      <div className="sc-dialogBody">
        <p className="sc-confirmText">{t('ai.consentBody')}</p>
        <ul className="sc-consentList">
          <li><strong>{t('ai.consentDataTitle')}</strong> {t('ai.consentData')}</li>
          <li>{t('ai.consentAuto')}</li>
          <li>{t('ai.consentOff')}</li>
          <li>{t('ai.consentMedical')}</li>
        </ul>
        <div className="sc-dialogActions sc-dialogActionsInBody">
          <button type="button" className="sc-btn" onClick={onClose}>{t('action.cancel')}</button>
          <button type="button" className="sc-btn sc-btnPrimary" onClick={onAgree}>{t('ai.consentAgree')}</button>
        </div>
      </div>
    </Dialog>
  )
}

function WeeklyReport({ t, week, analysis, review, isCurrent, onSaveReview, aiProps }) {
  const stats = week.stats
  const paragraphs = []
  if (stats.recordDays === 0) {
    paragraphs.push(t('weekReport.empty'))
  } else if (stats.cycleDays === 0) {
    paragraphs.push(t('weekReport.noCycles', { days: stats.recordDays }))
  } else {
    paragraphs.push(t(isCurrent ? 'weekReport.summaryInProgress' : 'weekReport.summary', {
      days: stats.recordDays,
      cycleDays: stats.cycleDays,
      total: stats.totalCycles.toFixed(1),
      average: stats.averageCycles.toFixed(1),
      percent: Math.round(stats.progressPercent),
    }))
    if (!isCurrent) {
      paragraphs.push(stats.met
        ? t('weekReport.met', { extra: stats.surplus.toFixed(1) })
        : t('weekReport.gap', { gap: stats.gap.toFixed(1) }))
    }
  }

  return (
    <section className="sc-card sc-report">
      <div className="sc-sectionHead">
        <div className="sc-sectionHeading">
          <h2 className="sc-sectionTitle">{t('report.week.title')}</h2>
          {week.records.length > 0 ? (
            <span className="sc-muted">{t('report.weekCount', { n: week.records.length })}</span>
          ) : null}
        </div>
      </div>
      {paragraphs.map((text, index) => <p className="sc-reportText" key={index}>{text}</p>)}
      <FactorComparison t={t} analysis={analysis} />
      {aiProps ? <AiObservationCard t={t} kind="week" {...aiProps} /> : null}
      <ReviewBox key={week.weekStart} t={t} kind="week" review={review} canReview={stats.recordDays > 0} onSave={onSaveReview} />
    </section>
  )
}

function StageSection({ t, stage, analysis, review, currentWeek, weeklyReviews, onSaveReview, aiProps }) {
  const stats = stage.stats
  const isCurrent = stage.weeks.some(week => week.weekStart === currentWeek)

  if (!stageReportReady(stage)) {
    return (
      <section className="sc-card sc-report sc-stage">
        <div className="sc-sectionHead">
          <div className="sc-sectionHeading">
            <h2 className="sc-sectionTitle">{t('report.stage.title')}</h2>
          </div>
          <span className="sc-badge">{isCurrent ? t('stage.inProgress') : t('stage.ended')}</span>
        </div>
        <p className="sc-help">{rangeText(stage.start, stage.end, t)}</p>
        <div className="sc-empty sc-stageEmpty">
          <div className="sc-emptyIcon"><Icon name="moon" size={28} /></div>
          <h3 className="sc-emptyTitle">{t('stage.earlyTitle')}</h3>
        </div>
      </section>
    )
  }

  const paragraphs = []
  if (stats.recordDays === 0) {
    paragraphs.push(t('stage.summaryEmpty'))
  } else if (stats.cycleDays === 0) {
    paragraphs.push(t('stage.noCycles', { days: stats.recordDays }))
  } else {
    paragraphs.push(t(isCurrent ? 'stage.summaryInProgress' : 'stage.summary', {
      days: stats.recordDays,
      cycleDays: stats.cycleDays,
      total: stats.totalCycles.toFixed(1),
      average: stats.averageCycles.toFixed(1),
      percent: Math.round(stats.progressPercent),
    }))
    if (!isCurrent) {
      paragraphs.push(stats.met
        ? t('stage.met', { extra: stats.surplus.toFixed(1) })
        : t('stage.gap', { gap: stats.gap.toFixed(1) }))
    }
  }
  const weeklyNotes = stage.weeks
    .map((week, index) => ({ week, index, review: weeklyReviews?.[weekReviewKey(week.weekStart)] ?? null }))
    .filter(item => item.review && item.review.note)

  return (
    <section className="sc-card sc-report sc-stage">
      <div className="sc-sectionHead">
        <div className="sc-sectionHeading">
          <h2 className="sc-sectionTitle">{t('report.stage.title')}</h2>
          {stage.records.length > 0 ? (
            <span className="sc-muted">{t('report.stageCount', { n: stage.records.length })}</span>
          ) : null}
        </div>
        <span className="sc-badge">{isCurrent ? t('stage.inProgress') : t('stage.ended')}</span>
      </div>
      <p className="sc-help">{rangeText(stage.start, stage.end, t)}</p>

      <div className="sc-metrics">
        <Metric
          t={t}
          label={t('stage.total')}
          value={stats.cycleDays > 0 ? stats.totalCycles.toFixed(1) : t('overview.none')}
          unit={t('unit.cycles')}
          note={stats.cycleDays > 0 ? t('overview.totalNote', { n: stats.cycleDays }) : undefined}
        />
        <Metric
          t={t}
          label={t('stage.avg')}
          value={stats.averageCycles === null ? t('overview.none') : stats.averageCycles.toFixed(1)}
          unit={t('unit.cycles')}
          note={stats.averageCycles === null ? undefined : t('overview.avgNote', { n: stats.cycleDays })}
        />
        <Metric t={t} label={t('stage.days')} value={String(stats.recordDays)} unit={t('unit.days')} note={t('overview.daysNote', { n: stats.cycleDays })} />
        <Metric
          t={t}
          label={t('stage.goal')}
          value={isCurrent ? t('stage.goalInProgress') : stats.cycleDays > 0 ? `${Math.round(stats.progressPercent)}%` : t('overview.none')}
          note={isCurrent ? t('stage.goalNoteInProgress') : t('stage.goalNote')}
        />
      </div>

      {paragraphs.map((text, index) => <p className="sc-reportText" key={index}>{text}</p>)}
      <div className="sc-stageWeeks">
        <h3 className="sc-subTitle">{t('stage.weekBreakdown')}</h3>
        <ul className="sc-stageWeekList">
          {stage.weeks.map((week, index) => {
            const weekReviewed = Boolean(weeklyReviews?.[weekReviewKey(week.weekStart)])
            return (
              <li className="sc-stageWeek" key={week.weekStart}>
                <div className="sc-stageWeekHead">
                  <span className="sc-stageWeekName">{t('stage.weekIndex', { n: index + 1 })}</span>
                  {weekReviewed ? <span className="sc-badge sc-badgeOK"><Icon name="check" size={12} />{t('review.done')}</span> : null}
                </div>
                <div className="sc-stageWeekRange">{rangeText(week.weekStart, week.weekEnd, t)}</div>
                <div className="sc-stageWeekNumbers">
                  {week.cycleDays > 0
                    ? t('stage.weekTotals', { total: week.totalCycles.toFixed(1), days: week.recordDays })
                    : week.recordDays > 0
                      ? t('stage.weekNoCycles', { days: week.recordDays })
                      : t('stage.weekEmpty')}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
      {weeklyNotes.length > 0 ? (
        <div className="sc-weeklyNotes">
          <h3 className="sc-subTitle">{t('stage.weeklyNotesTitle')}</h3>
          {weeklyNotes.map(({ week, index, review: weeklyReview }) => (
            <div className="sc-weeklyNote" key={week.weekStart}>
              <div className="sc-miniLabel">{t('stage.weekNoteLabel', { n: index + 1 })}</div>
              <p>{weeklyReview.note}</p>
            </div>
          ))}
        </div>
      ) : null}
      <FactorComparison t={t} analysis={analysis} />
      {aiProps ? <AiObservationCard t={t} kind="stage" {...aiProps} /> : null}
      <ReviewBox key={stage.start} t={t} kind="stage" review={review} canReview={stats.recordDays > 0} onSave={onSaveReview} />
    </section>
  )
}

/* --------------------------------------------------------------------------
 * Import placeholder, footer
 * ------------------------------------------------------------------------ */

function ImportSection({ t }) {
  return (
    <section className="sc-card sc-import">
      <div className="sc-sectionHead">
        <h2 className="sc-sectionTitle">{t('import.title')}</h2>
      </div>
      <div className="sc-importGrid">
        <div className="sc-importRow">
          <div>
            <div className="sc-importName">{t('import.manual')}</div>
            <p className="sc-help">{t('import.manualDesc')}</p>
          </div>
          <span className="sc-badge sc-badgeOK"><Icon name="check" size={12} />{t('import.current')}</span>
        </div>
        <div className="sc-importRow sc-importReserved">
          <div>
            <div className="sc-importName">
              {t('import.apple')} <span className="sc-badge">{t('import.reserved')}</span>
            </div>
            <p className="sc-help">{t('import.appleDesc')}</p>
          </div>
          <button type="button" className="sc-btn" disabled>{t('import.disabledButton')}</button>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
 * Dialogs: record form, delete confirmation, quote reward
 * ------------------------------------------------------------------------ */

function RecordDialog({ t, mode, initial, existingRecords, today, onSave, onClose }) {
  const editing = mode === 'edit'
  const baseDraft = buildRecordDraft(initial, today)
  const [savedDraft] = useState(() => {
    const loaded = loadRecordDraft(mode, initial.date)
    return recordDraftIsDirty(loaded, baseDraft) ? loaded : null
  })
  const [draftRestored, setDraftRestored] = useState(Boolean(savedDraft))
  const startingDraft = savedDraft ?? baseDraft
  const [date, setDate] = useState(startingDraft.date)
  const [bedtime, setBedtime] = useState(startingDraft.bedtime)
  const [wakeTime, setWakeTime] = useState(startingDraft.wakeTime)
  const [sleepText, setSleepText] = useState(startingDraft.sleepText)
  const [sleepTouched, setSleepTouched] = useState(startingDraft.sleepTouched)
  const [stateId, setStateId] = useState(startingDraft.stateId)
  const [factors, setFactors] = useState(startingDraft.factors)
  const [sleepLog, setSleepLog] = useState(startingDraft.sleepLog)
  const [dreamLog, setDreamLog] = useState(startingDraft.dreamLog)
  const [successLog, setSuccessLog] = useState(startingDraft.successLog)
  const [gratitudeLog, setGratitudeLog] = useState(startingDraft.gratitudeLog)
  const [note, setNote] = useState(startingDraft.note)
  const [customText, setCustomText] = useState(startingDraft.customText)
  const [quickText, setQuickText] = useState(startingDraft.quickText)
  const [quickStatus, setQuickStatus] = useState('')
  const [quickError, setQuickError] = useState('')
  const [errors, setErrors] = useState({})
  const [factorError, setFactorError] = useState('')
  const dateRef = useRef(null)
  const bedtimeRef = useRef(null)
  const sleepRef = useRef(null)
  const stateGroupRef = useRef(null)
  const quickTextRef = useRef(null)

  const sleepTrimmed = sleepText.trim()
  const sleepValue = sleepTrimmed === '' ? null : Number(sleepTrimmed)
  const sleepValid = sleepTrimmed === '' || (
    sleepValue !== null
    && Number.isFinite(sleepValue)
    && sleepValue >= 0.5
    && sleepValue <= MAX_SLEEP_CYCLES
    && Number.isInteger(sleepValue * 2)
  )
  const sleepMinutes = sleepValid && sleepValue !== null ? Math.round(sleepValue * CYCLE_MINUTES) : null
  const windowInfo = nightWindow(bedtime, wakeTime)
  const defaultCycles = defaultSleepCycles(bedtime, wakeTime)
  const defaultSleepText = defaultCycles === null ? '' : defaultCycles.toFixed(1)
  const maxSleepCycles = maxSleepCyclesForWindow(bedtime, wakeTime)
  const sleepOverWindowMessage = sleepValid && sleepMinutes !== null && maxSleepCycles !== null
    && sleepMinutes > maxSleepCycles * CYCLE_MINUTES
    ? t('form.sleepOverWindow', { duration: durationText(windowInfo.durationMinutes, t) })
    : ''
  const sleepErrorText = errors.sleep || sleepOverWindowMessage
  const timeErrorText = errors.time || (isValidTime(bedtime) && isValidTime(wakeTime) && windowInfo?.durationMinutes === 0 ? t('form.sameTime') : '')
  const customFactors = factors.filter(key => key.startsWith(CUSTOM_FACTOR_PREFIX))
  const dateAlreadyTaken = !editing && isValidISODate(date) && date <= today && Boolean(existingRecords[date])
  const sleepStepperBase = sleepValid && sleepValue !== null ? sleepValue : null
  const sleepStepLimit = maxSleepCycles ?? MAX_SLEEP_CYCLES
  const canStepSleepUp = sleepStepperBase === null || sleepStepperBase < sleepStepLimit
  const canStepSleepDown = sleepStepperBase !== null && sleepStepperBase > 0.5

  useEffect(() => {
    const node = quickTextRef.current
    if (!node) return
    node.style.height = 'auto'
    const borders = node.offsetHeight - node.clientHeight
    const fullHeight = node.scrollHeight + borders
    const maxHeight = 176
    node.style.height = `${Math.min(fullHeight, maxHeight)}px`
    node.style.overflowY = fullHeight > maxHeight ? 'auto' : 'hidden'
  }, [quickText, editing])

  useEffect(() => {
    const draft = {
      date,
      bedtime,
      wakeTime,
      sleepText,
      sleepTouched,
      stateId,
      factors,
      sleepLog,
      dreamLog,
      successLog,
      gratitudeLog,
      note,
      customText,
      quickText,
    }
    if (recordDraftIsDirty(draft, baseDraft)) {
      saveRecordDraft(mode, initial.date, draft)
    } else {
      clearRecordDraft(mode, initial.date)
    }
  }, [date, bedtime, wakeTime, sleepText, sleepTouched, stateId, factors, sleepLog, dreamLog, successLog, gratitudeLog, note, customText, quickText])

  function discardDraft() {
    setDate(baseDraft.date)
    setBedtime(baseDraft.bedtime)
    setWakeTime(baseDraft.wakeTime)
    setSleepText(baseDraft.sleepText)
    setSleepTouched(baseDraft.sleepTouched)
    setStateId(baseDraft.stateId)
    setFactors([...baseDraft.factors])
    setSleepLog(baseDraft.sleepLog)
    setDreamLog(baseDraft.dreamLog)
    setSuccessLog(baseDraft.successLog)
    setGratitudeLog(baseDraft.gratitudeLog)
    setNote(baseDraft.note)
    setCustomText(baseDraft.customText)
    setQuickText(baseDraft.quickText)
    setQuickStatus('')
    setQuickError('')
    setErrors({})
    setFactorError('')
    clearRecordDraft(mode, initial.date)
    setDraftRestored(false)
  }

  function toggleFactor(key) {
    setFactors(current => current.includes(key) ? current.filter(item => item !== key) : [...current, key])
  }

  function addCustomFactor() {
    const text = customText.trim()
    if (!text) return
    if (text.length > MAX_CUSTOM_FACTOR_LENGTH) {
      setFactorError(t('form.factorInvalid'))
      return
    }
    const key = `${CUSTOM_FACTOR_PREFIX}${text}`
    if (factors.includes(key)) {
      setFactorError(t('form.factorDuplicate'))
      return
    }
    setFactors(current => [...current, key])
    setCustomText('')
    setFactorError('')
  }

  function removeCustomFactor(key) {
    setFactors(current => current.filter(item => item !== key))
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!isValidISODate(date)) nextErrors.date = t('form.dateRequired')
    else if (!editing && date > today) nextErrors.date = t('form.dateFuture')
    else if (!editing && existingRecords[date]) nextErrors.date = t('form.dateTaken')
    if (!isValidTime(bedtime) || !isValidTime(wakeTime)) nextErrors.time = t('form.timeRequired')
    else if (windowInfo && windowInfo.durationMinutes === 0) nextErrors.time = t('form.sameTime')
    if (!sleepValid) nextErrors.sleep = t('form.sleepInvalid')
    else if (sleepOverWindowMessage) nextErrors.sleep = sleepOverWindowMessage
    if (!STATE_IDS.includes(stateId)) nextErrors.state = t('form.stateRequired')
    if (sleepLog.trim().length > MAX_LOG_LENGTH) nextErrors.sleepLog = t('form.sleepLogMax')
    if (dreamLog.trim().length > MAX_LOG_LENGTH) nextErrors.dreamLog = t('form.dreamLogMax')
    if (successLog.trim().length > MAX_LOG_LENGTH) nextErrors.successLog = t('form.successLogMax')
    if (gratitudeLog.trim().length > MAX_LOG_LENGTH) nextErrors.gratitudeLog = t('form.gratitudeLogMax')
    if (note.trim().length > 200) nextErrors.note = t('form.noteMax')
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.date) dateRef.current?.focus()
      else if (nextErrors.time) bedtimeRef.current?.focus()
      else if (nextErrors.sleep) sleepRef.current?.focus()
      else if (nextErrors.state) stateGroupRef.current?.querySelector('[role="radio"][tabindex="0"]')?.focus()
      return
    }

    onSave({
      date,
      bedtime,
      waketime: wakeTime,
      sleepMinutes,
      state: stateId,
      factors,
      sleepLog: sleepLog.trim(),
      dreamLog: dreamLog.trim(),
      successLog: successLog.trim(),
      gratitudeLog: gratitudeLog.trim(),
      note: note.trim(),
    })
  }

  function handleStateKeyDown(event, index) {
    let nextIndex = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % STATE_IDS.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + STATE_IDS.length) % STATE_IDS.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = STATE_IDS.length - 1
    if (nextIndex === null) return
    event.preventDefault()
    setStateId(STATE_IDS[nextIndex])
    clearError('state')
    event.currentTarget.parentElement?.querySelectorAll('[role="radio"]')[nextIndex]?.focus()
  }

  function clearError(key) {
    setErrors(current => {
      if (!(key in current)) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function updateDefaultSleep(nextBedtime, nextWakeTime) {
    if (sleepTouched) return
    const nextDefault = defaultSleepCycles(nextBedtime, nextWakeTime)
    setSleepText(nextDefault === null ? '' : nextDefault.toFixed(1))
  }

  function handleBedtimeChange(event) {
    const next = event.target.value
    setBedtime(next)
    clearError('time')
    clearError('sleep')
    updateDefaultSleep(next, wakeTime)
  }

  function handleWakeTimeChange(event) {
    const next = event.target.value
    setWakeTime(next)
    clearError('time')
    clearError('sleep')
    updateDefaultSleep(bedtime, next)
  }

  function applyDefaultSleep() {
    setSleepText(defaultSleepText)
    setSleepTouched(false)
    clearError('sleep')
  }

  function stepSleep(delta) {
    const current = sleepValid && sleepValue !== null ? sleepValue : null
    let next
    if (current === null) {
      if (delta < 0) return
      next = 0.5
    } else {
      next = Math.min(sleepStepLimit, Math.max(0.5, Math.round((current + delta) * 2) / 2))
    }
    if (next === current) return
    setSleepText(next.toFixed(1))
    setSleepTouched(true)
    clearError('sleep')
  }

  function applyQuickFill() {
    const text = quickText.trim()
    if (!text) {
      setQuickError(t('quickFill.empty'))
      setQuickStatus('')
      return
    }

    let parsed
    try {
      parsed = parseRecordText(text)
    } catch (error) {
      setQuickError(t('quickFill.failed'))
      setQuickStatus('')
      return
    }

    let filled = 0
    const nextBedtime = parsed.bedtime ?? bedtime
    const nextWakeTime = parsed.waketime ?? wakeTime
    if (parsed.bedtime !== undefined) {
      setBedtime(parsed.bedtime)
      filled += 1
    }
    if (parsed.waketime !== undefined) {
      setWakeTime(parsed.waketime)
      filled += 1
    }
    if (parsed.sleepMinutes !== undefined) {
      setSleepText((parsed.sleepMinutes / CYCLE_MINUTES).toFixed(1))
      setSleepTouched(true)
      filled += 1
    } else if (parsed.bedtime !== undefined || parsed.waketime !== undefined) {
      // Match the normal bedtime/wake-time flow: suggest a cycle count from
      // the time in bed, but leave it editable.
      const suggested = defaultSleepCycles(nextBedtime, nextWakeTime)
      if (suggested !== null) {
        setSleepText(suggested.toFixed(1))
        setSleepTouched(false)
      }
    }
    if (parsed.state && STATE_IDS.includes(parsed.state)) {
      setStateId(parsed.state)
      filled += 1
    }
    if (Array.isArray(parsed.factors) && parsed.factors.length > 0) {
      setFactors(parsed.factors)
      filled += 1
    }
    const logSetters = [
      ['sleepLog', setSleepLog],
      ['dreamLog', setDreamLog],
      ['note', setNote],
      ['successLog', setSuccessLog],
      ['gratitudeLog', setGratitudeLog],
    ]
    for (const [key, setter] of logSetters) {
      if (parsed[key] !== undefined) {
        setter(parsed[key])
        filled += 1
      }
    }

    if (filled === 0) {
      setQuickError(t('quickFill.nothingFound'))
      setQuickStatus('')
      return
    }
    setQuickError('')
    setErrors({})
    setFactorError('')
    setQuickStatus(t('quickFill.filled', { n: filled }))
  }

  function clearQuickFill() {
    setQuickText('')
    setQuickStatus('')
    setQuickError('')
  }

  return (
    <Dialog t={t} title={editing ? t('form.editTitle') : t('form.newTitle')} onClose={onClose} closeOnBackdrop={false}>
      <form className="sc-dialogForm" onSubmit={submit} noValidate>
        <div className="sc-dialogBody">
          {draftRestored ? (
            <div className="sc-draftNotice sc-inlineNotice">
              <span role="status">{t('form.draftRestored')}</span>
              <button type="button" className="sc-link" onClick={discardDraft}>{t('action.clearDraft')}</button>
            </div>
          ) : null}
          {!editing ? (
            <div className="sc-field sc-quickFill">
              <label className="sc-label" htmlFor="sc-quick-text">{t('quickFill.title')}</label>
              <textarea
                id="sc-quick-text"
                ref={quickTextRef}
                className="sc-textarea sc-quickFillInput"
                rows={4}
                value={quickText}
                placeholder={t('quickFill.placeholder')}
                autoFocus
                onChange={(event) => {
                  setQuickText(event.target.value)
                  setQuickStatus('')
                  setQuickError('')
                }}
              />
              <div className="sc-quickFillRow">
                <button type="button" className="sc-btn sc-quickFillApply" onClick={applyQuickFill}>{t('quickFill.apply')}</button>
                {quickText ? (
                  <button type="button" className="sc-btn" onClick={clearQuickFill}>{t('quickFill.clear')}</button>
                ) : null}
              </div>
              {quickStatus ? <p className="sc-quickFillStatus" role="status">{quickStatus}</p> : null}
              {quickError ? <p className="sc-errorText sc-quickFillError" role="alert">{quickError}</p> : null}
            </div>
          ) : null}
          <div className="sc-formGrid">
            <label className="sc-field">
              <span className="sc-label">{t('form.date')}</span>
              <input
                ref={dateRef}
                className="sc-input"
                type="date"
                value={date}
                disabled={editing}
                max={editing ? undefined : today}
                aria-invalid={errors.date || dateAlreadyTaken ? 'true' : undefined}
                aria-describedby={errors.date ? 'sc-date-error' : dateAlreadyTaken ? 'sc-date-taken' : undefined}
                onChange={(event) => { setDate(event.target.value); clearError('date') }}
              />
              {errors.date ? <span id="sc-date-error" className="sc-errorText" role="alert">{errors.date}</span> : null}
              {!errors.date && dateAlreadyTaken ? <span id="sc-date-taken" className="sc-errorText">{t('form.dateTaken')}</span> : null}
            </label>

            <label className="sc-field">
              <span className="sc-label">{t('form.bedtime')}</span>
              <input
                ref={bedtimeRef}
                className="sc-input"
                type="time"
                value={bedtime}
                aria-invalid={timeErrorText ? 'true' : undefined}
                aria-describedby={timeErrorText ? 'sc-time-error' : undefined}
                onChange={handleBedtimeChange}
              />
            </label>

            <label className="sc-field">
              <span className="sc-label">{t('form.waketime')}</span>
              <input
                className="sc-input"
                type="time"
                value={wakeTime}
                aria-invalid={timeErrorText ? 'true' : undefined}
                aria-describedby={timeErrorText ? 'sc-time-error' : undefined}
                onChange={handleWakeTimeChange}
              />
            </label>

            {timeErrorText ? <span id="sc-time-error" className="sc-errorText sc-fieldWide" role="alert">{timeErrorText}</span> : null}

            <div className="sc-field">
              <label className="sc-label" htmlFor="sc-sleep-input">{t('form.sleep')}</label>
              <div className="sc-inputWithUnit">
                <div className="sc-cycleStepper">
                  <input
                    id="sc-sleep-input"
                    ref={sleepRef}
                    className="sc-input"
                    type="number"
                    inputMode="decimal"
                    min={0.5}
                    max={MAX_SLEEP_CYCLES}
                    step={0.5}
                    value={sleepText}
                    placeholder={t('form.sleepPlaceholder')}
                    aria-invalid={sleepErrorText ? 'true' : undefined}
                    aria-describedby={sleepErrorText ? 'sc-sleep-error' : undefined}
                    onChange={(event) => { setSleepText(event.target.value); setSleepTouched(true); clearError('sleep') }}
                  />
                  <div className="sc-stepperBtns" role="group" aria-label={t('form.sleepStepGroup')}>
                    <button
                      type="button"
                      className="sc-stepBtn"
                      aria-label={t('form.sleepStepUp')}
                      title={t('form.sleepStepUp')}
                      aria-controls="sc-sleep-input"
                      disabled={!canStepSleepUp}
                      onClick={() => stepSleep(0.5)}
                    >
                      <Icon name="chevronUp" size={12} />
                    </button>
                    <button
                      type="button"
                      className="sc-stepBtn"
                      aria-label={t('form.sleepStepDown')}
                      title={t('form.sleepStepDown')}
                      aria-controls="sc-sleep-input"
                      disabled={!canStepSleepDown}
                      onClick={() => stepSleep(-0.5)}
                    >
                      <Icon name="chevronDown" size={12} />
                    </button>
                  </div>
                </div>
                <span className="sc-unitLabel">{t('form.sleepUnit')}</span>
                {sleepValid && sleepMinutes !== null
                  ? <span className="sc-sleepPreviewInline">{t('form.sleepPreviewInline', { n: sleepHoursText(sleepMinutes) })}</span>
                  : null}
              </div>
              <span id="sc-sleep-step-status" className="sc-srOnly" aria-live="polite">
                {sleepValid && sleepValue !== null ? t('form.sleepCurrent', { n: sleepValue.toFixed(1) }) : ''}
              </span>
              {sleepErrorText ? <span id="sc-sleep-error" className="sc-errorText" role="alert">{sleepErrorText}</span> : null}
              {defaultCycles !== null && sleepTouched && sleepText !== defaultSleepText
                ? (
                  <button type="button" className="sc-link sc-recalcBtn" onClick={applyDefaultSleep}>
                    {t('form.sleepRecalc')}
                  </button>
                )
                : null}
            </div>

            <div className="sc-field sc-fieldWide">
              <span className="sc-label">{t('form.state')}</span>
              <div ref={stateGroupRef} className="sc-choiceGrid" role="radiogroup" aria-label={t('form.state')} aria-describedby={errors.state ? 'sc-state-error' : undefined}>
                {STATE_IDS.map((id, index) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={stateId === id}
                    tabIndex={stateId === id || (!STATE_IDS.includes(stateId) && index === 0) ? 0 : -1}
                    className="sc-choice"
                    onClick={() => { setStateId(id); clearError('state') }}
                    onKeyDown={(event) => handleStateKeyDown(event, index)}
                  >
                    {t(`state.${id}`)}
                  </button>
                ))}
              </div>
              {errors.state ? <span id="sc-state-error" className="sc-errorText" role="alert">{errors.state}</span> : null}
            </div>

            <div className="sc-field sc-fieldWide">
              <span className="sc-label">{t('form.factors')}</span>
              <div className="sc-choiceGrid">
                {FACTOR_IDS.map(id => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={factors.includes(id)}
                    className="sc-factorToggle"
                    onClick={() => toggleFactor(id)}
                  >
                    {t(`factor.${id}`)}
                  </button>
                ))}
              </div>
              {customFactors.length > 0 ? (
                <div className="sc-chips sc-customChips">
                  {customFactors.map(key => (
                    <span className="sc-chip sc-chipAccent" key={key}>
                      {factorText(key, t)}
                      <button
                        type="button"
                        className="sc-chipRemove"
                        aria-label={t('form.removeFactor', { name: factorText(key, t) })}
                        onClick={() => removeCustomFactor(key)}
                      >
                        <Icon name="x" size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="sc-customRow">
                <input
                  className="sc-input"
                  type="text"
                  value={customText}
                  placeholder={t('form.customPlaceholder')}
                  aria-label={t('form.customAria')}
                  maxLength={MAX_CUSTOM_FACTOR_LENGTH + 1}
                  onChange={(event) => { setCustomText(event.target.value); setFactorError('') }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') { event.preventDefault(); addCustomFactor() }
                  }}
                />
                <button type="button" className="sc-btn" onClick={addCustomFactor}>{t('action.addFactor')}</button>
              </div>
              {factorError ? <span className="sc-errorText" role="alert">{factorError}</span> : null}
            </div>

            <label className="sc-field sc-fieldWide">
              <span className="sc-label">{t('form.sleepLog')}</span>
              <textarea
                className="sc-textarea"
                rows={2}
                value={sleepLog}
                placeholder={t('form.sleepLogPlaceholder')}
                maxLength={MAX_LOG_LENGTH}
                aria-invalid={errors.sleepLog ? 'true' : undefined}
                onChange={(event) => { setSleepLog(event.target.value); clearError('sleepLog') }}
              />
              {errors.sleepLog ? <span className="sc-errorText" role="alert">{errors.sleepLog}</span> : null}
            </label>

            <label className="sc-field sc-fieldWide">
              <span className="sc-label">{t('form.dreamLog')}</span>
              <textarea
                className="sc-textarea"
                rows={2}
                value={dreamLog}
                placeholder={t('form.dreamLogPlaceholder')}
                maxLength={MAX_LOG_LENGTH}
                aria-invalid={errors.dreamLog ? 'true' : undefined}
                onChange={(event) => { setDreamLog(event.target.value); clearError('dreamLog') }}
              />
              {errors.dreamLog ? <span className="sc-errorText" role="alert">{errors.dreamLog}</span> : null}
            </label>

            <label className="sc-field sc-fieldWide">
              <span className="sc-label">{t('form.note')}</span>
              <textarea
                className="sc-textarea"
                rows={3}
                value={note}
                placeholder={t('form.notePlaceholder')}
                maxLength={200}
                onChange={(event) => { setNote(event.target.value); clearError('note') }}
              />
              {errors.note ? <span className="sc-errorText" role="alert">{errors.note}</span> : null}
            </label>

            <label className="sc-field sc-fieldWide">
              <span className="sc-label">{t('form.successLog')}</span>
              <textarea
                className="sc-textarea"
                rows={2}
                value={successLog}
                placeholder={t('form.successLogPlaceholder')}
                maxLength={MAX_LOG_LENGTH}
                aria-invalid={errors.successLog ? 'true' : undefined}
                onChange={(event) => { setSuccessLog(event.target.value); clearError('successLog') }}
              />
              {errors.successLog ? <span className="sc-errorText" role="alert">{errors.successLog}</span> : null}
            </label>

            <label className="sc-field sc-fieldWide">
              <span className="sc-label">{t('form.gratitudeLog')}</span>
              <textarea
                className="sc-textarea"
                rows={2}
                value={gratitudeLog}
                placeholder={t('form.gratitudeLogPlaceholder')}
                maxLength={MAX_LOG_LENGTH}
                aria-invalid={errors.gratitudeLog ? 'true' : undefined}
                onChange={(event) => { setGratitudeLog(event.target.value); clearError('gratitudeLog') }}
              />
              {errors.gratitudeLog ? <span className="sc-errorText" role="alert">{errors.gratitudeLog}</span> : null}
            </label>

          </div>
        </div>

        <div className="sc-dialogActions">
          <button type="button" className="sc-btn" onClick={onClose}>{t('action.cancel')}</button>
          <button type="submit" className="sc-btn sc-btnPrimary">{t('action.save')}</button>
        </div>
      </form>
    </Dialog>
  )
}

function ConfirmDialog({ t, date, onConfirm, onClose }) {
  const label = shortDate(date, t)
  return (
    <Dialog t={t} title={t('records.deleteTitle')} onClose={onClose}>
      <div className="sc-dialogBody">
        <p className="sc-confirmText">{t('records.deleteBody', { date: label })}</p>
        <div className="sc-dialogActions sc-dialogActionsInBody">
          <button type="button" className="sc-btn" onClick={onClose}>{t('action.cancel')}</button>
          <button type="button" className="sc-btn sc-btnDangerSolid" onClick={onConfirm}>{t('action.confirmDelete')}</button>
        </div>
      </div>
    </Dialog>
  )
}

function QuoteDialog({ t, date, quote, onShare, onClose }) {
  return (
    <Dialog t={t} title={t('quote.afterSaveTitle')} onClose={onClose}>
      <div className="sc-dialogBody">
        <div className="sc-quoteDialog">
          <blockquote className="sc-quoteLarge" lang="zh-CN">{quote.text}</blockquote>
          <div className="sc-quoteSource">
            <span>{t('quote.source')} · {quoteSourceLabel(quote)}</span>
            {quote.url ? (
              <a href={quote.url} target="_blank" rel="noreferrer noopener">{t('action.viewSource')}</a>
            ) : null}
          </div>
        </div>
        <div className="sc-dialogActions sc-dialogActionsInBody">
          <button type="button" className="sc-btn" onClick={onShare}>
            <Icon name="share" size={14} />
            {t('quote.share')}
          </button>
          <button type="button" className="sc-btn sc-btnPrimary" onClick={onClose}>{t('action.gotIt')}</button>
        </div>
      </div>
    </Dialog>
  )
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch {
      // Fall through to the legacy path below.
    }
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.left = '-9999px'
  area.style.top = '0'
  document.body.appendChild(area)
  area.select()
  const copied = document.execCommand('copy')
  area.remove()
  if (!copied) throw new Error('Clipboard copy was not available')
}

function ShareDialog({
  t,
  date,
  quote,
  onClose,
  titleKey = 'share.title',
  qrImage = null,
  shareUrl = '',
  qrFallback = MINI_PROGRAM_CODE_URL,
  shareNote = '',
}) {
  const canvasRef = useRef(null)
  const [feedback, setFeedback] = useState(null)
  const [canvasFailed, setCanvasFailed] = useState(false)
  const dateText = monthDayText(date, t)
  const weekday = weekdayText(date, t)
  const yearText = date.slice(0, 4)
  const qrOffline = !qrImage && !qrFallback
    && typeof window !== 'undefined' && window.location.protocol === 'file:'
  const codeMode = qrImage ? 'qr' : qrFallback ? 'wechat' : 'none'
  const shareText = `${dateText} · ${weekday}\n\n「${quote.text}」\n—— ${quoteSourceLabel(quote)}\n\n${t('share.cardBrand')}｜${t('share.cardTagline')}${shareUrl ? `\n${shareUrl}` : ''}`

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    async function draw() {
      let codeImage = null
      const codeSource = qrImage || qrFallback
      if (codeSource) {
        try {
          codeImage = await loadShareImage(codeSource)
        } catch {
          // A failed image must not prevent the rest of the share card.
          codeImage = null
        }
      }
      if (cancelled) return
      try {
        const drawn = drawShareCard(canvas, {
          quote,
          dateText,
          weekdayText: weekday,
          yearText,
          brand: t('share.cardBrand'),
          tagline: t('share.cardTagline'),
          miniProgram: {
            image: codeImage,
            label: t(qrOffline ? 'share.qrOfflineLabel' : 'share.qrLabel'),
            placeholder: t(qrOffline ? 'share.qrOfflinePlaceholder' : 'share.qrPlaceholder'),
            placeholderHint: t(qrOffline ? 'share.qrOfflineHint' : 'share.qrPlaceholderHint'),
            caption: t('share.qrCaption'),
          },
        })
        setCanvasFailed(!drawn)
      } catch {
        setCanvasFailed(true)
      }
    }
    draw()
    // The dialog is remounted per share, so one draw is enough.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    return () => { cancelled = true }
  }, [])

  async function handleCopy() {
    try {
      await copyTextToClipboard(shareText)
      setFeedback({ text: t('share.copied'), kind: 'ok' })
    } catch {
      setFeedback({ text: t('share.copyError'), kind: 'error' })
    }
  }

  function triggerDownload(url) {
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `sleep-cycle-${date}.png`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
  }

  function handleSaveImage() {
    const canvas = canvasRef.current
    if (!canvas || canvasFailed) {
      setFeedback({ text: t('share.imageError'), kind: 'error' })
      return
    }
    try {
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((blob) => {
          if (!blob) {
            setFeedback({ text: t('share.imageError'), kind: 'error' })
            return
          }
          const url = URL.createObjectURL(blob)
          triggerDownload(url)
          setTimeout(() => URL.revokeObjectURL(url), 1500)
          setFeedback({ text: t('share.imageSaved'), kind: 'ok' })
        }, 'image/png')
      } else {
        triggerDownload(canvas.toDataURL('image/png'))
        setFeedback({ text: t('share.imageSaved'), kind: 'ok' })
      }
    } catch {
      setFeedback({ text: t('share.imageError'), kind: 'error' })
    }
  }

  return (
    <Dialog t={t} title={t(titleKey)} onClose={onClose} className="sc-dialogWide">
      <div className="sc-dialogBody sc-shareDialog">
        <p className="sc-help">{t('share.subtitle')}</p>
        {shareNote ? <p className="sc-help sc-shareNote">{shareNote}</p> : null}
        <div className="sc-shareLayout">
          <div className="sc-sharePreview">
            <canvas
              ref={canvasRef}
              className="sc-shareCanvas"
              role="img"
              aria-label={t('share.previewLabel')}
              data-share-code={codeMode}
            />
            <div className="sc-shareHint">{t('share.imageHint')}</div>
          </div>
          <div className="sc-shareSide">
            <div className="sc-shareActions">
              <button type="button" className="sc-btn sc-btnPrimary" onClick={handleCopy}>
                <Icon name="copy" size={15} />
                {t('share.copy')}
              </button>
              <button type="button" className="sc-btn" onClick={handleSaveImage}>
                <Icon name="download" size={15} />
                {t('share.saveImage')}
              </button>
            </div>
            {feedback ? (
              <p className={feedback.kind === 'error' ? 'sc-shareFeedback sc-shareFeedbackError' : 'sc-shareFeedback'} role="status">
                {feedback.text}
              </p>
            ) : null}
          </div>
        </div>
        <div className="sc-dialogActions sc-dialogActionsInBody">
          <button type="button" className="sc-btn" onClick={onClose}>{t('action.close')}</button>
        </div>
      </div>
    </Dialog>
  )
}

function SupportDialog({ t, onClose }) {
  return (
    <Dialog t={t} title={t('support.title')} onClose={onClose} className="sc-supportDialog">
      <div className="sc-dialogBody sc-supportBody">
        <p className="sc-supportIntro">{t('support.intro')}</p>
        <img className="sc-supportQr" src={SUPPORT_QR_DATA_URL} alt={t('support.qrAlt')} />
        <p className="sc-supportScan">{t('support.scan')}</p>
        <p className="sc-supportNote">{t('support.note')}</p>
        <div className="sc-dialogActions sc-dialogActionsInBody">
          <button type="button" className="sc-btn" onClick={onClose}>{t('action.close')}</button>
        </div>
      </div>
    </Dialog>
  )
}

function GuideDialog({ t, onClose }) {
  const sections = [
    { key: 'date', title: t('guide.dateTitle'), body: [t('form.dateHint'), t('form.dateFixed')] },
    { key: 'sleep', title: t('guide.sleepTitle'), body: [t('form.sleepHelp'), t('guide.sleepNote')] },
    { key: 'state', title: t('guide.stateTitle'), body: [t('form.stateHint'), t('form.factorsHint')] },
    { key: 'review', title: t('guide.reviewTitle'), body: [t('guide.reviewBody')] },
    { key: 'ai', title: t('guide.aiTitle'), body: [t('guide.aiBody')] },
  ]
  return (
    <Dialog t={t} title={t('guide.title')} onClose={onClose} className="sc-guideDialog">
      <div className="sc-dialogBody sc-guideBody">
        <p className="sc-guideIntro">{t('guide.intro')}</p>
        <div className="sc-guideSections">
          {sections.map(section => (
            <section className="sc-guideSection" key={section.key}>
              <h3 className="sc-guideSectionTitle">{section.title}</h3>
              {section.body.map(text => <p className="sc-guideText" key={text}>{text}</p>)}
            </section>
          ))}
        </div>
        <div className="sc-dialogActions sc-dialogActionsInBody">
          <button type="button" className="sc-btn sc-btnPrimary" onClick={onClose}>{t('guide.close')}</button>
        </div>
      </div>
    </Dialog>
  )
}

/* --------------------------------------------------------------------------
 * The page
 * ------------------------------------------------------------------------ */

export function SleepCyclePage({
  t,
  analyze,
  analysisRevision = 0,
  share,
  onOpenSettings,
  onOpenBackup,
  extras,
}) {
  const [state, setState] = useState(readStoredState)
  const [weekStart, setWeekStart] = useState(() => weekStartOf(todayISO()))
  const [now, setNow] = useState(() => new Date())
  const [dialog, setDialog] = useState(null)
  const [toast, setToast] = useState(null)
  const [storageFailed, setStorageFailed] = useState(false)
  const [aiBusy, setAiBusy] = useState({})
  const [aiError, setAiError] = useState({})
  const aiInFlight = useRef(new Set())

  const today = todayISO(now)
  const currentWeek = weekStartOf(today)
  const week = useMemo(() => weekSummary(state, weekStart), [state, weekStart])
  const stage = useMemo(() => stageSummary(state, weekStart), [state, weekStart])
  const weekAnalysis = useMemo(() => analyzeFactors(week.records), [week])
  const stageAnalysis = useMemo(() => analyzeFactors(stage.records), [stage])
  const points = useMemo(() => pointsSummary(state), [state])
  const latestQuoteDateValue = useMemo(() => latestQuoteDate(state), [state])
  const latestQuote = latestQuoteDateValue ? quoteById(state.quotes[latestQuoteDateValue]) : null

  useEffect(() => {
    function onStorage(event) {
      if (event.key !== STORAGE_KEY) return
      try {
        const clean = sanitizeState(event.newValue ? JSON.parse(event.newValue) : null)
        setState(normalizeQuoteState(ensureWisdomStarted(clean)))
        setStorageFailed(false)
      } catch {
        // Ignore a malformed value written by another tab; the next save replaces it.
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3600)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(previous => (todayISO(previous) === todayISO() ? previous : new Date()))
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!state.ai.enabled) return
    for (const [kind, start] of [['week', week.weekStart], ['stage', stage.start]]) {
      if (!analysisEligible(state, kind, start)) continue
      const key = analysisKey(kind, start)
      const payload = buildAnalysisPayload(state, kind, start, t('locale.code'))
      if (!payload) continue
      if (analysisEntryFresh(state.analyses[key], analysisFingerprint(payload))) continue
      void runAnalysis(kind, start)
    }
  }, [state, week.weekStart, stage.start, analysisRevision])

  useEffect(() => {
    if (state.guideSeen) return
    setDialog(current => current ?? { type: 'guide' })
  }, [state.guideSeen])

  async function runAnalysis(kind, start) {
    const key = analysisKey(kind, start)
    if (aiInFlight.current.has(key)) return
    if (!state.ai.enabled || !analysisEligible(state, kind, start)) return
    const locale = t('locale.code')
    const payload = buildAnalysisPayload(state, kind, start, locale)
    const requestState = buildAnalysisRequestState(state, kind, start)
    if (!payload || !requestState) return
    aiInFlight.current.add(key)
    setAiBusy(prev => ({ ...prev, [key]: true }))
    setAiError(prev => {
      if (!(key in prev)) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
    try {
      let body = null
      if (typeof analyze === 'function') {
        body = await analyze({ kind, start, locale, payload, requestState })
      } else {
        const response = await fetch(ANALYSIS_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ kind, start, locale, state: requestState }),
        })
        try { body = await response.json() } catch {}
        if (!response.ok || !body?.ok || !body.analysis) {
          const error = new Error(body?.error?.message || `Analysis request failed (${response.status})`)
          error.code = body?.error?.code || (response.status === 401 || response.status === 403 ? 'unauthorized' : 'unknown')
          throw error
        }
      }
      if (!body?.analysis) {
        const error = new Error('Analysis returned no content')
        error.code = 'unreadable_response'
        throw error
      }
      const entry = {
        ...body.analysis,
        version: body.version,
        fingerprint: body.fingerprint,
        generatedAt: body.generatedAt,
        provider: body.provider,
        model: body.model,
      }
      setState(prev => {
        const next = { ...prev, analyses: { ...prev.analyses, [key]: entry } }
        setStorageFailed(!writeStoredState(next))
        return next
      })
    } catch (error) {
      setAiError(prev => ({ ...prev, [key]: error?.code || 'network' }))
    } finally {
      aiInFlight.current.delete(key)
      setAiBusy(prev => {
        if (!(key in prev)) return prev
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  function enableAiAnalysis() {
    setDialog(null)
    commit({ ...state, ai: { enabled: true, consentedAt: state.ai.consentedAt || Date.now() } })
    notify(t('ai.turnedOn'))
  }

  function disableAiAnalysis() {
    commit({ ...state, ai: { ...state.ai, enabled: false } })
    notify(t('ai.turnedOff'))
  }

  function requestAiEnable() {
    if (state.ai.consentedAt > 0) enableAiAnalysis()
    else setDialog({ type: 'aiConsent' })
  }

  function notify(text) {
    setToast({ id: Date.now() + Math.random(), text })
  }

  function commit(next) {
    setState(next)
    setStorageFailed(!writeStoredState(next))
  }

  function closeGuide() {
    if (!state.guideSeen) commit({ ...state, guideSeen: true })
    setDialog(null)
  }

  function openNewRecord(date = today) {
    setDialog({
      type: 'record',
      mode: 'new',
      initial: { date, bedtime: '', waketime: '', sleepMinutes: null, state: '', factors: [], sleepLog: '', dreamLog: '', successLog: '', gratitudeLog: '', note: '' },
    })
  }

  function openEditRecord(record) {
    setDialog({ type: 'record', mode: 'edit', initial: record })
  }

  function openTodayRecord() {
    const existing = state.records[today]
    if (existing) openEditRecord(existing)
    else openNewRecord(today)
  }

  function openMorningNote() {
    if (!latestQuote) {
      setDialog({ type: 'quoteEmpty' })
      return
    }
    setDialog({
      type: 'share',
      date: latestQuoteDateValue,
      quoteId: state.quotes[latestQuoteDateValue],
      returnTo: null,
      titleKey: 'quote.cardTitle',
    })
  }

  function openFirstMissingSleep() {
    const missing = week.records.find(record => record.sleepMinutes === null)
    if (missing) openEditRecord(missing)
  }

  function saveRecord(data) {
    if (!dialog || dialog.type !== 'record') return
    const now = Date.now()
    const next = { ...state, records: { ...state.records } }
    let reward = null

    if (dialog.mode === 'new') {
      if (state.records[data.date]) return
      next.records[data.date] = { ...data, createdAt: now, updatedAt: now }
      if (!state.quotes[data.date] || !quoteById(state.quotes[data.date])) {
        const chosen = pickQuote(state.quotes)
        next.quotes = { ...state.quotes, [data.date]: chosen.id }
        reward = { date: data.date, quoteId: chosen.id }
      }
    } else {
      const originalDate = dialog.initial.date
      const existing = state.records[originalDate] ?? {}
      next.records[originalDate] = {
        ...existing,
        ...data,
        date: originalDate,
        createdAt: existing.createdAt ?? now,
        updatedAt: now,
      }
    }

    commit(next)
    clearRecordDraft(dialog.mode, dialog.initial.date)
    setWeekStart(weekStartOf(data.date))
    notify(t('records.saved', { date: shortDate(data.date, t) }))
    if (reward) setDialog({ type: 'quote', date: reward.date, quoteId: reward.quoteId })
    else setDialog(null)
  }

  function deleteRecord(date) {
    const next = { ...state, records: { ...state.records }, quotes: { ...state.quotes } }
    delete next.records[date]
    delete next.quotes[date]
    commit(next)
    clearRecordDraft('edit', date)
    clearRecordDraft('new', date)
    setDialog(null)
    notify(t('records.deleted', { date: shortDate(date, t) }))
  }

  function saveWeekReview(note) {
    const key = weekReviewKey(week.weekStart)
    const existed = Boolean(state.reviews[key])
    commit({ ...state, reviews: { ...state.reviews, [key]: { note, doneAt: Date.now() } } })
    notify(existed ? t('review.updated') : t('review.points', { n: POINTS.weekReview }))
  }

  function saveStageReview(note) {
    const key = stageReviewKey(stage.start)
    const existed = Boolean(state.reviews[key])
    commit({ ...state, reviews: { ...state.reviews, [key]: { note, doneAt: Date.now() } } })
    notify(existed ? t('review.updated') : t('review.points', { n: POINTS.stageReview }))
  }

  function goPrevWeek() { setWeekStart(addDays(weekStart, -7)) }
  function goNextWeek() {
    if (weekStart < currentWeek) setWeekStart(addDays(weekStart, 7))
  }

  const weekReview = state.reviews[weekReviewKey(week.weekStart)] ?? null
  const stageReview = state.reviews[stageReviewKey(stage.start)] ?? null

  const weekAiKey = analysisKey('week', week.weekStart)
  const stageAiKey = analysisKey('stage', stage.start)
  const weekAiPayload = analysisEligible(state, 'week', week.weekStart)
    ? buildAnalysisPayload(state, 'week', week.weekStart, t('locale.code'))
    : null
  const stageAiPayload = analysisEligible(state, 'stage', stage.start)
    ? buildAnalysisPayload(state, 'stage', stage.start, t('locale.code'))
    : null
  const weekAiEntry = state.analyses[weekAiKey] ?? null
  const stageAiEntry = state.analyses[stageAiKey] ?? null
  const weekAiProps = weekAiPayload ? {
    ai: state.ai,
    entry: weekAiEntry,
    busy: Boolean(aiBusy[weekAiKey]),
    error: aiError[weekAiKey] || null,
    stale: Boolean(weekAiEntry && !analysisEntryFresh(weekAiEntry, analysisFingerprint(weekAiPayload))),
    onEnable: requestAiEnable,
    onDisable: disableAiAnalysis,
    onRegenerate: () => { void runAnalysis('week', week.weekStart) },
  } : null
  const stageAiProps = stageAiPayload ? {
    ai: state.ai,
    entry: stageAiEntry,
    busy: Boolean(aiBusy[stageAiKey]),
    error: aiError[stageAiKey] || null,
    stale: Boolean(stageAiEntry && !analysisEntryFresh(stageAiEntry, analysisFingerprint(stageAiPayload))),
    onEnable: requestAiEnable,
    onDisable: disableAiAnalysis,
    onRegenerate: () => { void runAnalysis('stage', stage.start) },
  } : null

  const openDates = week.dates.filter(date => date <= today && !state.records[date])
  const newRecordDate = openDates.includes(today) ? today : (openDates[0] ?? null)

  return (
    <div className={dialog ? 'sc-page sc-pageLocked' : 'sc-page'}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sc-canvas">
        <header className="sc-header">
          <div className="sc-heading">
            <h1 className="sc-title">{t('panel.title')}</h1>
          </div>
          <div className="sc-headerActions">
            <span className="sc-badge" title={t('badge.localTitle')}>
              <span className="sc-dot" aria-hidden="true" />
              {t('badge.local')}
            </span>
            <div className="sc-pointsMenu">
              <span
                className="sc-badge sc-badgePoints sc-pointsTrigger"
                tabIndex={0}
                aria-describedby="sc-points-panel"
              >
                {t('points.badge', { n: points.total })}
              </span>
              <div id="sc-points-panel" className="sc-pointsPopover">
                <PointsCard t={t} points={points} />
              </div>
            </div>
            <button type="button" className="sc-btn sc-btnPrimary" onClick={openTodayRecord}>
              <Icon name="plus" />
              {state.records[today] ? t('action.editToday') : t('action.logSleep')}
            </button>
          </div>
        </header>

        {onOpenSettings || onOpenBackup ? (
          <nav className="sc-webbar" aria-label={t('web.toolbar')}>
            {onOpenSettings ? (
              <button type="button" className="sc-webbarBtn" onClick={onOpenSettings}>
                <Icon name="settings" size={14} />
                {t('web.aiSettings')}
              </button>
            ) : null}
            {onOpenBackup ? (
              <button type="button" className="sc-webbarBtn" onClick={onOpenBackup}>
                <Icon name="download" size={14} />
                {t('web.backup')}
              </button>
            ) : null}
          </nav>
        ) : null}

        {storageFailed ? <div className="sc-banner" role="alert">{t('toast.storage')}</div> : null}

        <div className="sc-sections">
          <TodayStrip t={t} today={today} onOpenNote={openMorningNote} />

          <WeekOverview
            t={t}
            week={week}
            currentWeek={currentWeek}
            onPrev={goPrevWeek}
            onNext={goNextWeek}
            onThisWeek={() => setWeekStart(currentWeek)}
            onMissingSleep={openFirstMissingSleep}
            today={today}
            wisdomStartedOn={state.wisdom && state.wisdom.startedOn}
            onOpenWisdom={() => setDialog({ type: 'wisdom' })}
          />

          <RecordsSection
            t={t}
            records={week.records}
            onAdd={newRecordDate ? () => openNewRecord(newRecordDate) : undefined}
            onEdit={openEditRecord}
            onDelete={(date) => setDialog({ type: 'delete', date })}
          />

          <WeeklyReport
            t={t}
            week={week}
            analysis={weekAnalysis}
            review={weekReview}
            isCurrent={week.weekStart === currentWeek}
            onSaveReview={saveWeekReview}
            aiProps={weekAiProps}
          />

          <StageSection
            t={t}
            stage={stage}
            analysis={stageAnalysis}
            review={stageReview}
            currentWeek={currentWeek}
            weeklyReviews={state.reviews}
            onSaveReview={saveStageReview}
            aiProps={stageAiProps}
          />

          {/* 导入方式模块暂时不显示；组件和文案保留，后续可直接恢复。 */}
        </div>

        <footer className="sc-footer">
          <div className="sc-footerLinks">
            <button
              type="button"
              className="sc-footerLink"
              onClick={() => setDialog({ type: 'guide' })}
            >
              <Icon name="info" size={14} />
              {t('footer.guide')}
            </button>
            <a
              className="sc-footerLink"
              href={FEEDBACK_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="message" size={14} />
              {t('footer.feedback')}
            </a>
            <button
              type="button"
              className="sc-footerLink"
              onClick={() => setDialog({ type: 'support' })}
            >
              <Icon name="heart" size={14} />
              {t('footer.support')}
            </button>
          </div>
          <p>{t('footer.local')}</p>
          <p>{t('footer.disclaimer')}</p>
        </footer>
      </div>

      {dialog?.type === 'record' ? (
        <RecordDialog
          key={`${dialog.mode}:${dialog.initial.date}`}
          t={t}
          mode={dialog.mode}
          initial={dialog.initial}
          existingRecords={state.records}
          today={today}
          onSave={saveRecord}
          onClose={() => setDialog(null)}
        />
      ) : null}

      {dialog?.type === 'delete' ? (
        <ConfirmDialog
          t={t}
          date={dialog.date}
          onConfirm={() => deleteRecord(dialog.date)}
          onClose={() => setDialog(null)}
        />
      ) : null}

      {dialog?.type === 'quoteEmpty' ? (
        <QuoteEmptyDialog t={t} onClose={() => setDialog(null)} />
      ) : null}

      {dialog?.type === 'aiConsent' ? (
        <AiConsentDialog t={t} onAgree={enableAiAnalysis} onClose={() => setDialog(null)} />
      ) : null}

      {dialog?.type === 'support' ? (
        <SupportDialog t={t} onClose={() => setDialog(null)} />
      ) : null}

      {dialog?.type === 'guide' ? (
        <GuideDialog t={t} onClose={closeGuide} />
      ) : null}

      {dialog?.type === 'wisdom' ? (
        <WisdomDialog
          t={t}
          today={today}
          startedOn={state.wisdom && state.wisdom.startedOn}
          onClose={() => setDialog(null)}
        />
      ) : null}

      {dialog?.type === 'quote' ? (() => {
        const quote = quoteById(dialog.quoteId)
        return quote
          ? (
            <QuoteDialog
              t={t}
              date={dialog.date}
              quote={quote}
              onShare={() => setDialog({
                type: 'share',
                date: dialog.date,
                quoteId: dialog.quoteId,
                returnTo: 'quote',
              })}
              onClose={() => setDialog(null)}
            />
          )
          : null
      })() : null}

      {dialog?.type === 'share' ? (() => {
        const quote = quoteById(dialog.quoteId)
        if (!quote) return null
        return (
          <ShareDialog
            key={`${dialog.date}:${dialog.quoteId}`}
            t={t}
            date={dialog.date}
            quote={quote}
            titleKey={dialog.titleKey}
            qrImage={share?.qrImage || null}
            shareUrl={share?.url || ''}
            qrFallback={share?.qrFallback}
            shareNote={share?.shareNote || ''}
            onClose={() => {
              if (dialog.returnTo === 'quote') {
                setDialog({ type: 'quote', date: dialog.date, quoteId: dialog.quoteId })
              } else {
                setDialog(null)
              }
            }}
          />
        )
      })() : null}

      {extras}

      {toast ? <div className="sc-toast" role="status">{toast.text}</div> : null}
    </div>
  )
}
