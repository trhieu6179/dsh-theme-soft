# dsh-theme-soft

**English** · [Tiếng Việt](README.vi.md) · [中文](README.zh-CN.md)

A light **and** dark theme for [DeepSeek Harness](https://github.com/deepseek-ai)
(DSH) in a restrained, YouTube-inspired style, merged with a
**Claude-style Environment sidebar** column in the native right sidebar. One plugin covers the
redesign, an accent colour picker, a Vietnamese / English / Simplified
Chinese interface language, and a floating-card panel showing workspace,
MCP connections, installed plugins, context composition, auto-compact
state and Git changes.

![Environment column with floating cards, light theme](docs/images/en/environment-light.png)

*Light theme: the Environment column is a real right-sidebar column (the
chat shrinks beside it), and each region is its own collapsible floating
card.*

![Environment column with floating cards, dark theme](docs/images/en/environment-dark.png)

*Dark theme, finished to the same standard as light.*

## Features

- **Light / Dark / System** — driven by the stock
  **Settings → General → Appearance** preference; the plugin adds no
  duplicate toggle.
  - Light: `#fcfcfc` canvas, black primary buttons, `#f2f2f2` secondary
    buttons, white liquid-glass sidebar/header/composer/menus.
  - Dark: `#0f0f0f` canvas, white primary buttons, `#272727` secondary
    buttons, dark glass surfaces, matching scrollbar, right-column cards
    and terminal ground. Text tiers pass WCAG AA contrast in both schemes.
- **Accent colour** — **Settings → General → Accent colour**, right under
  Appearance. Six colours: rose (default), blue, green, orange, purple,
  neutral. Switching applies immediately, with no reload, to the soft mesh
  wash behind the frame, the corner blush of selected pills/tabs/rows,
  text selection, the focus ring, links and accent badges. Primary
  buttons stay black/white in every accent. The choice persists in
  `localStorage` (`dsh-theme-soft:accent`).
- **Interface language: Tiếng Việt / English / 中文** —
  **Settings → General → Language** (the plugin row, under Accent colour).
  Switching applies immediately and syncs with the DSH locale service:
  the plugin registers Vietnamese as a language pack (with small
  `common`/`settings.locale` dictionaries) plus its own full dictionary,
  so the native DSH Language preference and this row stay in agreement.
  Honest scope: every string owned by this plugin is translated in all
  three languages; stock DSH areas without a Vietnamese dictionary fall
  back to English, while English and 中文 use DSH's built-in translations.
  With no saved choice, the language follows the DSH locale, then the
  browser, then Vietnamese. The choice persists in `localStorage`
  (`dsh-theme-soft:language`) and, through the locale service, in the DSH
  host preference.
- **Soft mesh ground + liquid glass** — faint accent/grey washes and
  ultra-fine grain over the full viewport (chat, sidebar, right column,
  terminal), translucent glass chrome with blur + saturate and specular
  edges, near-solid code/tables/markdown, and fallbacks for no
  `backdrop-filter` and `prefers-reduced-transparency`. No line work
  crossing text, no animation.
- **Corner-blush pills** — the selected session row, tabs, pills, active
  chips and neutral tags are near-white (light) or dark glass (dark) with
  the accent blushing only the top-left corner. No visible border ring;
  separation comes from a soft shadow and specular top edge.
- **One Environment button** — the **Environment** pill at the top-right
  of the session header (icon + label + status dot + Context %) opens and
  closes the column. The stock right-column expand button is shadowed
  through the official single-slot shadowing mechanism (lowest priority
  renders), so the header never shows two right-column buttons; removing
  the plugin restores the stock button, and the keyboard shortcut and
  guide tabs are untouched. On narrow screens the pill shrinks to icon +
  percent.
- **Environment column** — a native right-sidebar tab (guide entry
  **Env**, after Browser), not a popup: on desktop it is its own grid
  column and the chat shrinks beside it; Terminal, Files, file preview
  and Browser stay as sibling tabs. Inside, each region is an independent
  floating card (large radius, soft two-layer shadow, hairline border,
  accent corner wash) and **every card collapses** from its header, with a
  useful summary while closed. Card state persists in `localStorage`
  (`dsh-theme-soft:environment-cards:v1`). Cards, top to bottom:
  - **Workspace** — current workspace name/path, Git branch and GitHub
    `owner/repo` chips when present, plus expandable **Instructions**
    (`AGENTS.md` and neutral instruction-file variants) and **Memory**
    (`MEMORY.md`, memory index) rows listing files that actually exist.
  - **Connections / MCP** — one row per MCP server from the MCP manager's
    live watch stream: status dot, name, tool count when connected, and
    an honest state badge (*Connected* only when the manager reports
    `connected`). A **Skills** row lists skills applying to the session.
  - **Plugins** — collapsed by default with a plain summary such as
    “6 plugins · 5 running”. Expanding lists bundles installed into the
    current profile (base and shipped optional bundles excluded) with
    version and honest state (*Running* only with a live active Loader
    entry). Plugins stay distinct from MCP servers; a plugin that also
    registers an MCP server is labelled as both.
  - **Context** — percent used, used/window, a stacked bar and rows for
    conversation / tools / system instructions (the token meter's
    heuristic split, normalised to the used total and labelled an
    estimate), free space to the auto-compact threshold, and the
    auto-compact buffer. A session line shows cache hit / input / output.
  - **Auto-compact** — estimated threshold
    (`min(80% of window, window − 65,536)`, labelled an estimate because
    the output reserve and config overrides are not visible to the
    client), remaining tokens, and **Compact session**, which runs the
    official `/compact` command after an inline confirmation and is
    disabled while the agent is running. A **warning limit** selector
    (Follow DSH, 50%, 60%, 70%, 80% or 90% of the window, remembered in
    `localStorage`) shows the token threshold and remaining tokens, and
    turns the status and Compact button red once passed. It is a plugin
    reminder only: DSH rc.1 exposes no API for plugins to change the
    built-in auto-compact threshold, so DSH still compacts on its own
    threshold, which may be earlier than your chosen limit.
  - **Changes** — `+additions −deletions`, changed/untracked/binary file
    counts for Git workspaces, and a **Create PR** button that only opens
    the GitHub compare page when the branch is pushed and differs from
    the base branch; otherwise it is disabled with the reason. Nothing is
    pushed and no PR is created for you.
- **Scrollbars** — transparent track, slim rounded grey thumb (10px hit
  area, 6px visible), darker on hover/active, in both schemes.

![Settings rows for appearance, accent colour and language](docs/images/en/settings.png)

*Settings → General: Appearance, Accent colour and the
Tiếng Việt / English / 中文 language row.*

![Environment cards collapsed to summaries](docs/images/en/environment-collapsed.png)

*Every card collapses to a one-line summary; the state is remembered.*

![Auto-compact card with warning-limit selector](docs/images/en/environment-autocompact.png)

*Auto-compact card: Follow DSH / 50–90% warning limit, token threshold and
remaining tokens. Screenshots use an isolated demo workspace and sample
data only.*

## Requirements

- DSH `>=0.3.0-rc.1 <0.4.0-0` (verified against 0.3.0-rc.1), profile
  `web`.
- No runtime dependencies. `@deepseek-ai/cordis` is a peer dependency
  provided by DSH; client services are injected by the host.

## Install

From a local checkout:

```sh
dsh plugin --profile web add file:/path/to/dsh-theme-soft
```

Once the GitHub repository is published, the same install works with the
GitHub shorthand:

```sh
dsh plugin --profile web add github:trhieu6179/dsh-theme-soft
```

Then restart the DSH service and reload the page. Pick Light, Dark or
System in **Settings → General → Appearance**, an accent colour and a
language in the two plugin rows under it, and open the Environment column
with the **Environment** button at the top-right of the session header or
the **Env** entry in the right-sidebar guide.

Upgrading from the separate `dsh-context-panel` plugin: install this
plugin, then remove `dsh-context-panel` from the profile so only the
header Environment button remains.

## Remove

```sh
dsh plugin --profile web remove dsh-theme-soft
```

Removing the plugin removes the token-override layer, stylesheets,
settings rows, Environment tab, header button and the Vietnamese
language-pack registration, and restores the stock right-column expand
button. Your Appearance preference is never written by this plugin;
accent/language/card/compact-limit choices stay in `localStorage` and are ignored while
the plugin is absent.

## Security, privacy and transparency

This plugin is meant to be auditable by a sceptical reader. The table
below states only what the code actually does; verify it in
[`lib/client.js`](lib/client.js), [`src/index.js`](src/index.js) and
[`src/environment.js`](src/environment.js), and with `npm test`.

| Area | What happens |
| --- | --- |
| Reads | Session context projections; MCP manager status stream; Plugin Manager bundle list + Loader phases; skills catalog; the workspace registry row for the current session; existence (names only) of instruction/memory files; Git metadata (branch, change counts, credential-free GitHub owner/repo). |
| Writes | Four `localStorage` keys (accent, language, card state, compact warning limit); the DSH locale preference when you pick a language; DOM style/token layers; the official `/compact` command only after you confirm. Nothing else is written. |
| Network | Same-origin `fetch` to the plugin's own authenticated host routes (`/theme-soft/api/bootstrap`, `/theme-soft/api/environment`). No external network calls. **Create PR** only opens a GitHub compare link when you click it. |
| Telemetry | None. No analytics, no beacons, no error reporting. |
| System commands | The host runs `git` via `execFile` with fixed argv (no shell, no interpolation), a 3-second timeout, hooks/fsmonitor/pager disabled and a scrubbed environment. Read-only queries only. |
| Never shown | Tokens, API keys, headers, env values, credential-bearing URLs, source paths of plugins, MCP authorization data, file contents, session or client content. MCP/plugin data is sanitised to name/state/count/version before rendering, with tests using fake secrets. |
| Host routes | Authenticated (`auth: 'required'`), CSRF token + Origin checked. The workspace is resolved on the host from the session id through the registry; client-supplied paths are never trusted, and the Git top-level must contain the workspace. |
| Install scripts | None: no `preinstall`/`install`/`postinstall`/`prepare`, no runtime dependencies, no minified or obfuscated code. The package `files` whitelist ships only `src`, `lib`, `cordis.patch.yml`, the three READMEs and `LICENSE`. |

Audit it yourself:

```sh
npm test
grep -RnE "fetch\(|XMLHttpRequest|WebSocket|sendBeacon" lib src
grep -RnE "execFile|spawn|child_process" lib src
```

One honest limit: DSH plugins run with the privileges of the DSH process,
so any plugin — including this one — should be read before installation.
This README does not promise absolute safety; it tells you exactly where
to look.

## Mechanism

The client half registers one token-override layer through the official
`ctx.theme.overrideTokens(source, tokens)` service; every token carries a
`{ light, dark }` pair, so the stock Appearance preference re-skins the
whole UI from the same layer. Elevation shadows, the mesh ground, glass
surfaces and corner-blush pills live in one small injected `<style>`
using verified rc.1 hooks. The accent and language rows register into
the official `settings.general.item` list slot (orders 12 and 13). The
Environment column is a page tab type registered through
`ctx.sidebarRightTabs` with its body in the `sidebar.right.pane.tab` seat
— the same mechanism the shipped Files/Terminal/Browser tabs use. The
header button registers into `conversation.session.header.utilities`;
the stock expand button is shadowed in the single
`conversation.session.header.corner` slot at priority −1 with an empty
component (official slot shadowing; the disposer restores it). Language
sync uses the official locale service (`ctx.locale`): `addLanguage` for
Vietnamese, `register` for dictionaries, `setLocale`/`subscribe` for
two-way sync. Context numbers come from session projections; MCP state
from the manager watch stream; plugin state from the Plugin Manager
joined with Loader phases; workspace/Git facts from the plugin's own
authenticated read-only host route. No agent tools, no prompt sections.

Known data limits on DSH 0.3.0-rc.1: the context breakdown cannot split
MCP tools, skills or memory files out of the tools/system groups;
per-tool MCP names and eager/deferred loading mode are not in the
manager's status stream, so rows show counts and state only; plugin tool
contribution counts are not exposed reliably, so they are not guessed;
the auto-compact threshold is an upper-bound estimate; stock DSH areas
without a Vietnamese dictionary fall back to English.

## Development

```sh
npm test   # node --test: tokens, contrast, accents, dictionaries,
           # language sync, cards, MCP/plugin sanitising, header toggle,
           # Git metadata, host route, package cleanliness
```

Repository layout:

```text
lib/client.js          client half: theme, settings rows, Environment column
src/index.js           host half: authenticated read-only routes
src/environment.js     workspace/Git metadata collection (read-only)
tests/                 node:test suites
docs/images/              README screenshots by language: vi/, en/, zh-CN/ (demo data only)
cordis.patch.yml       bundle patch registering the plugin
```

Screenshots use an isolated DSH instance with demo workspace/session data
only — no real workspace, customer or chat content.

## Changelog

- **v0.8.6** — Selected form chips (schedule Weekday pills and
  similar toggle pills) now invert black/white with bold text and a
  clear ring; unselected chips stay pale. Previously every pill wore
  the same soft blush, so the selected day was indistinguishable.
- **v0.8.5** — The stock session-panel list toggle next to the
  Environment pill is hidden; the Environment column replaces that
  panel, so the header keeps one panel button. Menus and popovers
  (slash menu included) are near-opaque in light and dark so chat text
  no longer shows through.
- **v0.8.4** — Interface language Tiếng Việt / English / 中文 in
  Settings, synced two-way with the DSH locale service (Vietnamese
  registered as a language pack; stock areas without a Vietnamese
  dictionary fall back to English). The stock right-column expand button
  is shadowed so the header keeps exactly one Environment button.
  Trilingual README with screenshots, LICENSE file, `.gitignore`, and a
  security/transparency audit section. Host PR reasons are now codes the
  client translates.
- **v0.8.3** — Environment column divided into floating cards, each
  independently collapsible with a summary while closed; card state
  persists. Compact status badges, plain Plugins summary, tab label
  shortened to **Env**.
- **v0.8.2** — Environment button moved to the top-right of the session
  header; Plugins section added under Connections/MCP; instruction-file
  detection covers neutral instruction files only.
- **v0.8.1** — Compact reads the official outcome shape; Git runs with a
  fixed safe prefix and scrubbed environment; host routes register
  through optional injection so headless profiles still load the theme.
- **v0.8.0** — Merged the former context panel into this plugin as an
  Environment column in the native right sidebar: workspace/branch,
  Instructions/Memory rows, live MCP list, Skills, context composition
  with auto-compact estimate, Compact session, Git changes, Create PR.
- **v0.7.0** — Light and dark finished to the same standard; accent
  colour picker with six colours, applied live and persisted.
- **v0.6.x** — Restrained white/black direction, mesh ground, scrollbar
  restyle, full-viewport ground covering right column and terminal.
- **v0.1.0–v0.5.0** — Soft UI token layer, raised cards, liquid glass,
  corner-blush pills, background texture iterations.

## License

MIT © 2026 TrHieu6179 — see [LICENSE](LICENSE).

This plugin is not an official DeepSeek or Anthropic product and is not affiliated with Claude. DSH, DeepSeek and Claude names and trademarks belong to their respective owners; the MIT license covers only this plugin's source code and documentation.
