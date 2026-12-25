import test from 'node:test'
import assert from 'node:assert/strict'
import { CYCLE_MINUTES } from '../src/model.js'
import { normalizeQuickText, parseRecordText } from '../src/quickFill.js'

const CAMP_SAMPLE = `【 睡眠数据
   - 昨晚入睡时间：22:30
   - 今早起床时间：06:57
   - 睡眠周期：6个

2. 睡眠记录
今天自然醒的状态和以往 8 点醒时的感觉是一样的，我知道这应该是休息好了。
起来后看了会儿书。
3. 当下觉察
赛季结束了，我看了一个多月哈登的球，今天终于是输了，然后结束了。
其实这一路赢下了 8 场季后赛，没能赢下第三轮。从 5 月 1 号到现在，一直时刻关注着哈登的比赛和季后赛进展的。但今天这一切都结束了。这样也好，就可以用平常心去关注剩下的赛事了。
平常心地回到生活。】`

test('parses the sleep-camp check-in layout into the right fields', () => {
  const parsed = parseRecordText(CAMP_SAMPLE)

  assert.equal(parsed.bedtime, '22:30')
  assert.equal(parsed.waketime, '06:57')
  assert.equal(parsed.sleepMinutes, 6 * CYCLE_MINUTES)
  assert.equal(parsed.state, 'energized')
  assert.match(parsed.sleepLog, /^今天自然醒的状态/)
  assert.match(parsed.sleepLog, /起来后看了会儿书。$/)
  assert.match(parsed.note, /^赛季结束了/)
  assert.match(parsed.note, /平常心地回到生活。$/)
  assert.equal(parsed.dreamLog, undefined)
  assert.equal(parsed.successLog, undefined)
  assert.equal(parsed.gratitudeLog, undefined)
  assert.equal(parsed.factors, undefined)
  assert.ok(!parsed.sleepLog.includes('当下觉察'))
})

test('parses a single-line dictation with inline section headings', () => {
  const text = '睡眠数据 昨晚十一点半睡 今早六点五十七醒 睡眠周期六个 睡前刷手机喝了咖啡 '
    + '睡眠记录 今天醒来觉得精力不错。 梦境记录 梦到在海边散步。 '
    + '成功日记 今天完成了报告。 感恩日记 感谢朋友陪我聊天。 当下觉察 今天心情平静。'

  assert.deepEqual(parseRecordText(text), {
    bedtime: '23:30',
    waketime: '06:57',
    sleepMinutes: 6 * CYCLE_MINUTES,
    state: 'energized',
    factors: ['caffeine', 'screens'],
    sleepLog: '今天醒来觉得精力不错。',
    dreamLog: '梦到在海边散步。',
    successLog: '今天完成了报告。',
    gratitudeLog: '感谢朋友陪我聊天。',
    note: '今天心情平静。',
  })
})

test('handles colon headings, Chinese clock times, and diary-only text', () => {
  const full = parseRecordText('睡眠数据：入睡 22:30，起床 06:57，睡眠周期 6个\n睡眠记录：休息好了。')
  assert.equal(full.bedtime, '22:30')
  assert.equal(full.waketime, '06:57')
  assert.equal(full.sleepMinutes, 540)
  assert.equal(full.sleepLog, '休息好了。')

  assert.deepEqual(parseRecordText('睡眠记录：今天起床后收拾了房间。'), {
    sleepLog: '今天起床后收拾了房间。',
  })

  assert.deepEqual(parseRecordText('昨晚11点睡，早上7点醒。'), {
    bedtime: '23:00',
    waketime: '07:00',
    sleepLog: '昨晚11点睡，早上7点醒。',
  })
})

test('rounds sleep durations to the app half-cycle model', () => {
  assert.equal(parseRecordText('睡了 390 分钟。').sleepMinutes, 405)
  assert.equal(parseRecordText('昨晚睡了6个半小时。').sleepMinutes, 405)
  assert.equal(parseRecordText('实际睡眠 7小时30分钟。').sleepMinutes, 450)
  assert.equal(parseRecordText('睡眠周期 4.5 个。').sleepMinutes, 405)
  assert.equal(normalizeQuickText('十一点半'), '11:30')
})

test('does not invent times or states; defaults prose to sleep notes; negated factors stay unchecked', () => {
  assert.deepEqual(parseRecordText(''), {})
  assert.deepEqual(parseRecordText('abc'), { sleepLog: 'abc' })
  const prose = parseRecordText('今天心情很好。')
  assert.equal(prose.sleepLog, '今天心情很好。')
  assert.equal(prose.state, undefined)
  assert.equal(prose.factors, undefined)

  const negated = parseRecordText('昨晚11点睡，早上7点醒，睡前没有喝咖啡，也没有刷手机。')
  assert.equal(negated.bedtime, '23:00')
  assert.equal(negated.waketime, '07:00')
  assert.equal(negated.factors, undefined)
  assert.equal(negated.state, undefined)
})

test('recognises screen-time phrases without requiring the exact base wording', () => {
  const parsed = parseRecordText('昨晚11点睡，早上7点醒。睡前喝了咖啡、刷了手机。梦境记录：梦到朋友。')
  assert.deepEqual(parsed.factors, ['caffeine', 'screens'])
  assert.equal(parsed.dreamLog, '梦到朋友。')
  assert.equal(parsed.sleepLog, '昨晚11点睡，早上7点醒。睡前喝了咖啡、刷了手机。')
})

test('keeps the opening sleep narrative, strips spoken filler, and sends dream mentions to dream notes', () => {
  const text = '昨天上床时间是23:30，醒来时间是7:35。当下的状态是平稳的，然后因为我有做了放松练习。'
    + '然后昨天中间醒了一次，但是上了个厕所。然后之前和之后都是睡得很舒服的，进入到了深度睡眠的。没有做什么梦。'
    + '成功日记的话，我昨天上了一节还不错的课，正念课。感恩日记还是要感恩父母的。'
    + '我也要感谢自己这次的应对，还要感谢周老师。'
    + '当下觉察，我觉着早上起来头脑很清明，状态很不错。'

  const parsed = parseRecordText(text)
  assert.equal(parsed.bedtime, '23:30')
  assert.equal(parsed.waketime, '07:35')
  assert.equal(parsed.state, 'steady')
  assert.deepEqual(parsed.factors, ['windDown'])
  assert.match(parsed.sleepLog, /^昨天上床时间是23:30/)
  assert.match(parsed.sleepLog, /进入到了深度睡眠的。$/)
  assert.ok(!parsed.sleepLog.includes('没有做什么梦'))
  assert.equal(parsed.dreamLog, '没有做什么梦。')
  assert.equal(parsed.successLog, '我昨天上了一节还不错的课，正念课。')
  assert.equal(parsed.gratitudeLog, '还是要感恩父母的。我也要感谢自己这次的应对，还要感谢周老师。')
  assert.equal(parsed.note, '我觉着早上起来头脑很清明，状态很不错。')
})

test('reads labels at the start of a line without requiring a colon', () => {
  const text = '上床时间 23:30\n醒来时间 7:35\n当下状态 平稳\n睡眠记录 中途醒了一次。\n'
    + '梦境记录 没有做梦。\n当下觉察 早上头脑清明。\n成功日记的话，昨天上了正念课。\n感恩日记 还是要感谢父母。'
  const parsed = parseRecordText(text)
  assert.equal(parsed.bedtime, '23:30')
  assert.equal(parsed.waketime, '07:35')
  assert.equal(parsed.state, 'steady')
  assert.equal(parsed.sleepLog, '中途醒了一次。')
  assert.equal(parsed.dreamLog, '没有做梦。')
  assert.equal(parsed.note, '早上头脑清明。')
  assert.equal(parsed.successLog, '昨天上了正念课。')
  assert.equal(parsed.gratitudeLog, '还是要感谢父母。')
})

test('recognises day-part wording and a loose awareness heading', () => {
  const text = '昨天是23:30睡的，然后应该是秒睡，然后醒来时间是早上 7:30，睡得特别好的，然后起来也挺平静。'
    + '中间起了一次夜，然后想喝点水，但是没有喝，怕精神，然后就又睡了。'
    + '起夜前后都是睡着了的，所以说状态今天就挺好的。没有做梦。'
    + '当下感觉今天是一个很好的一天，我要好好珍惜它。'

  const parsed = parseRecordText(text)
  assert.equal(parsed.bedtime, '23:30')
  assert.equal(parsed.waketime, '07:30')
  assert.equal(parsed.state, 'steady')
  assert.match(parsed.sleepLog, /^昨天是23:30睡的/)
  assert.match(parsed.sleepLog, /状态今天就挺好的。$/)
  assert.equal(parsed.dreamLog, '没有做梦。')
  assert.equal(parsed.note, '今天是一个很好的一天，我要好好珍惜它。')
  assert.ok(!parsed.sleepLog.includes('当下感觉'))

  assert.equal(parseRecordText('醒来时间是下午3点半。').waketime, '15:30')
  assert.equal(parseRecordText('醒来时间大概是早上7:30。').waketime, '07:30')
  assert.equal(parseRecordText('上床时间是晚上11:30，早上7:30就醒了。').bedtime, '23:30')
  assert.equal(parseRecordText('上床时间是晚上11:30，早上7:30就醒了。').waketime, '07:30')
  const synonym = parseRecordText('睡眠记录：今天做完运动，感觉轻松多了。当下察觉 我为自己骄傲。')
  assert.equal(synonym.sleepLog, '今天做完运动，感觉轻松多了。')
  assert.equal(synonym.note, '我为自己骄傲。')
})
