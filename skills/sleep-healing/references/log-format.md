# 档案格式与网页版的互通

这份 JSON 是「睡眠疗愈」网页版 / DSH 插件使用的同一种版本 1 状态。你多放一个顶层 `skill` 块记录目标与上次的建议。网页版导入时会自动忽略不认识、不需要的字段；但**有效的记录必须让网页版也认得**。

- 数据文件默认：`~/sleep-healing-data/sleep-log.json`
- 空白模板：本技能 `assets/sleep-log.json`
- 日期一律 `YYYY-MM-DD`（醒来那天）；时间一律 `HH:mm`，24 小时制。

## 顶层结构

```json
{
  "version": 1,
  "records": {},
  "reviews": {},
  "quotes": {},
  "ai": { "enabled": false, "consentedAt": 0 },
  "analyses": {},
  "wisdom": { "startedOn": "2027-01-01" },
  "guideSeen": true,
  "skill": {
    "schema": "sleep-healing-skill",
    "schemaVersion": 1,
    "startedOn": "2027-01-01",
    "wakeGoal": "",
    "chronotype": "unknown",
    "lastAdvice": "",
    "lastPractice": "",
    "updatedAt": 0
  }
}
```

- `version` 必须是数字 `1`。
- `records`：以醒来日期为键的记录表（同一天只有一条）。
- `reviews`：`week:周一日期` 或 `stage:开始周一日期` → `{ "note": string, "doneAt": number }`。没有复盘的记录就留空；不要删掉已有的。
- `quotes`：醒来日期 → 晨间句 id（从 `morning-quotes.md` 里选，同一天固定）。
- `ai` / `analyses`：网页版自己的 DeepSeek 设置与分析结果。新建时按上面保持关闭和空；如果用户从网页版带来，就**原样保留**，不写 API Key 进来。
- `wisdom.startedOn`：开始使用睡眠智慧轮换的日期，用第一次建档的日期（`YYYY-MM-DD`）。
- `guideSeen`：新档案设 `true`，网页版导入时就不会弹出新手向导；不是很重要。
- `skill`：只属于对话版。
  - `startedOn`：第一次建档日期。
  - `wakeGoal`：用户想稳定的起床时间，`HH:mm`，没设就是空字符串。
  - `chronotype`：`early` 早型 / `late` 晚型 / `unknown` 不确定。
  - `lastAdvice`：上次提醒的 key（见 `reminders.md`），例如 `caffeine` 或 `baseline`。
  - `lastPractice`：上次正念练习的 id（见 `mindfulness.md`），例如 `breath-three`。
  - `updatedAt`：上次更新档案的毫秒时间戳。

## 一条记录

```json
{
  "date": "2027-01-01",
  "bedtime": "23:30",
  "waketime": "07:00",
  "sleepMinutes": 450,
  "state": "steady",
  "factors": ["caffeine", "screens"],
  "sleepLog": "夜里醒了一次，很快又睡着。",
  "dreamLog": "",
  "note": "关灯以后听见窗外的风声。",
  "successLog": "把今天的工作按时收尾了。",
  "gratitudeLog": "同事帮我带了一杯热水。",
  "createdAt": 1798718400000,
  "updatedAt": 1798718400000
}
```

字段规则（与网页版一致）：

- `date`：醒来那天，必须和 `records` 的键相同。
- `bedtime` / `waketime`：**必填**，`HH:mm`。两者不能相同；时间窗口不能是 0 分钟。跨午夜很正常，例如 23:30 → 07:00。
- `sleepMinutes`：真正睡着的分钟数，按半周期记，必须是 `45` 的整数倍（45 分钟 = 0.5 个周期，90 分钟 = 1 个周期），最大 `1440`。可以留 `null`（表示只记了作息/感受、没有估算睡眠时长）。**周期数 = sleepMinutes ÷ 90。** 用户说“睡了 6 小时” → `360`；“五个周期” → `450`；“7 个半小时” → `450`。不要用床上躺的时间代替真正睡着的时间；只给起床和入睡时间时，可以问一下实际睡了多久，不答就写 `null`。
- `state`：`""` 或以下之一：`energized`、`steady`、`tired`、`foggy`、`tense`、`low`。没提到就留空，不要替用户随便选一个。
- `factors`：字符串数组，最多 40 个，每个最多 64 字；只放用户明确说到的。内置 id：
  - `caffeine` 下午或晚上的咖啡因
  - `alcohol` 酒精
  - `lateMeal` 睡前吃得太饱或太晚
  - `screens` 睡前屏幕或强光
  - `hardExercise` 睡前剧烈运动
  - `stress` 压力或反复思虑
  - `nap` 白天小睡
  - `regularRoutine` 规律作息
  - `reading` 睡前阅读
  - `windDown` 放松练习（呼吸、冥想等）
  - `calmRoom` 安静、昏暗的环境
  - `daylight` 白天户外光照
  - 用户自定的写成 `custom:用户的原话`（前缀之后不能为空）。
- `sleepLog`、`dreamLog`、`successLog`、`gratitudeLog`：各自最多 **500** 字；`sleepLog`（睡眠记录）记过程与感受，`dreamLog` 记梦，`successLog` 记今天做成的一件小事，`gratitudeLog` 记感恩。
- `note`（当下觉察）：最多 **200** 字。
- `createdAt` / `updatedAt`：毫秒时间戳；新记录两个都写当前时间。修改已有记录时保留 `createdAt`，更新 `updatedAt`。没有钟表时用 `summary.mjs` 输出里的 `now`。

空字符串的 `sleepLog` 等字段也保留在记录里（网页版喜欢固定结构）。没有的就写 `""`，不要省略太多键。

有 Node 时优先用 `scripts/save.mjs` 做单条校验保存（会按上面的范围检查、把睡眠分钟取到最近的 45 分钟、保留其它夜晚，并在写入后读回）；它不会删除、清空或导入整份档案。用法和失败回执见 `contract.md`。没有 Node 时按本节手写，并做下一节的检查。

## 网页版与插件的备份怎么用

- **把对话版档案给网页版**：网页版「备份」里的恢复接受两种：
  1. 本技能的数据文件本身（连带 `skill` 块的顶层 JSON 也可以）；
  2. 网页版导出的外壳：`{ "app": "sleep-healing-web", "formatVersion": 1, "exportedAt": "...", "state": { ...完整状态... } }`。
  如果用户发来第 2 种，先取 `state`。给它补上缺的 `skill` 块（用上面的空结构）再存。
- **把网页版备份给对话版**：同样先取 `state`（若有外壳），保留全部记录、复盘、quotes、analyses；缺 `skill` 就补空块，`startedOn` 用今天，`wisdom.startedOn` 保留原值。
- 网页版是替换式恢复。提醒用户：导入前先保存好旧的档案，导入会覆盖网页版当前数据。
- 对话版和网页版储存在不同地方，**不会自动同步**，只能用这份 JSON 文件搬运。
- 导出的 `ai` 设置里不包含 API Key；不要向用户索要密钥，不要把它写进任何文件。

## 纯对话模式（没有文件权限时）

不会写文件时，诚实说“这次先记在对话里，换新对话可能会忘”。仍可在对话里维护同一份 JSON 结构。

- 用户说「导出档案」时，输出一个代码块：

<pre>
SLEEP-HEALING-ARCHIVE v1
```json
{ ...完整档案 JSON... }
```
</pre>

- 用户下次开新对话，把这个块发回来，就按同一份档案继续。
- 文件模式可用时，不要每次都倾倒大段 JSON；用户要备份、或要搬到网页版时才给。不要把档案写进给普通用户的回复正文（除了导出请求）。
- 不要主动向用户要 ChatGPT/豆包/DeepSeek 等账号或密码。

## 当用户要修改或删除

- **补记**：直接更新对应醒来日期的记录；保留原来的 `createdAt`、`quotes[date]`。
- **修正时间**：改 `bedtime` / `waketime`；如果 `sleepMinutes` 因此不再合理（比清醒窗口还长），提醒用户核对，不要悄悄改掉睡眠时长。
- **删除记录**：先确认用户真的要删。删除 `records[date]`、`quotes[date]`；其他日期不要动。
- **全部清空**：先确认；然后回到空白模板，并把用户旧的档案另存一份或提醒用户先导出，避免无法恢复。不要在未确认时删除。
- **只改感受或日记**：其他字段包括时长都不动。

## 最小可用检查

保存前自己默查一遍：

- [ ] `version` 是 `1`，整个文件是合法 JSON（没有尾逗号、注释）。
- [ ] `records` 的键与里面记录的 `date` 相同，日期合法。
- [ ] 每条记录 `bedtime`、`waketime` 都是合法的 `HH:mm`，不相等。
- [ ] 有 `sleepMinutes` 时是 45 的倍数、在 45–1440 之间；否则 `null`。
- [ ] `state` 是空或六种 id 之一；`factors` 都是上面的 id 或 `custom:` 开头。
- [ ] 日记文字各不超过 500 字，`note` 不超过 200 字。
- [ ] `quotes[date]` 的 id 真的存在于 `morning-quotes.md`，且当天有记录。
- [ ] `skill` 块没丢；没有删除其他日期、复盘、分析。

## 数据放哪里、万一写坏了

- 每次写之前先读原文件。可以顺手保留一份 `sleep-log.backup.json`，但不要让它代替主文件。
- 如果写失败或不确定写没写成功，先读一遍文件确认；不要告诉用户“已保存”。
- 如果文件已经损坏，不要直接清空：保留原文，告诉用户情况，并尝试从对话里最近的一条档案块恢复。
