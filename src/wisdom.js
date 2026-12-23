/**
 * Read-only sleep wisdom for the weekly overview.
 *
 * The points are adapted from the fourteen "sleep wisdom" points at the end
 * of Matt Walker's Why We Sleep, as shared with the project in Chinese.
 * The weekly overview features one point each calendar day; the full
 * collection opens in a dialog on demand.
 */

export const SLEEP_WISDOM_GROUPS = Object.freeze([
  { id: 'type', key: 'wisdom.group.type' },
  { id: 'routine', key: 'wisdom.group.routine' },
])

export const SLEEP_WISDOM = Object.freeze([
  {
    id: 'wisdom-type-01',
    group: 'type',
    label: '了解你的睡眠类型',
    text: '了解你和身边的人属于哪种睡眠类型。如果不确定，可以做一个慕尼黑大学的睡眠类型问卷。',
  },
  {
    id: 'wisdom-type-02',
    group: 'type',
    label: '在状态最佳时做重要的事',
    text: '巧妙规划你的一天，在状态最佳的时候，去做最重要的工作。',
  },
  {
    id: 'wisdom-type-03',
    group: 'type',
    label: '咖啡因是增强剂，不是习惯',
    text: '把咖啡因当作高效表现的增强剂，而不是一种习惯。健康成年人一天摄入的咖啡因最好不超过 400 毫克。',
  },
  {
    id: 'wisdom-type-04',
    group: 'type',
    label: '晚睡星人，周末别睡懒觉',
    text: '如果你是「晚睡星人」，又想克服社交时差，周末就不要睡懒觉。',
  },
  {
    id: 'wisdom-type-05',
    group: 'type',
    label: '给工作环境多一点日光',
    text: '在会议室、办公室和办公桌旁配置日光灯，能提高你的灵敏度、工作效率和情绪。',
  },
  {
    id: 'wisdom-type-06',
    group: 'type',
    label: '知道何时上前，何时退后',
    text: '知道什么时候该上前，什么时候该退后——比如，早起型的人要不要自告奋勇参加深夜点球大战？',
  },
  {
    id: 'wisdom-type-07',
    group: 'type',
    label: '不同睡眠类型的伴侣',
    text: '不同睡眠类型的伴侣，要学会彼此协调和适应。',
  },
  {
    id: 'wisdom-routine-01',
    group: 'routine',
    label: '重视睡眠前后的例行程序',
    text: '睡眠前后的例行程序会直接影响你的睡眠质量和清晨后的一天。重视它们，全天都会更高效。',
  },
  {
    id: 'wisdom-routine-02',
    group: 'routine',
    label: '偶尔离开电子设备',
    text: '白天偶尔离开电子设备，把它当作对自己的犒劳，也当成训练身心的一次机会。',
  },
  {
    id: 'wisdom-routine-03',
    group: 'routine',
    label: '晚睡星人，别放弃醒后程序',
    text: '对晚睡星人来说，睡眠后的例行程序尤其重要，别因为贪恋贪睡按钮而放弃。',
  },
  {
    id: 'wisdom-routine-04',
    group: 'routine',
    label: '清醒一点，再拿手机',
    text: '如果头脑还不清醒，就先别发消息——让自己清醒一点，再拿手机。',
  },
  {
    id: 'wisdom-routine-05',
    group: 'routine',
    label: '从温暖走向凉爽',
    text: '身体需要从温暖到凉爽的过渡。洗个温水澡，让体温自然下降，再选择凉爽的睡眠环境。',
  },
  {
    id: 'wisdom-routine-06',
    group: 'routine',
    label: '睡前「下载」你的一天',
    text: '睡前整理一下卧室，把脑子里的思绪「下载」下来，你的一天就放下了。',
  },
  {
    id: 'wisdom-routine-07',
    group: 'routine',
    label: '睡前后，只属于你的时间',
    text: '睡前程序结束过去的一天，醒后程序开启不慌不忙的新一天。这两段时间，只属于你。',
  },
])

const DAY_MS = 24 * 60 * 60 * 1000

function dayNumber(value) {
  if (typeof value !== 'string') return null
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const time = Date.UTC(year, month - 1, day)
  const check = new Date(time)
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return null
  return Math.floor(time / DAY_MS)
}

/**
 * Daily rotation state for the wisdom list.
 * Day one (the day the page first met the user) features the first point.
 * A later point is featured each new calendar day, cycling through all
 * fourteen points.
 */
export function wisdomDayState(startedOn, today) {
  const start = dayNumber(startedOn)
  const current = dayNumber(today)
  if (start === null || current === null) return null
  const elapsedDays = Math.max(0, current - start)
  const total = SLEEP_WISDOM.length
  const todayIndex = elapsedDays % total
  return {
    elapsedDays,
    todayIndex,
    todayPoint: SLEEP_WISDOM[todayIndex],
    total,
  }
}
