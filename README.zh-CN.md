# dsh-theme-soft

[English](README.md) · [Tiếng Việt](README.vi.md) · **中文**

为 [DeepSeek Harness](https://github.com/deepseek-ai)（DSH）打造的亮色
**与**暗色主题，采用克制的 YouTube 风格，并合并了原生右侧边栏中
**Claude 风格的 Environment 侧栏**。一个插件涵盖界面重设计、强调色选择、越南语 / English /
简体中文界面语言，以及显示工作区、MCP 连接、已安装插件、上下文构成、
自动压缩状态和 Git 变更的浮动卡片面板。

![带浮动卡片的环境栏，亮色主题](docs/images/zh-CN/environment-light.png)

*亮色主题：环境栏是右侧边栏中的真实列（聊天区在其旁收缩），每个区域
都是可独立折叠的浮动卡片。*

![带浮动卡片的环境栏，暗色主题](docs/images/zh-CN/environment-dark.png)

*暗色主题，与亮色同等完成度。*

## 功能

- **亮色 / 暗色 / 跟随系统** — 由原生
  **Settings → General → Appearance** 偏好驱动；插件不添加重复开关。
  - 亮色：`#fcfcfc` 画布、黑色主按钮、`#f2f2f2` 次按钮、白色液态玻璃
    侧边栏/页眉/输入框/菜单。
  - 暗色：`#0f0f0f` 画布、白色主按钮、`#272727` 次按钮、暗色玻璃表面、
    配套滚动条、右栏卡片和终端底色。两种配色下文本层级均通过 WCAG AA
    对比度。
- **强调色** — **Settings → General → 强调色**，位于 Appearance 正下方。
  六种颜色：玫瑰粉（默认）、蓝色、绿色、橙色、紫色、中性灰。切换立即
  生效、无需刷新，作用于背景晕染、选中胶囊/标签/行的角部泛色、文本
  选区、焦点环、链接和强调徽章。主按钮在所有强调色下保持黑/白。选择
  保存在 `localStorage`（`dsh-theme-soft:accent`）。
- **界面语言：Tiếng Việt / English / 中文** —
  **Settings → General → 语言**（插件行，位于强调色下方）。切换立即
  生效并与 DSH locale 服务同步：插件将越南语注册为语言包（附带小型
  `common`/`settings.locale` 词典）及自身完整词典，因此 DSH 原生
  Language 偏好与此行始终一致。范围说明：本插件拥有的每个字符串都有
  三种语言译文；尚无越南语词典的 DSH 原生区域回退为英文，English 和
  中文使用 DSH 内置翻译。未保存过选择时，语言依次跟随 DSH locale、
  浏览器，最后为越南语。选择保存在 `localStorage`
  （`dsh-theme-soft:language`），并通过 locale 服务写入 DSH 主机偏好。
- **柔和网格底 + 液态玻璃** — 淡淡的强调色/灰色晕染和极细颗粒覆盖整个
  视口（聊天、侧边栏、右栏、终端），半透明玻璃外壳带模糊 + 饱和与高光
  边缘，代码/表格/Markdown 近乎实色以保证可读，并为不支持
  `backdrop-filter` 和 `prefers-reduced-transparency` 提供回退。没有穿过
  文本的线条，没有动画。
- **角部泛色胶囊** — 选中的会话行、标签、胶囊、激活 chips 和中性 tags
  为近白色（亮色）或暗色玻璃（暗色），强调色仅在左上角泛起。没有可见
  边框环；层次来自柔和阴影和高光顶边。
- **只有一个环境按钮** — 会话页眉右上角的 **环境** 胶囊（图标 + 标签 +
  状态点 + 上下文百分比）打开和关闭该栏。原生右栏展开按钮通过官方
  单槽位 shadowing 机制被遮蔽（最低 priority 渲染），页眉永远不会出现
  两个右栏按钮；移除插件即恢复原生按钮，键盘快捷键和 guide 标签不受
  影响。窄屏时胶囊收缩为图标 + 百分比。
- **环境栏** — 原生右侧边栏标签（guide 入口 **Env**，位于 Browser
  之后），不是弹窗：桌面端是独立网格列，聊天区在其旁收缩；Terminal、
  Files、文件预览和 Browser 仍是同级标签。内部每个区域都是独立浮动
  卡片（大圆角、柔和双层阴影、细边框、强调色角部晕染），且**每张卡片
  都可从页眉折叠**，关闭时显示有用摘要。卡片状态保存在 `localStorage`
  （`dsh-theme-soft:environment-cards:v1`）。卡片自上而下：
  - **工作区** — 当前工作区名称/路径、Git 分支和 GitHub `owner/repo`
    chips（如有），以及可展开的**说明文件**（`AGENTS.md` 和中性说明文件
    变体）与**记忆文件**（`MEMORY.md`、记忆索引）行，列出真实存在的
    文件。
  - **连接 / MCP** — MCP manager 实时状态流中每个 MCP 服务器一行：
    状态点、名称、已连接时的工具数量，以及诚实的状态徽章（仅当 manager
    报告 `connected` 时才显示*已连接*）。**技能**行列出适用于当前会话的
    技能。
  - **插件** — 默认折叠，摘要通俗易懂，如“6 个插件 · 5 个运行中”。
    展开后列出安装到当前 profile 的 bundle（排除基础包和随附可选包），
    附版本和诚实状态（仅当有真实 active Loader 条目时才显示*运行中*）。
    插件与 MCP 服务器明确区分；同时注册 MCP 服务器的插件会标注两者。
  - **上下文** — 已用百分比、已用/窗口、堆叠条，以及对话 / 工具 /
    系统说明行（token meter 的启发式拆分，已按已用总量归一化并标注为
    估算）、距自动压缩阈值的空余和自动压缩缓冲区。会话行显示缓存命中 /
    输入 / 输出。
  - **自动压缩** — 估算阈值（`min(窗口 80%, 窗口 − 65,536)`，标注为
    估算，因为输出预留和配置覆盖对客户端不可见）、剩余 token，以及
    **压缩会话**：内联确认后运行官方 `/compact` 命令，agent 运行中时
    禁用。**警告上限**选择器（跟随 DSH、窗口的 50%、60%、70%、80% 或
    90%，保存在 `localStorage`）显示 token 阈值与剩余 token，超过后状态
    与压缩按钮变红。这只是插件提醒：DSH rc.1 没有供插件更改内置自动压缩
    阈值的 API，DSH 仍按自身阈值压缩，可能早于你选择的上限。
  - **变更** — Git 工作区的 `+新增 −删除`、已变更/未跟踪/二进制文件
    数量，以及**创建 PR**按钮：仅当分支已 push 且不同于基础分支时打开
    GitHub compare 页面；否则禁用并说明原因。不会自动 push，也不会替你
    创建 PR。
- **滚动条** — 透明轨道、细圆灰色滑块（10px 点击区、6px 可见），
  hover/按下时加深，亮暗一致。

![外观、强调色和语言的 Settings 行](docs/images/zh-CN/settings.png)

*Settings → General：Appearance、强调色，以及
Tiếng Việt / English / 中文语言行。*

![环境卡片折叠为摘要](docs/images/zh-CN/environment-collapsed.png)

*每张卡片折叠为一行摘要；状态会被记住。*

![带警告上限选择器的自动压缩卡片](docs/images/zh-CN/environment-autocompact.png)

*自动压缩卡片：跟随 DSH / 50–90% 警告上限、token 阈值与剩余 token。
截图使用隔离的演示工作区，仅含示例数据。*

## 要求

- DSH `>=0.3.0-rc.1 <0.4.0-0`（已在 0.3.0-rc.1 验证），profile `web`。
- 无运行时依赖。`@deepseek-ai/cordis` 是 DSH 提供的 peer dependency；
  客户端服务由主机注入。

## 安装

从本地目录安装：

```sh
dsh plugin --profile web add file:/path/to/dsh-theme-soft
```

GitHub 仓库发布后，也可使用 GitHub 简写安装：

```sh
dsh plugin --profile web add github:trhieu6179/dsh-theme-soft
```

然后重启 DSH 服务并刷新页面。在 **Settings → General → Appearance**
选择亮色、暗色或跟随系统，在其下方两行插件设置中选择强调色和语言，
通过会话页眉右上角的**环境**按钮或右侧边栏 guide 中的 **Env** 入口打开
环境栏。

从旧的独立 `dsh-context-panel` 插件升级：安装本插件后，从 profile 中
移除 `dsh-context-panel`，只保留页眉环境按钮。

## 移除

```sh
dsh plugin --profile web remove dsh-theme-soft
```

移除插件会移除 token 覆盖层、样式表、Settings 行、环境标签、页眉按钮
和越南语语言包注册，并恢复原生右栏展开按钮。本插件从不写入你的
Appearance 偏好；强调色/语言/卡片/压缩上限选择留在 `localStorage` 中，插件缺席时
被忽略。

## 安全、隐私与透明度

本插件旨在让多疑的读者也能自行验证。下表只陈述代码实际行为；请在
[`lib/client.js`](lib/client.js)、[`src/index.js`](src/index.js) 和
[`src/environment.js`](src/environment.js) 中核查，并运行 `npm test`。

| 方面 | 实际行为 |
| --- | --- |
| 读取 | 会话上下文 projections；MCP manager 状态流；Plugin Manager bundle 列表 + Loader 阶段；技能 catalog；当前会话的工作区 registry 行；说明/记忆文件是否存在（仅名称）；Git 元数据（分支、变更计数、无凭据的 GitHub owner/repo）。 |
| 写入 | 四个 `localStorage` 键（强调色、语言、卡片状态、压缩警告上限）；选择语言时写入 DSH locale 偏好；DOM 样式/token 层；仅在你确认后运行官方 `/compact` 命令。除此之外不写入任何内容。 |
| 网络 | 同源 `fetch` 到插件自身已认证的主机路由（`/theme-soft/api/bootstrap`、`/theme-soft/api/environment`）。无外部网络调用。**创建 PR**仅在你点击时打开 GitHub compare 链接。 |
| 遥测 | 无。无 analytics、无 beacon、无错误上报。 |
| 系统命令 | 主机通过 `execFile` 以固定 argv 运行 `git`（无 shell、无字符串插值），3 秒超时，禁用 hooks/fsmonitor/pager，环境已清理。仅只读查询。 |
| 永不显示 | Token、API key、headers、env 值、含凭据 URL、插件源路径、MCP 授权数据、文件内容、会话或客户内容。MCP/插件数据在渲染前清理为名称/状态/计数/版本，并有假 secret 测试。 |
| 主机路由 | 已认证（`auth: 'required'`），校验 CSRF token + Origin。工作区在主机端通过 session id 从 registry 解析；从不信任客户端提供的路径，且 Git 顶层必须包含工作区。 |
| 安装脚本 | 无：没有 `preinstall`/`install`/`postinstall`/`prepare`，无运行时依赖，无压缩或混淆代码。`files` 白名单仅打包 `src`、`lib`、`cordis.patch.yml`、三份 README 和 `LICENSE`。 |

自行审计：

```sh
npm test
grep -RnE "fetch\(|XMLHttpRequest|WebSocket|sendBeacon" lib src
grep -RnE "execFile|spawn|child_process" lib src
```

一个诚实的限制：DSH 插件以 DSH 进程权限运行，因此任何插件（包括本
插件）都应在安装前阅读源码。本 README 不承诺绝对安全；它准确告诉你
去哪里核查。

## 机制

客户端通过官方 `ctx.theme.overrideTokens(source, tokens)` 服务注册一个
token 覆盖层；每个 token 带 `{ light, dark }` 对，原生 Appearance 偏好
即可从同一层换肤整个界面。Elevation 阴影、网格底、玻璃表面和角部泛色
胶囊位于一个小型注入 `<style>` 中，使用已验证的 rc.1 hooks。强调色和
语言行注册到官方 `settings.general.item` 列表槽位（order 12 和 13）。
环境栏是通过 `ctx.sidebarRightTabs` 注册的页面标签类型，主体位于
`sidebar.right.pane.tab` seat，与随附 Files/Terminal/Browser 标签机制
相同。页眉按钮注册到 `conversation.session.header.utilities`；原生展开
按钮在单槽位 `conversation.session.header.corner` 以 priority −1 和空
组件被遮蔽（官方 slot shadowing；disposer 可恢复）。语言同步使用官方
locale 服务（`ctx.locale`）：`addLanguage` 注册越南语，`register`
注册词典，`setLocale`/`subscribe` 双向同步。上下文数字来自会话
projections；MCP 状态来自 manager 状态流；插件状态来自 Plugin Manager
与 Loader 阶段的连接；工作区/Git 信息来自插件自身已认证只读主机路由。
无 agent 工具，无 prompt sections。

DSH 0.3.0-rc.1 已知数据限制：上下文拆分无法将 MCP 工具、技能或记忆
文件从工具/系统组中分离；manager 状态流中没有单个 MCP 工具名称和
eager/deferred 加载模式，因此行只显示计数和状态；插件工具贡献数量
没有可靠暴露，因此不猜测；自动压缩阈值是上限估算；尚无越南语词典的
DSH 原生区域回退为英文。

## 开发

```sh
npm test   # node --test: token、对比度、强调色、词典、
           # 语言同步、卡片、MCP/插件清理、页眉开关、
           # Git 元数据、主机路由、包清洁度
```

仓库结构：

```text
lib/client.js          客户端：主题、Settings 行、环境栏
src/index.js           主机端：已认证只读路由
src/environment.js     工作区/Git 元数据收集（只读）
tests/                 node:test 测试套件
docs/images/              按语言划分的 README 截图：vi/、en/、zh-CN/（仅演示数据）
cordis.patch.yml       注册插件的 bundle patch
```

截图使用隔离 DSH 实例和演示工作区/会话数据，不含真实工作区、客户或
聊天内容。

## 更新日志

- **v0.8.6** — 已选中的表单芯片（日程星期 pill 及类似切换 pill）
  现在黑白反转、粗体并带清晰描边；未选芯片保持浅色。此前所有
  pill 都是同一层淡粉，无法分辨选中了哪一天。
- **v0.8.5** — 隐藏环境按钮旁的原生会话面板列表切换按钮；环境栏
  已替代该面板，页眉只保留一个面板按钮。菜单与弹出层（包括斜杠
  菜单）在亮色与暗色下均接近不透明，聊天文字不再透出。
- **v0.8.4** — Settings 中新增 Tiếng Việt / English / 中文界面语言，
  与 DSH locale 服务双向同步（越南语注册为语言包；尚无越南语词典的
  原生区域回退英文）。原生右栏展开按钮被遮蔽，页眉只保留一个环境
  按钮。三语 README 附截图、LICENSE 文件、`.gitignore` 和安全/透明度
  审计章节。主机 PR 原因改为代码，由客户端翻译。
- **v0.8.3** — 环境栏拆分为浮动卡片，每张可独立折叠且关闭时显示摘要；
  卡片状态持久化。状态徽章紧凑，插件摘要通俗，标签名缩短为 **Env**。
- **v0.8.2** — 环境按钮移至会话页眉右上角；连接/MCP 下新增插件区；
  说明文件检测仅覆盖中性说明文件。
- **v0.8.1** — Compact 读取官方结果形态；Git 使用固定安全前缀和已清理
  环境；主机路由通过 optional injection 注册，无头 profile 仍可加载
  主题。
- **v0.8.0** — 将旧上下文面板合并为原生右侧边栏环境栏：工作区/分支、
  说明/记忆行、实时 MCP 列表、技能、带自动压缩估算的上下文构成、压缩
  会话、Git 变更、创建 PR。
- **v0.7.0** — 亮暗同等完成；六色强调色选择器，立即生效并持久化。
- **v0.6.x** — 克制白/黑方向、网格底、滚动条重塑、覆盖右栏和终端的
  全视口底。
- **v0.1.0–v0.5.0** — Soft UI token 层、浮起卡片、液态玻璃、角部泛色
  胶囊、背景纹理迭代。

## 许可证

MIT © 2026 TrHieu6179 — 见 [LICENSE](LICENSE)。

本插件不是 DeepSeek 或 Anthropic 的官方产品，与 Claude 无关联。DSH、DeepSeek 与 Claude 的名称和商标归其各自所有者所有；MIT 许可证仅适用于本插件的源代码与文档。
