// Regenerate the Skill reference files from the app's single source of truth.
// Run: node scripts/build-skill-references.mjs
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { AFTER_SAVE_QUOTES, DAILY_TUNING_LINES } from '../src/quotes.js'
import { SLEEP_WISDOM } from '../src/wisdom.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'skills', 'sleep-healing', 'references')
await mkdir(out, { recursive: true })

const quoteLines = [
  '# 晨间句 · 56 条',
  '',
  '来源与网页版「分享卡」相同：记录某个醒来日期后，从下表挑一条**还没出现在 `quotes` 里的**句子，把它的 id 写进 `quotes["YYYY-MM-DD"]`。同一天后续修改记录时不更换句子。删除当天记录时，同时删掉 `quotes` 里的这一天。',
  '',
  '其中原创句为 MIT；署名第三方的摘句与中译仅保留原有出处，不属于 MIT，详见 `NOTICE.md`。不要把它们说成自己的原创。',
  '',
]
for (const quote of AFTER_SAVE_QUOTES) {
  quoteLines.push(`### \`${quote.id}\``)
  quoteLines.push('')
  quoteLines.push(`> ${quote.text}`)
  quoteLines.push('')
  const link = quote.url ? ` · [来源](${quote.url})` : ''
  quoteLines.push(`出处：${quote.source || '未注明'}${link}`)
  quoteLines.push('')
}
await writeFile(join(out, 'morning-quotes.md'), quoteLines.join('\n'))

const groupTitle = { type: '了解自己的睡眠类型', routine: '睡前与醒后的例行程序' }
const wisdomLines = [
  '# 睡眠智慧 · 14 条',
  '',
  '从 `wisdom.startedOn` 起算，按天数轮换（第 n 天用第 `(n-1) mod 14` 条）。只在合适时分享一条，不要每次都说教；一次最多引用一条，并用自己的话转述。',
  '',
]
for (const group of ['type', 'routine']) {
  wisdomLines.push(`## ${groupTitle[group]}`, '')
  for (const item of SLEEP_WISDOM.filter(entry => entry.group === group)) {
    wisdomLines.push(`### \`${item.id}\` ${item.label}`)
    wisdomLines.push('')
    wisdomLines.push(item.text)
    wisdomLines.push('')
  }
}
await writeFile(join(out, 'sleep-wisdom.md'), wisdomLines.join('\n'))

const tuningLines = [
  '# 今日调频 · 30 条',
  '',
  '用于用户想给自己一句今日调频、或做「三分钟未来日记」时。按日期轮换：取该日期 UTC 天数 `floor(Date.UTC(y,m-1,d)/86400000) mod 30`（从 0 开始）对应的那一条。也可以在想鼓励自己的时候自取一条；一次只给一条。原创内容，MIT。',
  '',
  ...DAILY_TUNING_LINES.flatMap((line, index) => [`${index + 1}. ${line}`]),
  '',
]
await writeFile(join(out, 'tuning-lines.md'), tuningLines.join('\n'))

console.log(`已生成 ${AFTER_SAVE_QUOTES.length} 条晨间句、${SLEEP_WISDOM.length} 条睡眠智慧、${DAILY_TUNING_LINES.length} 条今日调频。`)
