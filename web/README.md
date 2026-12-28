# 睡眠疗愈 · 独立网页版

> 不用安装 DSH、不用注册账号：打开 **<https://yunzheluo222.github.io/sleep/>** 就能用。
> 源码在本目录；它和 DSH 插件版使用同一份页面代码（仓库根目录的 `src/app.jsx` 与纯数据模块）。
>
> 打不开 GitHub Pages，或者想把页面直接发给朋友？用仓库里的离线单文件 [`release/sleep-healing-offline.html`](../release/sleep-healing-offline.html)：保存后用 Chrome / Edge 打开即可，不用服务器，不打开 AI 时断网也能用。详见下方「离线单文件版」。

<p align="center">
  <img src="docs/home-light.png" alt="睡眠疗愈网页版：手机浅色首页" width="300">
</p>

## 离线单文件版（不用服务器、不用 VPN）

如果 GitHub Pages 打不开，或者想把这个页面发给朋友，直接用 [`release/sleep-healing-offline.html`](../release/sleep-healing-offline.html)。它是一个约 0.6 MB 的自包含 HTML：CSS、JavaScript、图标和分享卡绘制代码全部内联，没有外部脚本、样式、字体或图片。不打开 AI 时，断网也能完整使用。

怎么用：

1. 把 HTML 文件发给朋友。微信等 App 的文件预览可能不运行页面里的 JavaScript；如果对方只看到文字或打不开，请让 TA 先把文件保存到本机，再用浏览器打开。
2. 电脑上双击用 Chrome / Edge 打开；手机上用系统浏览器（Chrome / Edge 等）打开。不需要安装客户端、注册账号或联网。建议使用 Chromium 系浏览器；其它浏览器尚未逐一验证。
3. 想用 AI 时，仍点「AI 设置」，填自己的 DeepSeek / 火山方舟 Key（见下文）。离线页面以 `file://` 运行，浏览器会以 `Origin: null` 直连服务商；2026-12-23 实测 DeepSeek 与火山方舟均允许这个来源的 CORS 预检。如果服务商以后收紧策略，可以改用在线网页版或自己的接口。
4. 记录仍只保存在当前浏览器。离线单文件（`file://`）与线上网页版（`https://`）是两个不同的来源，不共享记录；DSH 插件版也另有自己的存储。请用「备份与恢复」定期下载备份，换设备时再导入。

离线版和线上网页版共用同一套页面与功能。唯一有意的区别在分享卡：离线页面没有可扫描的网址，也不再显示 DSH 插件版里的个人微信二维码，所以分享卡右下角写「离线版 · 无二维码」，并提示把 HTML 文件一起发给朋友。复制文案仍然可用。

重新生成（无需任何环境变量，打包时分享地址留空）：

```sh
cd web
node scripts/build-offline.mjs   # 或 pnpm build:offline
```

产物在 `release/sleep-healing-offline.html`，已经提交到仓库，可以直接下载。已在桌面 Chrome 的手机尺寸视口以 `file://` 跑过完整流程（首次引导、记录、分享卡、AI 设置与本地 mock 接口、备份、切英文、刷新持久化、无外部请求、无控制台错误）。

## 它是什么

- **一个纯静态网页**：HTML + CSS + JavaScript，托管在 GitHub Pages 上。没有自建后端、没有数据库、没有服务器要租。
- **数据留在浏览器里**：睡眠记录、复盘和已经生成的 AI 观察都存在当前浏览器的 `localStorage`；没有账号，也没有云同步。
- **AI 可选，用自己的 Key**：在页面顶部「AI 设置」填自己的模型服务商（DeepSeek、豆包 / 火山方舟，或任意 OpenAI 兼容接口）。页面会从浏览器直接请求该服务商；本站不中转，也不保存你的 Key。
- **不用 AI 也能完整记录**：不填 Key、不打开 AI 观察，所有睡眠记录、回看、睡眠智慧、晨间彩蛋与分享卡都能正常使用。

## 功能

网页版和 DSH 插件版共享界面，已包含：

- 首次使用引导；「今日调频」30 条原创句按日轮换。
- 每晚记录：醒来日期、上床 / 醒来时间、按 90 分钟周期的实际睡眠时长、状态、12 个预设与自定义睡前因素、睡眠 / 梦境 / 当下觉察 / 成功 / 感恩日记（各 500 字）。
- **整段记录**：新建记录时可在表单顶部的「整段记录」输入框粘贴打卡文字，或使用设备输入法的语音输入转成文字，再点「识别并填入」。输入框提示按「上床时间、醒来时间、当下状态、睡眠记录、梦境记录、当下觉察、成功日记、感恩日记」的顺序写，但不是必须写标题：开头未归类的文字默认放进「睡眠记录」，梦境/没做梦的句子会从「睡眠记录」分到「梦境记录」，口语「成功日记的话……」中的「的话」会被略过；「早上 7:30」「下午 3 点」这类带时段的说法和「当下感觉」「当下察觉」等相近小标题也能识别；没写周期时按在床时间给默认值。识别只在本机进行，日期仍需手选，解析结果请核对后再保存（不调用 AI，编辑旧记录时不显示）。输入框随内容自动增高，上限后在框内滚动。
- **草稿与蒙层**：还没保存的记录内容会作为本机草稿保存；点 X、取消或按 Esc 关闭（或刷新页面）后再打开，会恢复之前的内容并显示提示，也可以点「清空草稿」。点击弹窗外的蒙层不会关闭「记录睡眠」弹窗；保存成功或删除该条记录后草稿清除。草稿只在本机，不会进入备份文件。
- 周概览与日期翻周；周复盘；每 3 个自然周的三周阶段总结、阶段复盘与周复盘汇聚。
- 因素观察（至少 6 晚已计周期、两组各 3 晚、±0.5 周期的线索门槛），并明确「相关不等于因果」。
- 睡眠智慧 14 条按日轮换并可在弹窗里看全部。
- 56 条晨间彩蛋、完整引文库与出处链接；积分规则；深浅主题与中英文界面。
- 1080 × 1440 分享卡与文案复制；晨间彩蛋入口；某个日期第一次保存记录后会直接打开分享弹窗。「保存图片」是主按钮；弹窗不再显示说明小字、尺寸提示或底部关闭按钮。线上版右下角是个人微信二维码；离线单文件版在二维码位置显示「离线版 · 无二维码」和分享提示。
- 反馈与建议、支持作者入口（原有二维码 / 表单保留，只有主动点击才打开）。
- **AI 睡眠观察**：周 / 阶段范围内可选，同意后才会开启；有记录且内容变化时才自动请求，结果按周期缓存，可重新生成；提示不是医疗建议。
- 网页版新增的两个工具：
  - **AI 设置**：三个服务商各自保存地址、模型与 Key；可测试连接；支持关闭 DeepSeek 思考模式。
  - **备份与恢复**：下载 JSON 备份、从文件恢复（先预览数量，替换前自动再下载一份当前数据的安全备份）。备份**不包含** API Key。

## 开始使用

1. 用手机或电脑浏览器打开 <https://yunzheluo222.github.io/sleep/>；打不开就用离线单文件（见上）。
2. 第一次会看到一页引导；点「知道了，开始记录」，再从「记录睡眠」记下第一晚。
3. 想用 AI 观察时：点顶部「AI 设置」→ 选服务商 → 填 Key / 模型 → 「测试连接」→ 保存。不想用就留空。
4. 换手机、换浏览器或清理站点数据之前，点「备份与恢复」下载一份 JSON。

## 调用 DeepSeek / 豆包

网页版**不再经过 DSH 的模型服务**，而是由你的浏览器直接请求模型服务商。因此需要你在服务商官网注册并创建 API Key（这是以你自己的身份调用，费用按服务商官方规则结算，项目不代收、不提供共享 Key）。目前下面两个接口都允许浏览器跨域请求（CORS）；如果服务商以后调整，可在设置里换成自己的兼容接口或反向代理。

### DeepSeek

1. 打开 DeepSeek 开放平台 <https://platform.deepseek.com/api_keys>，创建 API Key 并复制。
2. 页面顶部「AI 设置」→ 模型服务商选 **DeepSeek**。
3. 保留 API 地址 `https://api.deepseek.com`，模型填 `deepseek-flash`（也可以填 `deepseek-v4-pro`）。
4. 粘贴 Key → 点「测试连接」（会发一次极小的请求）→ 成功后保存。
5. 默认已勾选「关闭 DeepSeek 思考模式」，更省更快；需要时也能关掉。

### 豆包（火山方舟）

1. 打开火山引擎方舟控制台，创建 API Key；并确认你已经开通 / 创建了要用的模型推理接入点（或记下模型 ID）。
2. 模型服务商选 **豆包（火山方舟）**；API 地址保留 `https://ark.cn-beijing.volces.com/api/v3`。
3. 「模型名称」填方舟控制台显示的**模型 ID 或推理接入点 ID**（例如 `ep-…` 或模型名），以控制台为准。填好后同样可先「测试连接」。

### 自定义 / 其它模型

- 任何兼容 `POST /chat/completions` 的 OpenAI 式接口都可以：填 API 根地址（会自动补 `/chat/completions`）、模型名和 Key。
- 自定义本地服务如果不校验 Key，Key 可以留空。
- 接口需允许当前网页的来源做浏览器跨域请求（CORS）；否则浏览器会拦截，页面会报网络错误。

### 费用与 Key 的安全

- **把页面放在 GitHub Pages 是免费的**（公开仓库，遵守 GitHub 的合理使用）；不需要服务器、数据库或备案。只有你想用 AI 时，才可能产生服务商的 API 费用，具体价格以各家官网为准。
- API Key 只存在**这个浏览器**的 `localStorage`（明文）；它不在页面服务器上，也不会写进备份文件。请不要在公共电脑保存；怀疑泄露就去服务商后台作废重建。
- 浏览器会直连服务商；打开 AI 后，所选周期的记录（含日记文字）会发给该服务商，受其隐私条款约束；不开就不发。
- AI 输出只用于自我觉察，不是医疗或心理诊断，也不替代专业帮助。

## 备份、同步与数据

- 所有睡眠记录在共享页面原本的 `dsh:sleep-cycle:5eab93de-0087-4b04-b20e-8ae616200e0b:v1` 键里；网页版的界面语言、主题、服务商和 API Key 另存在 `sleep-healing-web:settings:v1`。两个键都在当前浏览器的 localStorage。
- 备份文件是一个 JSON（`app: "sleep-healing-web"`, `formatVersion: 1`），内容为清洗过的记录状态，**不含 API Key 和界面设置**。恢复会替换当前全部记录；页面会先自动下载一份当前状态的备份，再要求确认替换。也可以直接导入符合共享状态结构的旧 JSON。
- 没有账号、云同步或多设备实时同步；不同浏览器 / 不同站点来源（例如 DSH 桌面端与 GitHub Pages）拥有彼此独立的本地存储。想在另一台设备继续，请在旧设备下载备份，再到新设备导入。
- DSH 插件最新版也有「备份与恢复」，使用与网页版相同的 JSON 结构；在任一版下载的备份可以在另一版导入。导入是整体替换，不是同步；两边的 API Key 与界面设置不会随备份迁移。
- 清理浏览器站点数据、隐私模式或不用于设备清理都可能丢失记录和 Key；请定期下载备份。
- 在线网页版没有 service worker 离线缓存，首次打开需要联网获取静态文件；离线单文件版的所有资源已内嵌，不联网也能用。没有推送通知，也不会在后台请求模型。

## 部署与维护

线上站点来自 GitHub Pages 的 `gh-pages` 分支根目录（仓库 Settings → Pages → Source 为 Deploy from a branch → `gh-pages` → `/`）。main 的 `web/dist` 不提交；每次发布由 `web/scripts/deploy-gh-pages.sh` 构建，并生成一个只含构建产物的 `gh-pages` 提交后推送（会强制更新该分支）。

本地预览（需要 Node ≥ 22 和 pnpm 11）：

```sh
cd web
pnpm install
pnpm build
pnpm build:offline   # 重新生成 ../release/sleep-healing-offline.html
pnpm preview        # http://127.0.0.1:4173
./scripts/deploy-gh-pages.sh   # 重新构建并发布到 gh-pages
```

- 构建由 `web/scripts/build.mjs`（esbuild）完成；`web/src/app.jsx` 来自共享的 `src/app.jsx`，纯逻辑来自根目录 `src/model.js` / `analysis.js` 等。
- `web/scripts/build-offline.mjs` 另外把网页版打包成一个自包含的 `release/sleep-healing-offline.html`（脚本、样式、图标全部内联，不引用线上地址）；线上版仍按上面的流程单独构建。离线时没有网址可编码，分享卡不再回退到微信小程序码，而是显示离线说明。
- 默认从运行时地址生成分享卡二维码链接；本地 localhost 会留空。`deploy-gh-pages.sh` 默认设置 `VITE_SITE_URL=https://yunzheluo222.github.io/sleep/`。如果你换了自定义域名，请覆盖这个环境变量：
  ```sh
  VITE_SITE_URL=https://你的域名/sleep/ ./scripts/deploy-gh-pages.sh
  ```
- 根目录的 DSH 插件仍然由 `node scripts/build.mjs`（根目录版本）重建 `client.js`；网页构建不影响 `client.js`。
- 修改共享的 `src/app.jsx` 或纯模块后，应分别验证网页版与 DSH 插件版。在仓库根目录运行 `node --test tests/*.test.mjs web/tests/*.test.mjs` 覆盖数据规则、整段记录解析、分析逻辑、网页设置 / 备份 / 分享逻辑和文案完整性。

### 部署到腾讯云 COS（国内访问）

不设置 `VITE_SITE_URL` 直接构建时，分享卡二维码会在浏览器里跟随当前访问域名生成。因此同一份 `web/dist/` 可以放到任意自定义域名下，以后换域名也不用为了二维码重新打包。

1. 在腾讯云购买域名并完成实名，按控制台指引提交 ICP 备案；通过后创建 COS 存储桶（选择中国内地地域），权限设为「公有读私有写」。
2. 在 COS 控制台「基础配置 → 静态网站」开启静态网站，默认索引文档填 `index.html`；把 `web/dist/` 里的 `index.html`、`assets/`、`icon.svg`、`manifest.webmanifest` 上传到桶根目录。`.nojekyll` 是 GitHub Pages 用的，可不上传。
3. 在「域名与传输管理 → 自定义源站域名」添加已备案的域名，源站类型选「静态网站源站」，按提示配置 CNAME；再绑定 SSL 证书（可在腾讯云申请免费证书）并开启 HTTPS。
4. 用手机或电脑打开 `https://你的域名/` 验证。2024 年 1 月 1 日之后创建的桶，默认域名不能直接预览，必须绑定自定义域名。

参考：[腾讯云：托管静态网站](https://cloud.tencent.com/document/product/436/9512)、[设置静态网站](https://cloud.tencent.com/document/product/436/32670)、[自定义源站域名](https://cloud.tencent.com/document/product/436/36638)。

> 注意：`web/scripts/deploy-gh-pages.sh` 会重新构建并默认写入 GitHub Pages 地址；不要把它的产物直接上传到自定义域名。部署 COS 时请在本目录单独运行 `pnpm build`（或 `node scripts/build.mjs`），再上传生成的 `web/dist/`。

### 目录

```
web/
  index.html              页面入口（构建时改写为 ./assets/app.js 和 app.css）
  src/
    main.jsx              React 挂载
    App.jsx               设置、主题、AI 与页面装配
    SettingsDialog.jsx    AI / 语言 / 主题设置弹窗
    BackupDialog.jsx      下载、预览与恢复备份
    settings.js           服务商、设置读写、URL 拼接
    ai.js                 浏览器直连 /chat/completions、错误码、提示词
    backup.js             JSON 备份的生成、校验与恢复
    share.js              分享来源 URL 与二维码 data URL
    i18n.js               中英文合并与变量替换
    webCopy.js            网页版新增 / 覆盖的文案
    web.css               网页版工具栏与设置弹窗等样式
  scripts/build.mjs       esbuild 静态构建
  scripts/build-offline.mjs  生成自包含的离线单文件
  scripts/serve.mjs       预览服务器（零依赖）
  scripts/deploy-gh-pages.sh  构建并发布到 gh-pages
  public/                 favicon、manifest 与 .nojekyll
  tests/                  网页逻辑测试
../release/sleep-healing-offline.html  离线单文件产物（已提交，可直接发送）
```

## 与 DSH 插件版的差异

- 页面与数据规则一致；AI 不是用 DSH 设置的默认模型，而是在网页版「AI 设置」里填写自己的 API 与 Key。
- 网页版有 AI 设置与网页工具栏；两版都有备份 / 恢复，可以互相导入同一份 JSON。网页版的界面语言 / 主题入口在「AI 设置」的「语言与外观」里。
- 当前仓库的 DSH 插件版仍然保留自己的安装方式与 Host 端分析路径；两边是独立的应用入口，不共享登录、存储或请求代理。
- 仍不包含 Apple 健康读取、云同步、推送或账号体系；没有医疗建议。
