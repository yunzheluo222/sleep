# 睡眠疗愈对话 Skill：装到 WorkBuddy、豆包工作或其他 AI 助手里

这是「睡眠疗愈 / Sleep Tracking and Healing」的**对话技能版**。它把同一套睡眠周期、正念觉察和复盘方法做成一个可分享的技能包：用户不用安装 DSH 插件，只要把技能装进自己常用的 AI 助手，就能用几句话记睡眠，并收到一条睡眠提醒和一个正念练习。

- 想先看它是什么、会做什么：见 [睡眠疗愈 · 对话睡眠日志](sleep-healing/README.md)。
- 想直接下载：用 [最新 Release](https://github.com/yunzheluo222/sleep/releases/latest) 里的 `sleep-healing-skill-1.1.0.zip`。解压后是一个 `sleep-healing/` 文件夹，里面有 `SKILL.md`。
- 用的 AI 不能安装技能包？用可复制的[纯提示词版](../release/sleep-healing-skill-prompt.md)。

> 它不是 DSH 插件本身，也不是“能通知到点起床”的应用。它是几份给 AI 看的说明书：哪些话怎么记、记完给什么提醒、什么时候该劝人找医生。核心的提醒和正念内容来自你已经发布过的「睡眠疗愈」。

## 装到 WorkBuddy

1. 打开 WorkBuddy 左侧的 **专家 · 技能 · 连接器**，进入 **技能** 页签。
2. 点 **添加技能 → 上传技能**，选 `sleep-healing-skill-1.1.0.zip`。
3. 在 **已安装** 里打开「睡眠疗愈」的开关，新建一段对话，说“用睡眠疗愈，记一下昨晚：1 点睡，7 点起，睡了 6 小时”。

官方说明：[WorkBuddy · 技能](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)。第三方技能会读到你让它读的本地文件，装之前请确认来源。

## 装到豆包工作

1. 打开豆包客户端左侧的 **插件 · 技能 · 伙伴**（不同版本名称可能是「技能·连接器·伙伴」）。
2. 找到 **添加 → 上传技能**，上传 `sleep-healing-skill-1.1.0.zip`。
3. 启用后新建对话，直接说“用睡眠疗愈，记一下昨晚……”。

官方说明：[豆包工作 · 使用技能](https://www.doubao.com/work/docs/zh-cn/articles/081010973544-skills)。企业版由管理员统一配置时可让管理员上传。

> 两个平台的菜单随版本更新会有变化。找不到“上传技能”时，在客户端的技能页面搜索“上传”或“添加技能”，或者把整个 `sleep-healing/` 文件夹交给助手的技能管理页。上传的是 **zip 压缩包**，不是网页离线版 HTML，也不是 DSH 插件 `.tgz`。

## 其他支持 Agent Skills 的助手

Agent Skills 的通用入口是一个文件夹里放 `SKILL.md`（可以带 `references/`、`scripts/`、`assets/`）。不同软件的安装方式不完全一样：

- 有“上传技能 / 导入技能”的：上传 `sleep-healing-skill-1.1.0.zip`，或选择解压后的 `sleep-healing/` 文件夹。
- 有本地技能目录的：把整个 `sleep-healing/` 文件夹放进软件指定的技能目录，重新打开软件，在技能列表启用。
- 支持读取 Git 仓库技能的：给它仓库地址 `https://github.com/yunzheluo222/sleep`，并说明要用的是 `skills/sleep-healing/` 下的技能，不是 DSH 插件的根目录。

**不是所有大模型都支持 SKILL.md。** 只有聊天框、不能安装技能或读写文件的，请用 [纯提示词版](../release/sleep-healing-skill-prompt.md)：复制全文，粘到工具的“自定义指令 / 系统提示词 / 智能体指令”里。它保留了每晚记录、一条睡眠提醒、一个正念练习和复盘的核心规则；晨间句的完整 56 条库、56 条出处等大资料在完整 Skill 包里。

## 它会怎么记事

- 有文件能力的助手，默认把睡眠档案存成这台设备上的 `~/sleep-healing-data/sleep-log.json`。它和睡眠疗愈网页版导出的备份是同一套 JSON，可以互相导入；插件版也可以导入这份记录（多出来的 `skill` 字段会被忽略）。
- 没有文件能力时，它在当前对话里帮你记；你说“导出档案”，它给一个 `SLEEP-HEALING-ARCHIVE v1` 的 JSON 块。换新对话时要把这个块先贴回来，否则它记不得上一段对话。
- 档案只在这台设备和你使用的 AI 里。助手能不能读写文件取决于你给它的权限；你说的内容会按所用 AI 产品的隐私规则处理。这个技能自身不发网络请求，不要把自己的 API Key 写进睡眠档案。
- 它没有后台提醒功能，不能到点叫你起床。每次你发消息、记录了睡眠，它才会回应。

## 验证与维护

- 修改源文件：`skills/sleep-healing/` 下的 `SKILL.md`、`references/`、`scripts/`、`assets/` 和 `evals/`。晨间句、睡眠智慧和今日调频的整库在插件源码 `src/quotes.js`、`src/wisdom.js`；用下面的命令重新生成引用资料：

  ```sh
  export PATH="$HOME/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin:$PATH"
  node scripts/build-skill-references.mjs
  ```

- 自动测试：`node --test tests/skill.test.mjs tests/skill-save.test.mjs`。会核对规则分区、资料一致性、统计脚本、单条保存和失败不改档案；不调用任何 AI。对话效果要按 [Skill 评测说明](sleep-healing/evals/README.md) 在真实宿主里试，未实测的项不会写成已通过。
- 重新打包（仓库根目录）：

  ```sh
  python3 -c 'import zipfile, pathlib; root=pathlib.Path("skills"); z=zipfile.ZipFile("release/sleep-healing-skill-1.1.0.zip","w",zipfile.ZIP_DEFLATED); [z.write(p, p.relative_to(root)) for p in sorted((root/"sleep-healing").rglob("*")) if p.is_file()]; z.close()'
  ```

  压缩包第一层是 `sleep-healing/SKILL.md`。

- 安全边界：不诊断、不推荐药物、不给剂量；持续失眠、打鼾憋气、白天突然睡着或自伤念头等情况按 `references/safety.md` 处理。完整规则只在用户实际用到时读，别一次塞给模型。

## 出处与许可

原创部分 MIT。56 条晨间句里有第三方公开摘录，逐条标了作者、出处和“是否逐字稿 / 二手”，这些不属于 MIT；见 [NOTICE.md](../NOTICE.md)。晨间句的完整清单和出处：`skills/sleep-healing/references/morning-quotes.md`。

这不是医疗器械，也不能替代医生。发布、分享或改字时请保留 `NOTICE.md`、`references/morning-quotes.md` 里的出处说明，不要把非逐字引文说成官方授权原文。
