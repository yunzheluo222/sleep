import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as M from '../src/model.js'
import { DAILY_TUNING_LINES, MORNING_QUOTES, QUOTES, dailyTuningLine, pickQuote, quoteById, quoteCollection, quoteSourceLabel } from '../src/quotes.js'
import { SHARE_CARD_HEIGHT, SHARE_CARD_WIDTH, SHARE_QR_BOX, drawShareCard, fitQuoteText, loadShareImage, wrapText } from '../src/shareCard.js'
import { MINI_PROGRAM_CODE_URL } from '../src/miniProgram.js'
import { SUPPORT_QR_DATA_URL } from '../src/supportQr.js'
import { en, zh } from '../src/locales.js'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function record(date, sleepMinutes = null, factors = [], extra = {}) {
  return {
    date,
    bedtime: '23:00',
    waketime: '07:00',
    sleepMinutes,
    state: 'steady',
    factors,
    sleepLog: '',
    dreamLog: '',
    note: '',
    createdAt: 1,
    updatedAt: 1,
    ...extra,
  }
}

function stateWith(records) {
  const state = M.emptyState()
  for (const item of records) state.records[item.date] = item
  return state
}

test('local date arithmetic treats weeks as Monday-first', () => {
  assert.equal(M.weekStartOf('2026-12-19'), '2026-12-14')
  assert.equal(M.weekStartOf('2026-12-20'), '2026-12-14')
  assert.equal(M.weekStartOf('2026-12-14'), '2026-12-14')
  assert.equal(M.weekStartOf('2027-01-01'), '2026-12-28')
  assert.equal(M.addDays('2026-12-31', 1), '2027-01-01')
  assert.equal(M.addDays('2027-01-01', -1), '2026-12-31')
  assert.equal(M.weekdayIndex('2026-12-19'), 5)
  assert.equal(M.weekdayIndex('2026-12-20'), 6)
  assert.equal(M.weekdayIndex('2026-12-14'), 0)
  assert.equal(M.isValidISODate('2026-02-30'), false)
  assert.equal(M.isValidISODate('2026-02-28'), true)
  assert.equal(M.isValidTime('23:59'), true)
  assert.equal(M.isValidTime('24:00'), false)
  assert.ok(M.isoWeekNumber('2026-12-14') >= 1 && M.isoWeekNumber('2026-12-14') <= 53)
  assert.deepEqual(M.nightWindow('23:00', '07:00'), { crossesMidnight: true, durationMinutes: 480 })
  assert.deepEqual(M.nightWindow('01:00', '08:00'), { crossesMidnight: false, durationMinutes: 420 })
  assert.equal(M.nightWindow('07:00', '07:00').durationMinutes, 0)
  assert.equal(M.nightWindow('bad', '07:00'), null)
})

test('cycles are actual sleep minutes ÷ 90 and summary excludes missing durations', () => {
  const state = stateWith([
    record('2026-12-14', 405),
    record('2026-12-15', 450),
    record('2026-12-16', null),
    record('2026-12-20', 360),
  ])
  const week = M.weekSummary(state, '2026-12-16')
  assert.equal(week.weekStart, '2026-12-14')
  assert.equal(week.weekEnd, '2026-12-20')
  assert.equal(week.records.length, 4)
  assert.equal(week.stats.recordDays, 4)
  assert.equal(week.stats.cycleDays, 3)
  assert.equal(week.stats.totalMinutes, 1215)
  assert.ok(Math.abs(week.stats.totalCycles - 13.5) < 1e-6)
  assert.ok(Math.abs(week.stats.averageCycles - 4.5) < 1e-6)
  assert.equal(week.stats.target, 35)
  assert.deepEqual(M.WEEKLY_PROGRESS_MARKS, [30, 35])
  assert.equal(M.WEEKLY_PROGRESS_HEADROOM_CYCLES, 5)
  assert.equal(M.weeklyProgressMax(0), 40)
  assert.equal(M.weeklyProgressMax(34.5), 40)
  assert.equal(M.weeklyProgressMax(35), 40)
  assert.equal(M.weeklyProgressMax(35.5), 40)
  assert.equal(M.weeklyProgressMax(40), 40)
  assert.equal(M.weeklyProgressMax(41), 45)
  assert.equal(M.weeklyProgressMax(75), 75)
  assert.equal(M.weeklyProgressMax(Infinity), 40)
  assert.ok(Math.abs(week.stats.gap - 21.5) < 1e-6)
  assert.equal(week.stats.met, false)
  assert.equal(M.cycleOf(record('2026-12-14', null)), null)
  assert.equal(M.cycleOf(record('2026-12-14', 450)), 5)

  const empty = M.weekSummary(state, '2026-12-21')
  assert.equal(empty.stats.recordDays, 0)
  assert.equal(empty.stats.cycleDays, 0)
  assert.equal(empty.stats.averageCycles, null)
  assert.equal(empty.stats.totalCycles, 0)

  const met = M.summarizeRecords([record('2026-12-14', 450), record('2026-12-15', 450), record('2026-12-16', 360), record('2026-12-17', 900), record('2026-12-18', 540), record('2026-12-19', 450), record('2026-12-20', 900)], 35)
  assert.equal(met.met, true)
  assert.ok(met.surplus > 0)
  assert.equal(met.progressPercent, 100)
})

test('sleep cycles default from the in-bed window and settle on the half-cycle grid', () => {
  assert.equal(M.defaultSleepCycles('23:00', '07:00'), 5.5)
  assert.equal(M.defaultSleepCycles('01:00', '08:00'), 4.5)
  assert.equal(M.defaultSleepCycles('23:00', '23:20'), 0.5)
  assert.equal(M.defaultSleepCycles('07:00', '07:00'), null)
  assert.equal(M.defaultSleepCycles('bad', '07:00'), null)
  assert.equal(M.maxSleepCyclesForWindow('23:00', '07:00'), 5.5)
  assert.equal(M.maxSleepCyclesForWindow('23:00', '07:30'), 6)
  assert.equal(M.maxSleepCyclesForWindow('07:00', '07:00'), null)
  assert.equal(M.normalizeSleepMinutes(420), 405)
  assert.equal(M.normalizeSleepMinutes(480), 495)
  assert.equal(M.normalizeSleepMinutes(30), 45)
  assert.equal(M.normalizeSleepMinutes(1440), 1440)
  assert.equal(M.normalizeSleepMinutes(0), null)
  assert.equal(M.normalizeSleepMinutes(Number.NaN), null)
  const clean = M.sanitizeState({
    version: 1,
    records: { '2026-12-19': record('2026-12-19', 480) },
    reviews: {},
    quotes: {},
  })
  assert.equal(clean.records['2026-12-19'].sleepMinutes, 495)
  assert.equal(M.cycleOf(clean.records['2026-12-19']), 5.5)
})

test('stage blocks are fixed contiguous three-week Monday blocks', () => {
  const stage = M.stageForWeek('2026-12-19')
  assert.equal(M.weekStartOf(stage.start), stage.start)
  assert.equal(stage.weeks.length, 3)
  assert.equal(stage.weeks[0], stage.start)
  assert.equal(stage.weeks[1], M.addDays(stage.start, 7))
  assert.equal(stage.weeks[2], M.addDays(stage.start, 14))
  assert.equal(stage.end, M.addDays(stage.start, 20))
  assert.ok(stage.weeks.includes('2026-12-14'))
  assert.equal(M.stageForWeek(stage.weeks[2]).start, stage.start)
  const next = M.stageForWeek(M.addDays(stage.end, 1))
  assert.equal(next.start, M.addDays(stage.start, 21))
  const previous = M.stageForWeek(M.addDays(stage.start, -1))
  assert.equal(previous.end, M.addDays(stage.start, -1))

  const state = stateWith([
    record('2026-12-14', 450),
    record('2026-12-20', 360),
    record(M.addDays(stage.start, 9), 540),
    record(M.addDays(stage.start, -1), 540),
  ])
  const summary = M.stageSummary(state, '2026-12-19')
  assert.equal(summary.records.length, 3)
  assert.equal(summary.stats.recordDays, 3)
  assert.equal(summary.stats.cycleDays, 3)
  assert.equal(summary.stats.target, 105)
  assert.equal(summary.weeks.length, 3)
  assert.equal(summary.reviewedWeeks, 0)
})

test('stage report waits until records cover at least two weeks', () => {
  const stage = M.stageForWeek('2026-12-19')
  const oneWeek = M.stageSummary(stateWith([
    record(stage.start, 450),
    record(M.addDays(stage.start, 4), 450),
  ]), '2026-12-19')
  assert.equal(oneWeek.recordedWeeks, 1)
  assert.equal(M.stageReportReady(oneWeek), false)

  const twoWeeks = M.stageSummary(stateWith([
    record(stage.start, 450),
    record(M.addDays(stage.start, 8), 360),
  ]), '2026-12-19')
  assert.equal(twoWeeks.recordedWeeks, 2)
  assert.equal(M.stageReportReady(twoWeeks), true)

  const empty = M.stageSummary(M.emptyState(), '2026-12-19')
  assert.equal(empty.recordedWeeks, 0)
  assert.equal(M.stageReportReady(empty), false)
  assert.equal(M.stageReportReady(null), false)
})

test('factor analysis classifies only at the declared sample and difference thresholds', () => {
  const dates = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06']
  const records = [
    record(dates[0], 540, ['favorable', 'all', 'rare']),
    record(dates[1], 540, ['favorable', 'all']),
    record(dates[2], 540, ['favorable', 'all']),
    record(dates[3], 360, ['unfavorable', 'all']),
    record(dates[4], 360, ['unfavorable', 'all']),
    record(dates[5], 360, ['unfavorable', 'all']),
    record('2026-12-07', null, ['favorable']),
  ]
  const analysis = M.analyzeFactors(records)
  assert.equal(analysis.totalNights, 6)
  assert.equal(analysis.hasEnoughNights, true)
  assert.equal(analysis.favorable.length, 1)
  assert.equal(analysis.favorable[0].key, 'favorable')
  assert.equal(analysis.unfavorable.length, 1)
  assert.equal(analysis.unfavorable[0].key, 'unfavorable')
  assert.equal(analysis.favorable[0].withAvg, 6)
  assert.equal(analysis.favorable[0].withoutAvg, 4)
  assert.equal(analysis.favorable[0].diff, 2)
  assert.equal(analysis.unfavorable[0].diff, -2)
  assert.ok(analysis.insufficient.some(item => item.key === 'all'))
  assert.ok(analysis.insufficient.some(item => item.key === 'rare'))

  const same = M.analyzeFactors(dates.map((date, index) => record(date, 450, index < 3 ? ['steadyFactor'] : [])))
  assert.equal(same.unclear.length, 1)
  assert.equal(same.unclear[0].key, 'steadyFactor')
  assert.equal(same.unclear[0].status, 'unclear')
  assert.equal(same.unclear[0].diff, 0)

  const short = M.analyzeFactors(dates.slice(0, 5).map((date, index) => record(date, index < 2 ? 540 : 360, index < 2 ? ['early'] : [])))
  assert.equal(short.hasEnoughNights, false)
  assert.equal(short.items.every(item => item.status === 'insufficient'), true)

  const onlyWith = M.analyzeFactors(dates.map(date => record(date, 450, ['always'])))
  assert.equal(onlyWith.insufficient[0].key, 'always')
  assert.equal(onlyWith.insufficient[0].withoutN, 0)

  const withLegacyFlag = M.analyzeFactors([
    ...records,
    { ...record('2026-12-08', 900, ['favorable']), factorsReviewed: false },
    { ...record('2026-12-09', 90, []), factorsReviewed: false },
  ])
  assert.equal(withLegacyFlag.totalNights, 8)
  assert.equal(withLegacyFlag.unreviewedNights, undefined)
  assert.equal(withLegacyFlag.favorable[0].diff, 3.75)
})

test('points reward records and reviews only, without a mutable ledger', () => {
  const state = stateWith([record('2026-12-14', 450), record('2026-12-15', null)])
  state.reviews[M.weekReviewKey('2026-12-14')] = { note: 'one', doneAt: 10 }
  state.reviews[M.stageReviewKey('2026-12-14')] = { note: '', doneAt: 20 }
  state.reviews['unrelated:key'] = { note: 'ignored', doneAt: 30 }
  const points = M.pointsSummary(state)
  assert.deepEqual(points, {
    recordCount: 2,
    weekReviewCount: 1,
    stageReviewCount: 1,
    recordPoints: 20,
    weekReviewPoints: 20,
    stageReviewPoints: 30,
    total: 70,
  })
  state.reviews[M.weekReviewKey('2026-12-14')] = { note: 'edited', doneAt: 11 }
  assert.equal(M.pointsSummary(state).total, 70)
  delete state.records['2026-12-15']
  assert.equal(M.pointsSummary(state).total, 60)
})

test('stored state is sanitized without turning damaged values into cycles', () => {
  assert.deepEqual(M.sanitizeState(null), M.emptyState())
  const current = {
    version: 1,
    records: {
      '2026-12-19': record('2026-12-19', 420, ['screens', 'custom:hot bath'], {
        sleepLog: '  slept in two parts  ',
        dreamLog: 'flying over a quiet lake',
        note: 'ok',
      }),
      '2026-12-18': { ...record('2026-12-18', 420), bedtime: 'nope' },
      'not-a-date': record('2026-12-17', 420),
      '2026-12-16': {
        ...record('2026-12-16', 9999),
        factors: ['screens', 'screens'],
        sleepLog: 'x'.repeat(600),
        dreamLog: 'd'.repeat(501),
      },
    },
    reviews: {
      'week:2026-12-14': { note: '  good  ', doneAt: 123 },
      'what:ever': { note: 'ignore', doneAt: 1 },
    },
    quotes: { '2026-12-19': 'zhouyi-qian', 'bad': 'zhouyi-qian' },
  }
  const clean = M.sanitizeState(current)
  assert.deepEqual(Object.keys(clean.records).sort(), ['2026-12-16', '2026-12-19'])
  assert.equal(clean.records['2026-12-16'].sleepMinutes, null)
  assert.deepEqual(clean.records['2026-12-16'].factors, ['screens'])
  assert.equal(clean.records['2026-12-16'].sleepLog.length, M.MAX_LOG_LENGTH)
  assert.equal(clean.records['2026-12-16'].dreamLog.length, M.MAX_LOG_LENGTH)
  assert.equal(clean.records['2026-12-16'].dreamLog, 'd'.repeat(500))
  assert.equal(clean.records['2026-12-19'].sleepMinutes, 405)
  assert.equal(clean.records['2026-12-19'].sleepLog, '  slept in two parts  ')
  assert.equal(clean.records['2026-12-19'].dreamLog, 'flying over a quiet lake')
  assert.equal('factorsReviewed' in clean.records['2026-12-19'], false)
  const withoutLogs = M.sanitizeState({ version: 1, records: { '2026-12-19': record('2026-12-19', 450) } })
  assert.equal(withoutLogs.records['2026-12-19'].sleepLog, '')
  assert.equal(withoutLogs.records['2026-12-19'].dreamLog, '')
  assert.deepEqual(Object.keys(clean.reviews), ['week:2026-12-14'])
  assert.equal(clean.reviews['week:2026-12-14'].note, '  good  ')
  assert.equal(clean.quotes['2026-12-19'], 'zhouyi-qian')
  assert.equal(clean.quotes.bad, undefined)
  const roundTrip = M.sanitizeState(JSON.parse(JSON.stringify(clean)))
  assert.deepEqual(roundTrip, clean)
})

test('quote list has unique ids, explicit sources, and random selection without repeats', () => {
  assert.equal(new Set(QUOTES.map(quote => quote.id)).size, QUOTES.length)
  assert.ok(QUOTES.length >= 40)
  for (const quote of QUOTES) {
    assert.ok(quote.text.trim().length > 0)
    assert.ok(quote.source.trim().length > 0)
    assert.ok(quote.kind === 'energy' || quote.kind === 'awareness')
    if (quote.url) assert.ok(quote.url.startsWith('https://'))
  }
  assert.ok(MORNING_QUOTES.length >= 24)
  assert.ok(MORNING_QUOTES.every(quote => quote.morning === true))
  for (const collection of ['mindful', 'frequency', 'original']) {
    assert.ok(MORNING_QUOTES.some(quote => quoteCollection(quote) === collection), `missing morning collection ${collection}`)
  }
  const secondhandFrequency = MORNING_QUOTES.filter(quote => quoteCollection(quote) === 'frequency')
  assert.ok(secondhandFrequency.length >= 13)
  assert.ok(secondhandFrequency.every(quote => quote.source.includes('二手') && quote.source.includes('非逐字稿')), 'frequency quotes disclose secondhand, non-verbatim provenance')
  assert.equal(pickQuote({}, () => 0).id, MORNING_QUOTES[0].id)
  assert.equal(pickQuote({}, () => 0.999999).id, MORNING_QUOTES[MORNING_QUOTES.length - 1].id)
  assert.equal(pickQuote({ '2026-12-01': MORNING_QUOTES[0].id }, () => 0).id, MORNING_QUOTES[1].id)
  const allUsed = Object.fromEntries(MORNING_QUOTES.map((quote, index) => [`d${index}`, quote.id]))
  const fallbackPick = pickQuote(allUsed, () => 0.5)
  assert.ok(MORNING_QUOTES.some(quote => quote.id === fallbackPick.id))
  assert.equal(quoteById(MORNING_QUOTES[2].id).id, MORNING_QUOTES[2].id)
  assert.equal(quoteById('missing'), null)
  const state = stateWith([record('2026-12-19', 450)])
  state.quotes['2026-12-19'] = MORNING_QUOTES[3].id
  assert.equal(M.latestQuoteDate(state), '2026-12-19')
  const quoteOnly = M.emptyState()
  quoteOnly.quotes['2026-12-19'] = MORNING_QUOTES[3].id
  assert.equal(M.latestQuoteDate(quoteOnly), null)
})

test('the top date card rotates 30 original tune-in lines by local date', () => {
  assert.equal(DAILY_TUNING_LINES.length, 30)
  assert.equal(new Set(DAILY_TUNING_LINES).size, DAILY_TUNING_LINES.length)
  for (const line of DAILY_TUNING_LINES) {
    assert.equal(line, line.trim())
    assert.ok(line.length >= 14 && line.length <= 24, `tune-in line is a readable one-breath length: ${line}`)
  }
  assert.equal(dailyTuningLine('2026-12-20'), dailyTuningLine('2026-12-20'))
  const cycle = Array.from({ length: DAILY_TUNING_LINES.length }, (_, offset) => dailyTuningLine(M.addDays('2026-12-20', offset)))
  assert.equal(new Set(cycle).size, DAILY_TUNING_LINES.length)
  for (let index = 0; index < cycle.length - 1; index += 1) {
    assert.notEqual(cycle[index], cycle[index + 1], 'consecutive days should not repeat a line')
  }
  assert.equal(dailyTuningLine(M.addDays('2026-12-20', DAILY_TUNING_LINES.length)), cycle[0])
  assert.equal(dailyTuningLine('not-a-date'), DAILY_TUNING_LINES[0])
  assert.equal(dailyTuningLine('2026-02-30'), DAILY_TUNING_LINES[0])
})

test('share cards wrap by measured width, shrink long quotes, and draw to a canvas', () => {
  assert.equal(SHARE_CARD_WIDTH, 1080)
  assert.equal(SHARE_CARD_HEIGHT, 1440)
  assert.ok(SHARE_QR_BOX.x + SHARE_QR_BOX.size <= SHARE_CARD_WIDTH)
  assert.ok(SHARE_QR_BOX.y + SHARE_QR_BOX.size <= SHARE_CARD_HEIGHT)
  assert.deepEqual(
    wrapText('今天 很好\n\n继续呼吸', 40, value => Array.from(value).length * 10),
    ['今天 很', '好', '', '继续呼吸'],
  )
  assert.deepEqual(
    wrapText('一二三。', 30, value => Array.from(value).length * 10),
    ['一二', '三。'],
  )
  const ctx = {
    font: '',
    measureText(value) {
      const size = Number(/(\d+)px/.exec(this.font)?.[1] ?? 16)
      return { width: Array.from(value).length * size }
    },
  }
  const fitted = fitQuoteText(ctx, '一'.repeat(28), { maxWidth: 200, maxHeight: 200, maxSize: 40, minSize: 20, step: 4 })
  assert.ok(fitted.size < 40)
  assert.ok(fitted.lines.length * fitted.lineHeight <= 200)
  const tidy = fitQuoteText(ctx, '一二三四五。', { maxWidth: 150, maxHeight: 200, maxSize: 30, minSize: 20, step: 4 })
  assert.ok(tidy.size < 30)
  assert.deepEqual(tidy.lines, ['一二三四五。'])

  const gradient = { addColorStop() {} }
  const drawnText = []
  const drawnImages = []
  const canvasContext = new Proxy({
    measureText(value) { return { width: Array.from(value).length * 40 } },
    createLinearGradient() { return gradient },
    createRadialGradient() { return gradient },
    fillText(value) { drawnText.push(value) },
    drawImage(image) { drawnImages.push(image) },
  }, {
    get(target, property) {
      return property in target ? target[property] : () => {}
    },
    set(target, property, value) {
      target[property] = value
      return true
    },
  })
  const canvas = { width: 0, height: 0, getContext: () => canvasContext }
  const result = drawShareCard(canvas, {
    quote: { text: '新的一天，不必从满分开始。', source: '睡眠疗愈原创' },
    dateText: '12月19日',
    weekdayText: '星期六',
    yearText: '2026',
    brand: '睡眠疗愈 · 今日调频',
    tagline: '今天，从这一句开始。',
    miniProgram: {
      image: null,
      label: '小程序码',
      placeholder: '占位',
      placeholderHint: '小程序码待接入',
      caption: '微信扫码',
    },
  })
  assert.equal(result, canvas)
  assert.equal(canvas.width, 1080)
  assert.equal(canvas.height, 1440)
  assert.ok(drawnText.includes('小程序码'))
  assert.ok(drawnText.includes('占位'))
  assert.ok(drawnText.includes('小程序码待接入'))
  assert.equal(drawnImages.length, 0)

  const codeImage = { width: 100, height: 100 }
  drawShareCard(canvas, {
    quote: { text: '新的一天，不必从满分开始。', source: '睡眠疗愈原创' },
    dateText: '12月19日',
    weekdayText: '星期六',
    yearText: '2026',
    brand: '睡眠疗愈 · 晨间一句',
    tagline: '今天，从这一句开始。',
    miniProgram: { image: codeImage, label: '小程序码', caption: '微信扫码' },
  })
  assert.equal(drawnImages.length, 1)
  assert.equal(drawnImages[0], codeImage)
})

test('the mini-program code hook loads an image and rejects a missing or failed one', async () => {
  const previousImage = globalThis.Image
  try {
    class GoodImage {
      set src(value) {
        this._src = value
        queueMicrotask(() => this.onload?.())
      }

      get src() { return this._src }
    }
    globalThis.Image = GoodImage
    const loaded = await loadShareImage('https://example.test/code.png')
    assert.equal(loaded.src, 'https://example.test/code.png')
    await assert.rejects(loadShareImage(''), /Missing share image URL/)

    class FailingImage {
      set src(value) {
        void value
        queueMicrotask(() => this.onerror?.())
      }
    }
    globalThis.Image = FailingImage
    await assert.rejects(loadShareImage('https://example.test/missing.png'), /failed to load/)
  } finally {
    globalThis.Image = previousImage
  }
})

test('the share card carries a real embedded personal-WeChat QR, not a placeholder', () => {
  assert.match(MINI_PROGRAM_CODE_URL, /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/)
  const png = Buffer.from(MINI_PROGRAM_CODE_URL.split(',')[1], 'base64')
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10])
  assert.ok(png.length > 1000)
  assert.match(zh['share.qrCaption'], /睡眠/)
  assert.match(zh['share.qrCaption'], /进群/)
  assert.match(zh['share.qrLabel'], /微信/)
  assert.doesNotMatch(zh['share.qrCaption'], /小程序/)
})

test('the support QR is an embedded WeChat Pay image, not a placeholder', () => {
  assert.match(SUPPORT_QR_DATA_URL, /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/)
  const webp = Buffer.from(SUPPORT_QR_DATA_URL.split(',')[1], 'base64')
  assert.equal(webp.subarray(0, 4).toString(), 'RIFF')
  assert.equal(webp.subarray(8, 12).toString(), 'WEBP')
  assert.ok(webp.length > 10000)
})

test('the footer exposes feedback and voluntary support entries', () => {
  const source = fs.readFileSync(path.join(packageRoot, 'src/app.jsx'), 'utf8')
  const css = fs.readFileSync(path.join(packageRoot, 'src/styles.css'), 'utf8')

  assert.match(source, /const FEEDBACK_URL = 'https:\/\/my\.feishu\.cn\/share\/base\/form\/shrcnq2oHo6vMJ3QStf7omevxxh'/)
  assert.match(source, /href=\{FEEDBACK_URL\}/)
  assert.match(source, /target="_blank"/)
  assert.match(source, /rel="noopener noreferrer"/)
  assert.match(source, /t\('footer\.feedback'\)/)
  assert.match(source, /t\('footer\.support'\)/)
  assert.match(source, /function SupportDialog/)
  assert.match(source, /SUPPORT_QR_DATA_URL/)
  assert.match(source, /setDialog\(\{ type: 'support' \}\)/)
  assert.match(source, /dialog\?\.type === 'support'/)
  assert.match(css, /\.sc-footerLinks \{/)
  assert.match(css, /\.sc-footerLink \{/)
  assert.match(css, /\.sc-supportQr \{/)
  assert.equal(zh['footer.feedback'], '反馈与建议')
  assert.equal(zh['footer.support'], '支持作者')
  assert.equal(en['footer.feedback'], 'Feedback & suggestions')
  assert.equal(en['footer.support'], 'Support the author')
})

test('both locale dictionaries have identical keys and cover state/factor/kind keys', () => {
  assert.deepEqual(Object.keys(en).sort(), Object.keys(zh).sort())
  for (const id of M.STATE_IDS) {
    assert.ok(en[`state.${id}`], `missing en state.${id}`)
    assert.ok(zh[`state.${id}`], `missing zh state.${id}`)
  }
  for (const id of M.FACTOR_IDS) {
    assert.ok(en[`factor.${id}`], `missing en factor.${id}`)
    assert.ok(zh[`factor.${id}`], `missing zh factor.${id}`)
  }
  for (const kind of new Set(QUOTES.map(quote => quote.kind))) {
    assert.ok(en[`quote.kind.${kind}`])
    assert.ok(zh[`quote.kind.${kind}`])
  }
  for (const collection of ['mindful', 'frequency', 'original', 'classic']) {
    assert.ok(en[`quote.collection.${collection}`])
    assert.ok(zh[`quote.collection.${collection}`])
  }
  for (const key of ['weekday.mon', 'weekday.sun', 'report.week.title', 'report.weekCount', 'report.stage.title', 'report.stageCount', 'factor.correlation', 'form.dateFuture', 'stage.gap', 'stage.earlyTitle', 'stage.earlyBody', 'today.eyebrow', 'today.tuneLabel', 'share.title', 'quote.openAria', 'form.sleepRecalc', 'records.sleepHours', 'records.detailsShow', 'records.detailsHide']) {
    assert.ok(en[key], `missing en ${key}`)
    assert.ok(zh[key], `missing zh ${key}`)
  }
  assert.equal(zh['report.week.title'], '本周小结')
  assert.equal(en['report.week.title'], 'Weekly summary')
  assert.equal(zh['records.detailsShow'], '展开详情')
  assert.equal(zh['records.detailsHide'], '收起详情')
  assert.equal(en['records.detailsShow'], 'Show details')
  assert.equal(en['records.detailsHide'], 'Hide details')
  assert.equal(zh['quote.openAria'], '打开晨间彩蛋')
  assert.equal(en['quote.openAria'], 'Open morning note')
  assert.equal(zh['quote.afterSaveBody'], undefined)
  assert.equal(zh['quote.morningHint'], undefined)
  assert.equal(en['quote.afterSaveBody'], undefined)
  assert.equal(en['quote.morningHint'], undefined)
  assert.equal(zh['panel.title'], '睡眠疗愈')
  assert.equal(en['panel.title'], 'Sleep Tracking and Healing')
  assert.equal(zh['share.cardBrand'], '睡眠疗愈 · 晨间一句')
  assert.equal(en['share.cardBrand'], 'Sleep Tracking and Healing · Morning Note')
  assert.ok(!zh['footer.disclaimer'].includes('睡眠周期'))
  assert.ok(!en['footer.disclaimer'].includes('Sleep cycles'))
  assert.ok(!Object.values(zh).some(value => typeof value === 'string' && value.includes('周报')))
  const source = fs.readFileSync(path.join(packageRoot, 'src/app.jsx'), 'utf8')
  for (const match of source.matchAll(/\bt\('([^'\n]+)'/g)) {
    // The standalone web build supplies `web.*` copy through web/src/webCopy.js.
    if (match[1].startsWith('web.')) continue
    assert.ok(en[match[1]], `missing en UI key ${match[1]}`)
    assert.ok(zh[match[1]], `missing zh UI key ${match[1]}`)
  }
})

test('morning note opens from the egg icon in the Today card', () => {
  const source = fs.readFileSync(path.join(packageRoot, 'src/app.jsx'), 'utf8')
  const css = fs.readFileSync(path.join(packageRoot, 'src/styles.css'), 'utf8')

  assert.match(source, /quoteSourceLabel\(quote\)/)
  assert.doesNotMatch(source, /quote\.afterSaveBody|quote\.morningHint/)
  assert.doesNotMatch(css, /\.sc-quoteMorning\s*\{/)
  assert.match(source, /className="sc-todayEggBtn"/)
  assert.match(source, /aria-label=\{t\('quote\.openAria'\)\}/)
  assert.match(source, /if \(name === 'egg'\).*M8\.6 9\.7l2\.1-1\.1/)
  assert.match(source, /M19\.6 \.8l1 3 3 1/)
  assert.doesNotMatch(source, /M8\.1 11\.5l2\.8 2\.2/)
  assert.match(source, /titleKey: 'quote\.cardTitle'/)
  assert.match(source, /titleKey=\{dialog\.titleKey\}/)
  assert.doesNotMatch(source, /function QuoteDialog\(/)
  assert.doesNotMatch(source, /dialog\?\.type === 'quote'/)
  assert.doesNotMatch(source, /quote\.afterSaveTitle|quote\.share|share\.subtitle|share\.imageHint/)
  assert.doesNotMatch(source, /function QuoteCard\(/)
  assert.doesNotMatch(source, /function QuoteEmpty\(/)
  assert.doesNotMatch(css, /\.sc-quoteCard\s*\{/)
  assert.match(css, /\.sc-todayEggBtn \{[\s\S]*?position: absolute;/)
})

test('the first record opens the share card directly and saving is the primary action', () => {
  const source = fs.readFileSync(path.join(packageRoot, 'src/app.jsx'), 'utf8')
  const save = source.slice(source.indexOf('function saveRecord(data)'), source.indexOf('function deleteRecord(date)'))
  assert.match(save, /if \(reward\) \{[\s\S]*?type: 'share'[\s\S]*?titleKey: 'quote\.cardTitle'/)
  assert.doesNotMatch(save, /type: 'quote'/)

  const share = source.slice(source.indexOf('function ShareDialog('), source.indexOf('function SupportDialog('))
  assert.match(share, /className="sc-btn" onClick=\{handleCopy\}/)
  assert.match(share, /className="sc-btn sc-btnPrimary" onClick=\{handleSaveImage\}/)
  assert.ok(share.indexOf('onClick={handleCopy}') < share.indexOf('onClick={handleSaveImage}'))
  assert.doesNotMatch(share, /share\.subtitle|share\.imageHint|sc-shareHint|sc-dialogActions|action\.close/)
})

test('share attribution keeps only the creator and book title', () => {
  assert.equal(quoteSourceLabel({ source: '李欣频分享｜二手读者笔记（简书，非逐字稿）' }), '李欣频')
  assert.equal(quoteSourceLabel({ source: '李欣频 2015 演讲｜二手笔记（笔记侠整理，非逐字稿）' }), '李欣频')
  assert.equal(quoteSourceLabel({ source: '一行禅师晨起偈｜梅村（本站译）' }), '一行禅师')
  assert.equal(quoteSourceLabel({ source: '乔·卡巴金《正念：此刻是一枝花》｜机械工业出版社，2015' }), '乔·卡巴金《正念：此刻是一枝花》')
  assert.equal(quoteSourceLabel({ source: '塞涅卡《致卢西利乌斯道德书简》第 13 封（Richard Mott Gummere 英译，本站中译）' }), '塞涅卡《致卢西利乌斯道德书简》')
  assert.equal(quoteSourceLabel({ source: '马可·奥勒留《沉思录》第七卷 §8（George Long 英译，本站中译）' }), '马可·奥勒留《沉思录》')
  assert.equal(quoteSourceLabel({ source: '《老子》第二十三章' }), '《老子》')
  assert.equal(quoteSourceLabel({ source: '《礼记·杂记下》' }), '《礼记·杂记下》')
  assert.equal(quoteSourceLabel({ source: '睡眠疗愈原创' }), '睡眠疗愈原创')
  assert.equal(quoteSourceLabel(null), '')
  assert.ok(QUOTES.every(quote => {
    const label = quoteSourceLabel(quote)
    return label.length > 0 && !label.includes('｜') && !/(二手|非逐字稿|可能非逐字稿|演讲|分享|晨起偈|第 13 封|第七卷)/.test(label)
  }))
})

test('the deep-green theme is scoped to the plugin in light and dark appearances', () => {
  const css = fs.readFileSync(path.join(packageRoot, 'src/styles.css'), 'utf8')
  const lightRule = css.match(/^\.sc-page \{([\s\S]*?)\n\}/m)?.[1] ?? ''
  const darkRule = css.match(/^body\[data-ds-dark-theme\] \.sc-page \{([\s\S]*?)\n\}/m)?.[1] ?? ''

  assert.match(lightRule, /color-scheme: light;/)
  assert.match(lightRule, /--dsw-alias-bg-base: #faf8f3;/)
  assert.match(lightRule, /--dsw-alias-bg-layer-1: #fffdf8;/)
  assert.match(lightRule, /--dsw-alias-bg-layer-2: #f4f0e7;/)
  assert.match(lightRule, /--dsw-alias-bg-overlay: #fffdf8;/)
  assert.match(lightRule, /--dsw-alias-brand-primary: #276449;/)
  assert.match(lightRule, /--dsw-alias-label-primary: #24362d;/)
  assert.match(lightRule, /--dsw-alias-label-secondary: #666d63;/)

  assert.match(darkRule, /color-scheme: dark;/)
  assert.match(darkRule, /--dsw-alias-bg-base: #0f1714;/)
  assert.match(darkRule, /--dsw-alias-bg-layer-1: #16221d;/)
  assert.match(darkRule, /--dsw-alias-bg-layer-2: #1d2e27;/)
  assert.match(darkRule, /--dsw-alias-bg-overlay: #17241f;/)
  assert.match(darkRule, /--dsw-alias-brand-primary: #82c2a0;/)
  assert.match(darkRule, /--dsw-alias-label-primary: #e7f1eb;/)
  assert.match(darkRule, /--dsw-alias-label-secondary: #a2b6aa;/)

  assert.ok(!/:root\s*\{[^}]*--dsw-alias-brand-primary/s.test(css), 'theme must not leak onto the host root')
  assert.equal(css.match(/--dsw-alias-brand-primary: #276449;/g)?.length ?? 0, 1)
})

test('manifest, patch and resources keep the reserved package identity', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'))
  assert.equal(manifest.name, '@dsh-local/view-5eab93de-0087-4b04-b20e-8ae616200e0b')
  assert.equal(manifest.version, '1.1.0')
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(manifest.dsh.client.platform, 'web')
  assert.equal(manifest.exports['./client'], './client.js')
  assert.ok(manifest.files.includes('client.js'))
  assert.ok(manifest.files.includes('cordis.patch.yml'))
  assert.ok(fs.existsSync(path.join(packageRoot, manifest.exports['./client'])))
  assert.ok(fs.existsSync(path.join(packageRoot, manifest.exports['.'])))
  assert.ok(fs.existsSync(path.join(packageRoot, manifest.exports['./icon'])))
  const patch = fs.readFileSync(path.join(packageRoot, manifest.dsh.bundle.patch), 'utf8')
  assert.ok(patch.includes(`- id: '${manifest.name}:sleep-cycle'`))
  assert.ok(patch.includes(`name: '${manifest.name}'`))
  for (const locale of ['en', 'zh']) {
    const data = JSON.parse(fs.readFileSync(path.join(packageRoot, 'locale', `${locale}.json`), 'utf8'))
    assert.ok(data.meta.title)
    assert.ok(data.meta.description)
    assert.equal(data.meta.title, locale === 'zh' ? '睡眠疗愈' : 'Sleep Tracking and Healing')
  }
  const icon = fs.readFileSync(path.join(packageRoot, 'icon.svg'), 'utf8')
  assert.ok(icon.startsWith('<svg'))
  assert.ok(!/<script|<style|onload=|foreignObject/i.test(icon))
})
