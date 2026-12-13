import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

function memoryStorage(initial = {}) {
  const data = { ...initial }
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v) },
    data,
  }
}

function loadClient(storage = memoryStorage()) {
  const code = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
  let captured = null
  const window = {
    __ModuleLoader__: {
      load(def) { captured = def },
    },
  }
  vm.runInNewContext(code, { window, localStorage: storage })
  assert.ok(captured, 'client must register with __ModuleLoader__')
  assert.equal(captured.id, 'dsh-theme-soft')
  const React = {
    createElement: (type, props, children) => ({ type, props: props || {}, children }),
    useState: (init) => [init, () => {}],
    useEffect: () => {},
  }
  const require = (name) => {
    if (name === 'react') return React
    throw new Error(`unexpected require: ${name}`)
  }
  return captured.factory(require)
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

test('client injects theme+slots+sidebar, registers override layer, settings row, environment tab and header button', () => {
  const client = loadClient()
  assert.deepEqual([...client.inject], ['theme', 'slots', 'sidebarRight', 'sidebarRightTabs'])
  const calls = []
  const slotRegs = []
  const tabDefs = []
  const ctx = {
    effect(fn, label) { assert.match(label, /theme-soft/); return fn() },
    theme: {
      overrideTokens(source, tokens) {
        calls.push({ source, tokens })
        return () => {}
      },
    },
    sidebarRight: { isExpanded: () => false, active: () => null, openTab() {}, toggleExpanded() {} },
    sidebarRightTabs: {
      register(definition) { tabDefs.push(definition); return () => {} },
    },
    slots: {
      inject(name, register) {
        assert.ok(['settings.general.item', 'sidebar.right.pane.tab', 'conversation.session.header.utilities', 'conversation.session.header.corner'].includes(name), name)
        return register()
      },
      register(options, component) {
        slotRegs.push({ options, component })
        return () => {}
      },
    },
  }
  client.apply(ctx)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].source, 'dsh-theme-soft')
  // Default accent is rose: token layer carries the rose values.
  assert.equal(calls[0].tokens['--dsw-alias-appearance-selected-fill'].light, '#f3dfe5')
  assert.equal(slotRegs.length, 5)
  assert.equal(slotRegs[0].options.name, 'settings.general.item')
  assert.equal(slotRegs[0].options.id, 'theme-soft-accent')
  assert.equal(slotRegs[0].options.order, 12)
  assert.equal(typeof slotRegs[0].component, 'function')
  assert.equal(slotRegs[1].options.id, 'theme-soft-language')
  assert.equal(slotRegs[1].options.order, 13)
  // The stock right-column expand button is shadowed in its single
  // corner slot (lowest priority renders) so only one header button
  // opens the right column.
  assert.equal(slotRegs[2].options.name, 'conversation.session.header.corner')
  assert.equal(slotRegs[2].options.priority, -1)
  assert.equal(slotRegs[2].component(), null)
  // Environment is one native right-sidebar page tab; its only toggle
  // is the header utility at the top-right (no composer-dock pill).
  assert.equal(tabDefs.length, 1)
  assert.equal(tabDefs[0].id, 'dsh-theme-soft/environment')
  assert.equal(tabDefs[0].kind, 'theme-soft-environment')
  assert.equal(tabDefs[0].guide[0].order, 40)
  assert.equal(tabDefs[0].title(), 'Env')
  assert.equal(tabDefs[0].guide[0].title(), 'Env')
  assert.equal(slotRegs[3].options.name, 'sidebar.right.pane.tab')
  assert.equal(slotRegs[3].options.key, 'dsh-theme-soft/environment')
  assert.equal(slotRegs[4].options.name, 'conversation.session.header.utilities')
  assert.equal(slotRegs[4].options.id, 'theme-soft-environment')
  assert.equal(slotRegs[4].options.order, -4)
})

test('every token is a --dsw-* name with a { light, dark } string pair', () => {
  const { TOKENS } = loadClient()
  const names = Object.keys(TOKENS)
  assert.ok(names.length >= 60, `expected a full palette, got ${names.length} tokens`)
  for (const [name, value] of Object.entries(TOKENS)) {
    assert.match(name, /^--dsw-[a-z0-9-]+$/, name)
    assert.equal(typeof value.light, 'string', name)
    assert.equal(typeof value.dark, 'string', name)
    assert.ok(value.light.length > 0 && value.dark.length > 0, name)
  }
})

test('key surfaces and accent tokens are present', () => {
  const { TOKENS } = loadClient()
  for (const name of [
    '--dsw-alias-bg-base',
    '--dsw-alias-bg-layer-1',
    '--dsw-specific-sidebar-fill',
    '--dsw-specific-sidebar-nav-item-active',
    '--dsw-alias-brand-primary',
    '--dsw-alias-button-primary-fill',
    '--dsw-alias-state-success-primary',
    '--dsw-alias-label-primary',
    '--dsw-radius-md',
    '--dsw-radius-lg',
    '--dsw-shadow-lv2',
  ]) {
    assert.ok(TOKENS[name], `missing ${name}`)
  }
})

test('light palette contrast is readable', () => {
  const { TOKENS } = loadClient()
  const light = (name) => TOKENS[name].light
  // Body text on canvas and on white cards: strong contrast.
  assert.ok(contrast(light('--dsw-alias-label-primary'), light('--dsw-alias-bg-base')) >= 7)
  assert.ok(contrast(light('--dsw-alias-label-primary'), light('--dsw-alias-bg-layer-1')) >= 7)
  // Secondary text still passes AA for normal text.
  assert.ok(contrast(light('--dsw-alias-label-secondary'), light('--dsw-alias-bg-base')) >= 4.5)
  assert.ok(contrast(light('--dsw-alias-label-secondary'), light('--dsw-alias-bg-layer-1')) >= 4.5)
  // v0.6.0 YouTube buttons: white text on black primary, black text
  // on #f2f2f2 secondary, both strong.
  assert.ok(contrast('#ffffff', light('--dsw-alias-button-primary-fill')) >= 7)
  assert.ok(contrast(light('--dsw-alias-label-primary'), light('--dsw-alias-button-elevated-fill')) >= 7)
  assert.ok(contrast(light('--dsw-alias-label-primary'), '#e5e5e5') >= 7)
  // Link colour passes AA on white.
  assert.ok(contrast(light('--dsw-alias-link'), '#ffffff') >= 4.5)
  // v0.6.0: text readable over the faint rose corner wash composite.
  assert.ok(contrast(light('--dsw-alias-label-primary'), '#fdf0f4') >= 7)
  assert.ok(contrast(light('--dsw-alias-label-secondary'), '#fdf0f4') >= 4.5)
})

test('dark column stays legible if the user switches preference', () => {
  const { TOKENS } = loadClient()
  const dark = (name) => TOKENS[name].dark
  assert.ok(contrast(dark('--dsw-alias-label-primary'), dark('--dsw-alias-bg-base')) >= 7)
  assert.ok(contrast(dark('--dsw-alias-label-secondary'), dark('--dsw-alias-bg-layer-1')) >= 4.5)
})

test('v0.6.0 white ground: clean canvas, YouTube buttons, neutral shadows', () => {
  const { TOKENS } = loadClient()
  const light = (name) => TOKENS[name].light
  const dark = (name) => TOKENS[name].dark
  // White canvas, white cards, neutral grey layers.
  assert.equal(light('--dsw-alias-bg-base'), '#fcfcfc')
  assert.equal(light('--dsw-alias-card-fill'), '#ffffff')
  assert.equal(light('--dsw-alias-bg-layer-3'), '#f2f2f2')
  // Sidebar is white glass tint.
  assert.match(light('--dsw-specific-sidebar-fill'), /^rgba\(255, 255, 255, 0\.72\)$/)
  assert.equal(light('--dsw-menu-surface-fill'), 'rgba(255, 255, 255, 0.97)')
  assert.equal(dark('--dsw-menu-surface-fill'), 'rgba(33, 33, 33, 0.97)')
  assert.equal(light('--dsw-specific-menu'), 'rgba(255, 255, 255, 0.97)')
  assert.equal(dark('--dsw-specific-menu'), 'rgba(33, 33, 33, 0.97)')
  assert.match(light('--dsw-specific-input-major'), /^rgba\(/)
  // YouTube buttons via tokens: black primary, #f2f2f2 secondary,
  // hover one step darker, red only as small accent, no orange left.
  assert.equal(light('--dsw-alias-button-primary-fill'), '#0f0f0f')
  assert.equal(light('--dsw-alias-button-primary-hover'), '#272727')
  assert.equal(light('--dsw-alias-brand-primary-invert'), '#ffffff')
  assert.equal(light('--dsw-alias-button-elevated-fill'), '#f2f2f2')
  assert.equal(light('--dsw-alias-button-floating-hover'), '#e5e5e5')
  assert.equal(light('--dsw-alias-trajectory-accent'), '#ff0033')
  assert.equal(light('--dsw-alias-label-primary'), '#0f0f0f')
  assert.equal(light('--dsw-alias-label-secondary'), '#595959')
  for (const v of Object.values(TOKENS)) {
    assert.ok(!v.light.includes('#ea580c') && !v.light.includes('#f97316'))
  }
  // Dark column mirrors YouTube dark.
  assert.equal(dark('--dsw-alias-bg-base'), '#0f0f0f')
  assert.equal(dark('--dsw-alias-button-primary-fill'), '#f1f1f1')
  assert.equal(dark('--dsw-alias-brand-primary-invert'), '#0f0f0f')
  assert.equal(dark('--dsw-alias-button-elevated-fill'), '#272727')
  assert.ok(contrast('#0f0f0f', dark('--dsw-alias-button-primary-fill')) >= 7)
  // Neutral shadows, dense-text surfaces near-solid.
  assert.match(light('--dsw-shadow-lv1'), /rgba\(0, 0, 0, 0\.08\)$/)
  assert.match(light('--dsw-alias-markdown-code-block'), /^#[0-9a-f]{6}$/)
})

test('elevation stylesheet redeclares stock elevation tokens and selected rows', () => {
  const client = loadClient()
  for (const token of ['--dsw-elevation-stroke', '--dsw-elevation-panel', '--dsw-elevation-prominent', '--dsw-elevation-soft']) {
    assert.ok(client.ELEVATION_CSS.includes(token + ':'), token)
  }
  assert.ok(client.ELEVATION_CSS.includes('[class*="_sessionRow"][class*="_selected"]'))
  assert.ok(client.ELEVATION_CSS.includes('data-ds-dark-theme'))
})

test('v0.6.4 glass stylesheet: mesh ground, liquid glass, fallbacks, no motion', () => {
  const client = loadClient()
  const css = client.GLASS_CSS
  // White mesh ground on the frame, web only; strong red glow gone.
  assert.ok(css.includes('radial-gradient'))
  assert.ok(!css.includes('rgba(244, 63, 94, 0.36)'))
  assert.ok(!css.includes('rgba(220, 38, 38, 0.32)'))
  assert.ok(css.includes('rgba(244, 114, 182, 0.075)'))
  assert.ok(css.includes('html:not([data-platform])'))
  assert.ok(css.includes('[class*="_frame"]:has([class*="_sidebarCol"])::before'))
  // Liquid glass surfaces with blur + saturate and specular edges.
  for (const sel of ['[class*="_sidebarCol"]', 'header[data-window-drag]', '[data-composer-card]',
    '[class*="_material"]', '[role="dialog"][aria-modal="true"]', '[class*="_pill"]']) {
    assert.ok(css.includes(sel), sel)
  }
  assert.ok(css.includes('backdrop-filter: blur(20px) saturate(170%)'))
  assert.ok(css.includes('backdrop-filter: blur(22px) saturate(175%)'))
  // v0.8.5: slash/context menus and popovers near-opaque, both themes.
  for (const sel of ['[data-trigger-menu]', '[data-menu-popup]', '[data-context-menu]', '[data-quote-popover]']) {
    assert.ok(css.includes(sel), sel)
  }
  assert.ok(css.includes('background: rgba(255, 255, 255, 0.97);'))
  assert.ok(css.includes('background: rgba(33, 33, 33, 0.97);'))
  assert.ok(css.includes('-webkit-backdrop-filter'))
  assert.ok(css.includes('inset 0 1px 0 rgba(255, 255, 255,'))
  // Fallbacks for no-backdrop-filter and reduced transparency.
  assert.ok(css.includes('@supports not ((backdrop-filter: blur(1px))'))
  assert.ok(css.includes('@media (prefers-reduced-transparency: reduce)'))
  // Static glow only: no animation of any kind.
  assert.ok(!css.includes('@keyframes'))
  assert.ok(!css.includes('animation:'))
  assert.ok(!css.includes('transition:'))
})

test('v0.4.1 rose corner-blush pill: gradient, no ring, selectors, contrast', () => {
  const client = loadClient()
  const css = client.GLASS_CSS
  // Corner blush only: radial pink at the top-left fading out fast,
  // near-white glass underneath, no pink wash over the whole pill.
  assert.ok(css.includes('radial-gradient(58% 190% at 4% -35%, rgba(247, 168, 189, 0.62) 0%'))
  assert.ok(css.includes('rgba(249, 196, 209, 0) 62%)'))
  assert.ok(css.includes('linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%'))
  assert.ok(!css.includes('rgba(248, 201, 213'))
  assert.ok(css.includes('border-radius: 999px'))
  // No visible border ring around pills (user feedback v0.4.0).
  assert.ok(!css.includes('inset 0 0 0 1px rgba(214, 140, 160'))
  assert.ok(!css.includes('border-color: rgba(214, 140, 160'))
  assert.ok(css.includes('border-color: transparent;'))
  // Verified rc.1 hooks for selected row, tabs, pills, chip, tags.
  for (const sel of ['[class*="_sessionRow"][class*="_selected"]',
    '[class*="_tab"][aria-selected="true"]', '[class*="_tabActive"]',
    '[class*="_detailTabActive"]', '[class*="_filterTabActive"]',
    '[class*="_sourceTabActive"]', '[class*="_pill"]',
    '[class*="_chipActive"]', '[class*="_tag"][data-tone="neutral"]']) {
    assert.ok(css.includes(sel), sel)
  }
  // Dark column rose pill present.
  assert.ok(css.includes('radial-gradient(58% 190% at 4% -35%, rgba(251, 113, 133, 0.42) 0%'))
  // Near-black text readable on the strongest corner pink
  // (composited approx #f8c9d5) and light text on the dark pill.
  const { TOKENS } = client
  assert.ok(contrast(TOKENS['--dsw-alias-label-primary'].light, '#f8c9d5') >= 7)
  assert.ok(contrast(TOKENS['--dsw-alias-label-secondary'].light, '#f8c9d5') >= 4.5)
  assert.ok(contrast(TOKENS['--dsw-alias-label-primary'].dark, '#4a2430') >= 7)
  // Appearance-selected keeps the rose tint; ghost active is YouTube grey.
  assert.equal(TOKENS['--dsw-alias-appearance-selected-fill'].light, '#f3dfe5')
  assert.equal(TOKENS['--dsw-alias-button-ghost-active-fill'].light, '#e5e5e5')
  // v0.8.6: selectable chips invert when selected (schedule Weekday
  // pills were indistinguishable); unselected stay pale, both themes.
  for (const sel of ['button[class*="_pill"][aria-pressed="true"]',
    'button[class*="_pill"][aria-pressed="false"]',
    'button[class*="_pill"][class*="_active"]',
    '[class*="_chipActive"][class*="_chipActive"]',
    'button[class*="_pill"][data-state="checked"]',
    'button[class*="_selected"]:not([class*="_sessionRow"])']) {
    assert.ok(css.includes(sel), sel)
  }
  assert.ok(css.includes('background: #0f0f0f;'))
  assert.ok(css.includes('background: #f1f1f1;'))
  assert.ok(css.includes('font-weight: 650;'))
  assert.ok(contrast('#ffffff', '#0f0f0f') >= 7)
  assert.ok(contrast('#0f0f0f', '#f1f1f1') >= 7)
  // Primary CTA is YouTube black (v0.6.0).
  assert.equal(TOKENS['--dsw-alias-button-primary-fill'].light, '#0f0f0f')
})

test('v0.6.4 mesh background: soft wash + grain, no marble lines', () => {
  const client = loadClient()
  const css = client.GLASS_CSS
  // Soft mesh wash + ultra-fine grain, no external fetch, no line work.
  assert.ok(css.includes('data:image/svg+xml'))
  assert.ok(css.includes('feTurbulence'))
  assert.ok(!css.includes("width=\'720\'"))
  assert.ok(!css.includes('stroke-linecap'))
  assert.ok(css.includes('radial-gradient(900px 620px at 0% -10%'))
  assert.ok(css.includes('rgba(148, 163, 184, 0.065)'))
  assert.ok(!css.includes('url(http') && !css.includes('https://'))
  // v0.5.0 dot grid and contour rings removed.
  assert.ok(!css.includes('rgba(190, 70, 80, 0.1)'))
  assert.ok(!css.includes('repeating-radial-gradient'))
  assert.ok(css.includes('background-size: 160px 160px, auto, auto, auto;'))
  // Static, never intercepts clicks.
  assert.ok(css.includes('pointer-events: none;'))
  assert.ok(!css.includes('@keyframes'))
  assert.ok(!css.includes('animation:'))
  assert.ok(!css.includes('transition:'))
  // Text readable over the white mesh composite.
  const { TOKENS } = client
  assert.ok(contrast(TOKENS['--dsw-alias-label-primary'].light, '#fcfcfc') >= 7)
  assert.ok(contrast(TOKENS['--dsw-alias-label-secondary'].light, '#fcfcfc') >= 4.5)
})

test('package version is 0.8.6', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(pkg.version, '0.8.6')
  assert.equal(pkg.name, 'dsh-theme-soft')
})

test('v0.6.1 ground covers full viewport, right column and terminal', () => {
  const { GLASS_CSS: css } = loadClient()
  // Fixed full-viewport ground, veins repeating to the bottom edge,
  // faint rose wash in both far corners.
  assert.ok(css.includes('position: fixed;'))
  assert.ok(css.includes('background-size: 160px 160px, auto, auto, auto;'))
  assert.ok(css.includes('radial-gradient(980px 700px at 92% 112%'))
  // Opaque stock layers that hid the ground go transparent:
  // centre/right columns, composer seat, dockkit empty-tab host.
  for (const sel of ['[class*="_centerCol"]', '[class*="_rightbarCol"]',
    '[class*="_composerSeat"]', '[class*="_emptyTabHost"]',
    '[class*="_guide"]', '[class*="_paneBody"]']) {
    assert.ok(css.includes(sel), sel)
  }
  assert.ok(css.includes('rgba(252, 252, 252, 0.55) 36px'))
  // Right-column guide cards: white glass, near-invisible border.
  assert.ok(css.includes('[class*="_rightbarCol"] :is([class$="_entry"]'))
  assert.ok(css.includes('border-color: rgba(0, 0, 0, 0.05);'))
  // Terminal screen carries the mesh wash over the canvas colour so
  // xterm theme colours stay anchored; rows/viewport transparent.
  assert.ok(css.includes('[class*="_screen"]:has(.xterm)'))
  assert.ok(css.includes('background-color: #fcfcfc;'))
  assert.ok(css.includes('background-color: #0f0f0f;'))
  assert.ok(css.includes('.xterm-viewport'))
  assert.ok(css.includes('.xterm-rows'))
})

test('v0.6.2 scrollbars: transparent track, grey rounded thumb, no pink rail', () => {
  const client = loadClient()
  const css = client.GLASS_CSS
  const { TOKENS } = client
  // Ground layer scoped to the AppFrame frame only, so it cannot
  // leak into the turn-rail frame and paint it pink (user screenshot).
  assert.ok(css.includes('[class*="_frame"]:has([class*="_sidebarCol"])::before'))
  assert.ok(!css.includes('[class*="_frame"]:not([class*="_frameMount"])::before'))
  // 10px hit area, 2px transparent thumb border = 6px visible thumb.
  assert.ok(css.includes('--dsh-scrollbar-width: 10px;'))
  assert.ok(css.includes('--dsh-scrollbar-thumb-border: 2px;'))
  assert.ok(css.includes('::-webkit-scrollbar-track'))
  assert.ok(css.includes('::-webkit-scrollbar-corner'))
  assert.ok(css.includes('::-webkit-scrollbar-thumb:active'))
  assert.ok(css.includes('background-clip: content-box;'))
  // Firefox standard path gated so WebKit pseudo rules survive.
  assert.ok(css.includes('@supports not selector(::-webkit-scrollbar)'))
  assert.ok(css.includes('scrollbar-width: thin;'))
  assert.ok(css.includes('scrollbar-color: var(--dsh-scrollbar-thumb) transparent;'))
  // Thumb tokens neutral grey, darker on hover, no pink anywhere.
  assert.equal(TOKENS['--dsw-alias-scrollbar-bg-l1'].light, '#c9c9c9')
  assert.equal(TOKENS['--dsw-alias-scrollbar-hover-l1'].light, '#a3a3a3')
  assert.equal(TOKENS['--dsw-alias-scrollbar-bg-l1'].dark, '#4d4d4d')
  assert.equal(TOKENS['--dsw-alias-scrollbar-hover-l1'].dark, '#6e6e6e')
  // Turn rail: transparent frame/scroller/marks, faint ticks,
  // black active tick (white in dark column).
  assert.ok(css.includes('[class*="_scroller"]:has([class*="_marks"])'))
  assert.ok(css.includes('background: rgba(0, 0, 0, 0.18);'))
  assert.ok(css.includes('[class*="_markActive"]::before'))
  assert.ok(css.includes('background: #0f0f0f;'))
  assert.ok(css.includes('background: rgba(255, 255, 255, 0.22);'))
})

test('v0.6.4 mesh wash, no marble, chat root transparent via slot wrapper', () => {
  const { GLASS_CSS: css, TOKENS } = loadClient()
  // Marble line work removed entirely (user: ugly and messy).
  for (const frag of ['rgba(100,100,112,0.24)', 'rgba(235,130,160,0.26)',
    'M-40 360 C140 300', '520px 520px', 'stroke-linecap']) {
    assert.ok(!css.includes(frag), frag)
  }
  // Soft rose/grey mesh washes + ultra-fine grain, light and dark,
  // frame and terminal.
  for (const frag of ['rgba(244, 114, 182, 0.075)', 'rgba(148, 163, 184, 0.065)',
    'rgba(251, 207, 232, 0.07)', 'rgba(225, 29, 72, 0.10)',
    'background-size: 160px 160px, auto, auto, auto;']) {
    assert.ok(css.includes(frag), frag)
  }
  assert.equal((css.match(/radial-gradient\(900px 620px/g) || []).length, 4)
  // Regression: ConversationRoot .root paints bg-base and sits
  // inside the slot renderer's [data-slot="main"] Anchor wrapper,
  // so the transparent rule must go through that wrapper. The old
  // direct-child selector never matched and the opaque root hid
  // the ground in the chat frame only (user screenshot).
  assert.ok(css.includes('[class*="_mainPanel"] [data-slot="main"] > [data-phase],'))
  assert.ok(!css.includes('[class*="_mainPanel"] > [data-phase]'))
  // Text readable over the strongest mesh composite.
  assert.ok(contrast(TOKENS['--dsw-alias-label-primary'].light, '#fdf0f6') >= 7)
  assert.ok(contrast(TOKENS['--dsw-alias-label-secondary'].light, '#fdf0f6') >= 4.5)
})

test('v0.7.0 accents: six colours, rose default, persistence', () => {
  const storage = memoryStorage()
  const client = loadClient(storage)
  assert.deepEqual([...client.ACCENT_ORDER],
    ['rose', 'blue', 'green', 'orange', 'purple', 'neutral'])
  assert.equal(client.DEFAULT_ACCENT, 'rose')
  assert.equal(client.getAccentId(), 'rose')
  for (const id of client.ACCENT_ORDER) {
    assert.ok(client.isAccentId(id), id)
    for (const lang of client.LANGUAGE_ORDER) assert.ok(client.MESSAGES[lang]['accent.' + id].length > 0, id)
    assert.match(client.ACCENTS[id].swatch, /^#[0-9a-f]{6}$/, id)
  }
  assert.ok(!client.isAccentId('pink'))
  assert.ok(!client.isAccentId(null))
  // Save / restore round-trip; invalid saved value falls back to rose.
  client.saveAccentId('purple', storage)
  assert.equal(client.loadAccentId(storage), 'purple')
  assert.equal(loadClient(storage).getAccentId(), 'purple')
  const bad = memoryStorage({ 'dsh-theme-soft:accent': 'not-a-colour' })
  assert.equal(client.loadAccentId(bad), 'rose')
  assert.equal(loadClient(bad).getAccentId(), 'rose')
  // Throwing storage (private mode) never breaks loading.
  const throwing = { getItem() { throw new Error('denied') }, setItem() { throw new Error('denied') } }
  assert.equal(client.loadAccentId(throwing), 'rose')
  client.saveAccentId('blue', throwing)
})

test('v0.7.0 every accent x light/dark: tokens, contrast, buttons unchanged', () => {
  const client = loadClient()
  const ROSE_LITERALS = [
    'rgba(244, 114, 182, 0.075)', 'rgba(251, 207, 232, 0.07)',
    'rgba(225, 29, 72, 0.10)', 'rgba(190, 24, 93, 0.09)',
    'rgba(247, 168, 189, 0.62)', 'rgba(249, 196, 209, 0.3)',
    'rgba(245, 150, 176, 0.72)', 'rgba(251, 113, 133, 0.42)',
    'rgba(160, 60, 80, 0.12)',
  ]
  for (const id of client.ACCENT_ORDER) {
    const a = client.ACCENTS[id]
    const tokens = client.buildTokens(id)
    const css = client.buildGlassCss(id)
    // Primary buttons stay YouTube black/white in every accent.
    assert.equal(tokens['--dsw-alias-button-primary-fill'].light, '#0f0f0f', id)
    assert.equal(tokens['--dsw-alias-button-primary-fill'].dark, '#f1f1f1', id)
    assert.equal(tokens['--dsw-alias-button-elevated-fill'].light, '#f2f2f2', id)
    assert.equal(tokens['--dsw-alias-button-elevated-fill'].dark, '#272727', id)
    // Accent tokens carry this colour in both schemes.
    assert.equal(tokens['--dsw-focus-ring-color'].light, a.accentLight, id)
    assert.equal(tokens['--dsw-focus-ring-color'].dark, a.accentDark, id)
    assert.equal(tokens['--dsw-alias-link'].light, a.linkLight, id)
    assert.equal(tokens['--dsw-alias-link'].dark, a.linkDark, id)
    assert.equal(tokens['--dsw-alias-appearance-selected-fill'].light, a.selectedLight, id)
    assert.equal(tokens['--dsw-alias-appearance-selected-fill'].dark, a.selectedDark, id)
    assert.equal(tokens['--dsw-alias-bg-multi-select'].light, a.multiLight, id)
    assert.equal(tokens['--dsw-alias-bg-multi-select'].dark, a.multiDark, id)
    // Link/accent readable: AA on white (light) and on #0f0f0f (dark).
    assert.ok(contrast(a.linkLight, '#ffffff') >= 4.5, `${id} link light`)
    assert.ok(contrast(a.linkDark, '#0f0f0f') >= 4.5, `${id} link dark`)
    assert.ok(contrast(a.accentLight, '#ffffff') >= 3, `${id} accent light`)
    assert.ok(contrast(a.accentDark, '#0f0f0f') >= 3, `${id} accent dark`)
    // Selected-fill text readable in both schemes.
    assert.ok(contrast('#0f0f0f', a.selectedLight) >= 7, `${id} selected light`)
    assert.ok(contrast('#f1f1f1', a.selectedDark) >= 7, `${id} selected dark`)
    // Stylesheet: this accent's wash + pill blush, both schemes,
    // selection colour, and no rose leftovers outside rose.
    assert.ok(css.includes(`rgba(${a.washRgbLight}, 0.075)`), `${id} wash light`)
    assert.ok(css.includes(`rgba(${a.washRgbDark}, 0.10)`), `${id} wash dark`)
    assert.ok(css.includes(`rgba(${a.pillRgbLight}, 0.62)`), `${id} pill light`)
    assert.ok(css.includes(`rgba(${a.pillRgbDark}, 0.42)`), `${id} pill dark`)
    assert.ok(css.includes('::selection'), `${id} selection`)
    assert.ok(css.includes('data-ds-dark-theme'), `${id} dark rules`)
    if (id !== 'rose') {
      for (const lit of ROSE_LITERALS) {
        assert.ok(!css.includes(lit), `${id} still has rose literal ${lit}`)
      }
    }
  }
  // Rose build is exactly the shipped v0.6.4 stylesheet.
  assert.equal(client.buildGlassCss('rose'), client.GLASS_CSS)
  // Unknown accent falls back to rose everywhere.
  assert.equal(client.buildGlassCss('nope'), client.GLASS_CSS)
  assert.equal(client.buildTokens('nope')['--dsw-alias-link'].light, '#065fd4')
})

test('v0.7.0 dark scheme finished: text tiers AA, surfaces, terminal', () => {
  const { TOKENS, GLASS_CSS: css } = loadClient()
  const dark = (n) => TOKENS[n].dark
  const light = (n) => TOKENS[n].light
  for (const tier of ['primary', 'secondary', 'tertiary', 'caption']) {
    assert.ok(contrast(light(`--dsw-alias-label-${tier}`), '#fcfcfc') >= 4.5, `light ${tier}`)
    assert.ok(contrast(dark(`--dsw-alias-label-${tier}`), '#0f0f0f') >= 4.5, `dark ${tier}`)
    assert.ok(contrast(dark(`--dsw-alias-label-${tier}`), dark('--dsw-alias-bg-layer-1')) >= 4.5, `dark ${tier} on card`)
  }
  // Dark surfaces mirror light structure: glass sidebar/header/composer,
  // right-column cards + hover, terminal ground, scrollbar thumb.
  for (const frag of [
    'body[data-ds-dark-theme] [class*="_sidebarCol"]',
    'body[data-ds-dark-theme] header[data-window-drag]',
    'body[data-ds-dark-theme] [data-composer-card]',
    'body[data-ds-dark-theme] [class*="_rightbarCol"] :is([class$="_entry"]',
    'body[data-ds-dark-theme] [class*="_screen"]:has(.xterm)',
    'background-color: #0f0f0f;',
  ]) {
    assert.ok(css.includes(frag), frag)
  }
  assert.equal(dark('--dsw-alias-scrollbar-bg-l1'), '#4d4d4d')
  assert.equal(dark('--dsw-specific-bubble'), 'rgba(39, 39, 39, 0.92)')
})

test('v0.7.0 picker row renders six swatches and switches live', () => {
  const storage = memoryStorage()
  const client = loadClient(storage)
  const tokenCalls = []
  const ctx = {
    effect(fn) { return fn() },
    theme: { overrideTokens(source, tokens) { tokenCalls.push(tokens); return () => {} } },
    slots: { inject(name, register) { return register() }, register() { return () => {} } },
  }
  client.apply(ctx)
  assert.equal(tokenCalls.length, 1)
  const tree = client.AccentRow()
  const flat = JSON.stringify(tree)
  for (const label of ['Màu nhấn', 'Hồng', 'Xanh dương', 'Xanh lá', 'Cam', 'Tím', 'Trung tính']) {
    assert.ok(flat.includes(label), label)
  }
  // Find the swatch buttons in the element tree.
  const buttons = []
  const walk = (node) => {
    if (!node || typeof node !== 'object') return
    if (node.type === 'button') buttons.push(node)
    const kids = Array.isArray(node.children) ? node.children : [node.children]
    kids.forEach(walk)
  }
  walk(tree)
  assert.equal(buttons.length, 6)
  assert.equal(buttons[0].props['aria-pressed'], true)
  assert.equal(buttons[1].props['aria-pressed'], false)
  // Clicking blue re-registers tokens immediately and persists.
  buttons[1].props.onClick()
  assert.equal(client.getAccentId(), 'blue')
  assert.equal(storage.data['dsh-theme-soft:accent'], 'blue')
  assert.equal(tokenCalls.length, 2)
  assert.equal(tokenCalls[1]['--dsw-alias-link'].light, '#1d4ed8')
  assert.equal(tokenCalls[1]['--dsw-alias-button-primary-fill'].light, '#0f0f0f')
  // Invalid switch is ignored.
  client.setAccent('pink')
  assert.equal(client.getAccentId(), 'blue')
})
