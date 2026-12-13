window.__ModuleLoader__.load({
  id: 'dsh-theme-soft',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
    var React = require('react')

    // Soft UI SaaS light theme in the style of the 9Router dashboard.
    // v0.2.0 deepened the canvas/sidebar and strengthened the elevation
    // shadows after v0.1.0 read too flat. v0.3.0 keeps that raised-card
    // depth and adds, at the user's request, a red ambient glow behind
    // the whole frame plus iOS-style liquid glass surfaces (translucent
    // white, backdrop blur + saturate, specular top edge, soft inner
    // bottom shade) on the sidebar, conversation header, composer card,
    // menus, modal dialogs, pills and the selected sidebar row. The
    // palette shifted warm (rose-tinted canvas/borders/shadows) so the
    // red glow blends instead of fighting a cold blue-grey ground.
    // Dense text surfaces (code blocks, tables, long markdown) stay
    // near-solid for legibility. No animation anywhere.
    // v0.4.0 restyles selected/chrome pills after the user's reference
    // screenshot (YouTube Premium iOS selected tab). v0.4.1 corrects
    // it from the user's own screenshot: the pink is a corner blush
    // only (radial, top-left, fading out fast) over near-white glass,
    // not a pink wash over the whole pill, and there is no visible
    // border/outline ring; separation comes from the soft shadow and
    // specular top edge. Applied to the selected sidebar/search row,
    // selected tabs, pills, the active feedback chip and tags.
    // v0.5.0 textures the background only, at the user's request:
    // fine SVG grain, a sparse dot grid and faint contour rings are
    // layered over the red glow on the frame ::before (9Router-style
    // muted pattern ground). Static tiles, pointer-events none, low
    // alpha so text contrast is unchanged in practice.
    // v0.6.0 goes restrained, YouTube-style, at the user's request:
    // white canvas, marble-vein pattern instead of dots/contours/red
    // glow, black primary buttons with white text, #f2f2f2 secondary
    // buttons, transparent ghost buttons, YouTube red (#ff0033) only
    // as a small accent. The rose corner-blush pill stays as the one
    // soft accent. Dark column mirrors YouTube dark (#0f0f0f ground,
    // white primary buttons, #272727 chips).
    // v0.6.1 fixes the ground not covering short chats / the right
    // column / the terminal (user screenshots): the marble layer is
    // position:fixed over the whole viewport with veins repeating at
    // 560px and a faint rose wash in both far corners; the opaque
    // stock layers that hid it (composer seat gradient to solid
    // bg-base, dockkit empty-tab host over the right column) go
    // transparent; right-column guide entries become white glass;
    // the xterm screen carries the same marble over #fcfcfc (its
    // theme colours are read from computed background/color, so the
    // pattern shows through the DOM renderer rows).
    // v0.6.3 strengthened the marble veins (user: chat ground read
    // plain white). v0.6.4 removes those veins entirely (user:
    // ugly and messy, lines cutting through text) in favour of a
    // clean white ground with only a soft rose/grey mesh wash and
    // ultra-fine grain. It also fixes the real reason the chat
    // frame showed no pattern: ConversationRoot .root paints
    // bg-base, and the old transparent rule targeted
    // _mainPanel > [data-phase], but the slot renderer wraps the
    // main slot in an Anchor [data-slot="main"] between them, so
    // the rule never matched and the opaque root covered the
    // ground in the centre column only.
    // v0.6.2 restyles scrollbars (user screenshot: a pink block with
    // grey ticks). That block was not the scrollbar at all: the
    // ground ::before selector [class*="_frame"] also matched the
    // turn-rail frame (28px, contain:layout), so the fixed ground
    // layer was contained inside the rail and its rose corner wash
    // painted the whole strip pink. The ground is now scoped to the
    // AppFrame frame only (:has sidebar column). Scrollbars proper
    // become YouTube/iOS style: transparent track, 6px visible grey
    // thumb inside a 10px hit area, darker on hover/active; the
    // turn-rail ticks go faint grey with a black active tick.
    //
    // Mechanism: the official ctx.theme.overrideTokens layer from
    // @deepseek-ai/dsh-client-ui-theme, plus one injected <style> for
    // what tokens cannot reach (stock declares --dsw-elevation-* on
    // every element; the frame glow and backdrop filters need real
    // rules). Selectors use only verified rc.1 hooks: CSS-module local
    // names (_frame/_sidebarCol/_centerCol/_mainPanel/_bottomRow/
    // _rightbarCol/_sessionRow/_selected/_material/_pill/_bubble),
    // [data-composer-card], header[data-window-drag] and
    // [role="dialog"][aria-modal="true"]. The glow layer is web-only
    // (html:not([data-platform])) so desktop vibrancy/titlebar chrome
    // is untouched. Removing this plugin removes both layers and
    // restores the stock palette exactly.
    // v0.7.0 (GitHub-release shape): light and dark are finished to
    // the same standard (the stock Appearance preference Light/Dark/
    // System drives both columns; no duplicate toggle), and an accent
    // colour picker registers into the official settings slot
    // `settings.general.item` (order 12, under Appearance/font-size).
    // Six accents (rose default = the v0.6.4 look unchanged, blue,
    // green, orange, purple, neutral) recolour the mesh wash, the
    // selected-pill corner blush, selection, focus ring, link and
    // accent badges immediately, without reload, by re-registering
    // the token layer under the same source and swapping the
    // stylesheet text. Primary buttons stay black/white. The choice
    // persists in localStorage. v0.8.4 adds the vi/en/zh-CN interface
    // language synced with the DSH locale service and shadows the stock
    // right-column expand button so the header keeps one Environment
    // button. The Environment column reads session projections and the
    // plugin's own same-origin host route; no telemetry, no agent tools.

    function pair(light, dark) {
      return { light: light, dark: dark }
    }
    // Same value in both palettes (radius geometry).
    function both(value) {
      return { light: value, dark: value }
    }

    var TOKENS = {
      // ----- canvas and surfaces (warm rose-tinted ground) -----
      '--dsw-alias-bg-base': pair('#fcfcfc', '#0f0f0f'),
      '--dsw-alias-bg-layer-1': pair('#ffffff', '#1f1f1f'),
      '--dsw-alias-bg-layer-2': pair('#f7f7f7', '#212121'),
      '--dsw-alias-bg-layer-3': pair('#f2f2f2', '#272727'),
      '--dsw-alias-bg-overlay': pair('#e5e5e5', '#3d3d3d'),
      '--dsw-alias-bg-module-platform': pair('#f2f2f2', '#212121'),
      '--dsw-alias-bg-multi-select': pair('#f6e3e9', '#4a2430'),
      '--dsw-alias-bg-skeleton': pair('rgba(0, 0, 0, 0.06)', 'rgba(255, 255, 255, 0.08)'),
      '--dsw-alias-card-fill': pair('#ffffff', '#1f1f1f'),
      '--dsw-alias-card-fill-hover': pair('#fafafa', '#272727'),
      '--dsw-alias-card-tile-fill': pair('rgba(255, 255, 255, 0.72)', 'rgba(255, 255, 255, 0.08)'),

      // ----- sidebar (translucent glass tint over the red glow) -----
      '--dsw-specific-sidebar-fill': pair('rgba(255, 255, 255, 0.72)', 'rgba(15, 15, 15, 0.72)'),
      '--dsw-specific-sidebar-nav-item-active': pair('rgba(242, 242, 242, 0.85)', 'rgba(255, 255, 255, 0.1)'),
      '--dsw-specific-sidebar-nav-item-active-accent': pair('#f3dfe5', '#3d3d3d'),
      '--dsw-specific-sidebar-right-flash': pair('#ff0033', '#ff0033'),

      // ----- text (warm near-black, contrast-tested on glow) -----
      '--dsw-alias-label-primary': pair('#0f0f0f', '#f1f1f1'),
      '--dsw-alias-label-primary-dimmed': pair('#1f1f1f', '#e5e5e5'),
      '--dsw-alias-label-primary-bluish': pair('#3d3d3d', '#f1f1f1'),
      '--dsw-alias-label-secondary': pair('#595959', '#aaaaaa'),
      '--dsw-alias-label-tertiary': pair('#6b6b6b', '#909090'),
      '--dsw-alias-label-caption': pair('#737373', '#8a8a8a'),
      '--dsw-alias-label-dimmed': pair('#d9d9d9', '#3d3d3d'),
      '--dsw-alias-menu-icon': pair('#0f0f0f', '#f1f1f1'),

      // ----- borders (warm, v0.2.0 strength kept) -----
      '--dsw-alias-border-l1': pair('rgba(0, 0, 0, 0.08)', 'rgba(255, 255, 255, 0.08)'),
      '--dsw-alias-border-l2': pair('rgba(0, 0, 0, 0.12)', 'rgba(255, 255, 255, 0.12)'),
      '--dsw-alias-border-l2-darkmode-thin': pair('rgba(0, 0, 0, 0.1)', 'rgba(255, 255, 255, 0.08)'),
      '--dsw-alias-border-l3': pair('rgba(0, 0, 0, 0.16)', 'rgba(255, 255, 255, 0.16)'),
      '--dsw-alias-border-l4': pair('rgba(0, 0, 0, 0.24)', 'rgba(255, 255, 255, 0.24)'),
      '--dsw-alias-border-selected': pair('rgba(255, 0, 51, 0.35)', 'rgba(255, 0, 51, 0.45)'),
      '--dsw-elevation-stroke-color': pair('rgba(0, 0, 0, 0.08)', 'rgba(255, 255, 255, 0.1)'),

      // ----- orange accent / brand (9Router accent kept) -----
      '--dsw-alias-brand-primary': pair('#0f0f0f', '#f1f1f1'),
      '--dsw-alias-brand-primary-invert': pair('#ffffff', '#0f0f0f'),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#ff0033', '#ff0033'),
      '--dsw-alias-brand-text': pair('#0f0f0f', '#f1f1f1'),
      '--dsw-alias-button-primary-fill': pair('#0f0f0f', '#f1f1f1'),
      '--dsw-alias-button-primary-hover': pair('#272727', '#d9d9d9'),
      '--dsw-alias-button-primary-dimmed': pair('#f2f2f2', '#272727'),
      '--dsw-alias-button-contrast-fill': pair('#0f0f0f', '#f1f1f1'),
      '--dsw-alias-button-info-fill': pair('#0f0f0f', '#f1f1f1'),
      '--dsw-alias-button-info-hover': pair('#272727', '#d9d9d9'),
      '--dsw-alias-state-business-primary': pair('#0f0f0f', '#f1f1f1'),
      '--dsw-alias-state-business-tertiary': pair('#f2f2f2', '#272727'),
      '--dsw-alias-link': pair('#065fd4', '#3ea6ff'),
      '--dsw-alias-trajectory-accent': pair('#ff0033', '#ff0033'),
      '--dsw-alias-appearance-selected-fill': pair('#f3dfe5', '#4a2430'),
      '--dsw-alias-appearance-selected-border': pair('rgba(232, 121, 166, 0.14)', 'rgba(251, 113, 133, 0.18)'),

      // ----- buttons and interactive fills (glass translucency) -----
      '--dsw-alias-button-elevated-fill': pair('#f2f2f2', '#272727'),
      '--dsw-alias-button-floating-fill': pair('rgba(255, 255, 255, 0.88)', 'rgba(33, 33, 33, 0.88)'),
      '--dsw-alias-button-floating-hover': pair('#e5e5e5', '#3d3d3d'),
      // v0.8.6: ghost-active must read as selected at a glance (the
      // schedule weekday pills were indistinguishable at #f2f2f2).
      '--dsw-alias-button-ghost-active-fill': pair('#e5e5e5', '#3d3d3d'),
      '--dsw-alias-button-ghost-active-hover': pair('#d9d9d9', '#4d4d4d'),
      '--dsw-alias-button-ghost-active-border': pair('rgba(0, 0, 0, 0.32)', 'rgba(255, 255, 255, 0.38)'),
      '--dsw-alias-interactive-bg-hover': pair('rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.08)'),
      '--dsw-alias-interactive-bg-active': pair('rgba(0, 0, 0, 0.1)', 'rgba(255, 255, 255, 0.14)'),
      '--dsw-alias-interactive-bg-hover-accent': pair('rgba(255, 0, 51, 0.08)', 'rgba(255, 0, 51, 0.14)'),
      '--dsw-alias-interactive-bg-hover-solid': pair('#e5e5e5', '#272727'),

      // ----- menus, composer, bubbles -----
      // Menus/popovers sit over dense chat text: near-opaque so nothing
      // shows through (v0.8.5; the slash menu was unreadable at 0.82).
      '--dsw-menu-surface-fill': pair('rgba(255, 255, 255, 0.97)', 'rgba(33, 33, 33, 0.97)'),
      '--dsw-specific-menu': pair('rgba(255, 255, 255, 0.97)', 'rgba(33, 33, 33, 0.97)'),
      '--dsw-alias-menu-group-header-fill': pair('rgba(255, 255, 255, 0.98)', 'rgba(33, 33, 33, 0.98)'),
      '--dsw-specific-input-major': pair('rgba(255, 255, 255, 0.82)', 'rgba(255, 255, 255, 0.08)'),
      '--dsw-specific-login-input': pair('#ffffff', '#1f1f1f'),
      '--dsw-specific-selector': pair('#f2f2f2', '#272727'),
      '--dsw-specific-tip': pair('#f2f2f2', '#272727'),
      '--dsw-specific-bubble': pair('rgba(242, 242, 242, 0.92)', 'rgba(39, 39, 39, 0.92)'),
      '--dsw-specific-bubble-highlight': pair('#e5e5e5', '#3d3d3d'),

      // ----- markdown surfaces (near-solid, no glass on dense text) -----
      '--dsw-alias-markdown-code-block': pair('#f7f7f7', '#1a1a1a'),
      '--dsw-alias-markdown-code-block-banner': pair('#f2f2f2', '#212121'),
      '--dsw-alias-markdown-inline-code': pair('#f2f2f2', '#272727'),
      '--dsw-alias-markdown-tag': pair('#f2f2f2', '#272727'),
      '--dsw-alias-markdown-placeholder': pair('#f7f7f7', '#212121'),
      '--dsw-alias-markdown-citation': pair('#e5e5e5', '#272727'),
      '--dsw-alias-turn-trigger-bg': pair('#f7f7f7', '#212121'),
      '--dsw-alias-turn-trigger-bg-hover': pair('rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.08)'),

      // ----- state colours (green success badge like 9Router) -----
      '--dsw-alias-state-success-primary': pair('#1a7f37', '#4ade80'),
      '--dsw-alias-state-success-secondary': pair('#22c55e', '#4ade80'),
      '--dsw-alias-state-success-tertiary': pair('#dcfce7', '#1d3325'),
      '--dsw-alias-state-warn-primary': pair('#f59e0b', '#fbbf24'),
      '--dsw-alias-state-warn-secondary': pair('#fbbf24', '#fbbf24'),
      '--dsw-alias-state-warn-tertiary': pair('#fef3c7', '#38300f'),
      '--dsw-alias-state-warn-label': pair('#b45309', '#fcd34d'),
      '--dsw-alias-state-error-primary': pair('#d93025', '#f87171'),
      '--dsw-alias-state-error-secondary': pair('#ef4444', '#f87171'),
      '--dsw-alias-state-idle-primary': pair('#d9d9d9', '#3d3d3d'),

      // ----- scrollbar -----
      '--dsw-alias-scrollbar-bg-l1': pair('#c9c9c9', '#4d4d4d'),
      '--dsw-alias-scrollbar-bg-l2': pair('#c9c9c9', '#4d4d4d'),
      '--dsw-alias-scrollbar-hover-l1': pair('#a3a3a3', '#6e6e6e'),
      '--dsw-alias-scrollbar-hover-l2': pair('#a3a3a3', '#6e6e6e'),

      // ----- soft geometry: larger radii, warm layered shadows -----
      '--dsw-radius-xs': both('6px'),
      '--dsw-radius-sm': both('10px'),
      '--dsw-radius-md': both('14px'),
      '--dsw-radius-lg': both('18px'),
      '--dsw-radius-xl': both('24px'),
      '--dsw-radius-panel': both('28px'),
      '--dsw-shadow-lv1': pair('0 1px 2px 0 rgba(0, 0, 0, 0.06), 0 8px 24px 0 rgba(0, 0, 0, 0.08)', '0 1px 2px 0 rgba(0, 0, 0, 0.4), 0 8px 24px 0 rgba(0, 0, 0, 0.45)'),
      '--dsw-shadow-lv1-blur': pair('0 10px 28px 0 rgba(0, 0, 0, 0.08)', '0 10px 28px 0 rgba(0, 0, 0, 0.45)'),
      '--dsw-shadow-lv2': pair('0 2px 6px 0 rgba(0, 0, 0, 0.08), 0 16px 40px 0 rgba(0, 0, 0, 0.12)', '0 2px 6px 0 rgba(0, 0, 0, 0.45), 0 16px 40px 0 rgba(0, 0, 0, 0.55)'),
      '--dsw-shadow-lv3': pair('0 0 1px 0 rgba(0, 0, 0, 0.1), 0 24px 56px 0 rgba(0, 0, 0, 0.16)', '0 0 1px 0 rgba(0, 0, 0, 0.5), 0 24px 56px 0 rgba(0, 0, 0, 0.6)'),
    }


    // ----- accent colours (v0.7.0) -----
    // Rose reproduces the v0.6.4 values exactly, so the default UI is
    // unchanged. Other accents swap the mesh wash, pill corner blush,
    // selection, focus/link/accent tokens; primary buttons stay
    // black (light) / white (dark) for the restrained YouTube look.
    var ACCENT_ORDER = ['rose', 'blue', 'green', 'orange', 'purple', 'neutral']
    var DEFAULT_ACCENT = 'rose'
    var ACCENT_STORAGE_KEY = 'dsh-theme-soft:accent'
    var ACCENTS = {
      rose: {
        swatch: '#f472b6',
        washRgbLight: '244, 114, 182', wash2RgbLight: '251, 207, 232',
        washRgbDark: '225, 29, 72', wash2RgbDark: '190, 24, 93',
        pillRgbLight: '247, 168, 189', pillMidRgbLight: '249, 196, 209',
        pillHoverRgbLight: '245, 150, 176', pillHoverMidRgbLight: '247, 182, 198',
        pillInsetRgb: '214, 140, 160', shadowRgb: '160, 60, 80',
        pillRgbDark: '251, 113, 133',
        accentLight: '#d61c4e', accentDark: '#fb7185',
        linkLight: '#065fd4', linkDark: '#3ea6ff',
        flashLight: '#ff0033', flashDark: '#ff0033',
        flashRgbLight: '255, 0, 51', flashRgbDark: '255, 0, 51',
        selectedLight: '#f3dfe5', selectedDark: '#4a2430',
        multiLight: '#f6e3e9', multiDark: '#4a2430', navLight: '#f3dfe5',
        appearanceRgbLight: '232, 121, 166', appearanceRgbDark: '251, 113, 133',
      },
      blue: {
        swatch: '#3b82f6',
        washRgbLight: '59, 130, 246', wash2RgbLight: '191, 219, 254',
        washRgbDark: '37, 99, 235', wash2RgbDark: '29, 78, 216',
        pillRgbLight: '147, 197, 253', pillMidRgbLight: '191, 219, 254',
        pillHoverRgbLight: '125, 180, 252', pillHoverMidRgbLight: '165, 205, 254',
        pillInsetRgb: '140, 170, 220', shadowRgb: '37, 80, 160',
        pillRgbDark: '96, 165, 250',
        accentLight: '#1d4ed8', accentDark: '#60a5fa',
        linkLight: '#1d4ed8', linkDark: '#60a5fa',
        flashLight: '#2563eb', flashDark: '#3b82f6',
        flashRgbLight: '37, 99, 235', flashRgbDark: '59, 130, 246',
        selectedLight: '#e3edfd', selectedDark: '#1e3350',
        multiLight: '#e3edfd', multiDark: '#1e3350', navLight: '#e3edfd',
        appearanceRgbLight: '96, 165, 250', appearanceRgbDark: '96, 165, 250',
      },
      green: {
        swatch: '#22c55e',
        washRgbLight: '34, 197, 94', wash2RgbLight: '187, 247, 208',
        washRgbDark: '22, 163, 74', wash2RgbDark: '21, 128, 61',
        pillRgbLight: '134, 239, 172', pillMidRgbLight: '187, 247, 208',
        pillHoverRgbLight: '110, 231, 160', pillHoverMidRgbLight: '167, 243, 208',
        pillInsetRgb: '130, 200, 160', shadowRgb: '30, 120, 70',
        pillRgbDark: '74, 222, 128',
        accentLight: '#15803d', accentDark: '#4ade80',
        linkLight: '#15803d', linkDark: '#4ade80',
        flashLight: '#16a34a', flashDark: '#22c55e',
        flashRgbLight: '22, 163, 74', flashRgbDark: '34, 197, 94',
        selectedLight: '#e2f5e6', selectedDark: '#1d3325',
        multiLight: '#e2f5e6', multiDark: '#1d3325', navLight: '#e2f5e6',
        appearanceRgbLight: '74, 222, 128', appearanceRgbDark: '74, 222, 128',
      },
      orange: {
        swatch: '#f97316',
        washRgbLight: '249, 115, 22', wash2RgbLight: '254, 215, 170',
        washRgbDark: '234, 88, 12', wash2RgbDark: '194, 65, 12',
        pillRgbLight: '253, 186, 116', pillMidRgbLight: '254, 215, 170',
        pillHoverRgbLight: '251, 170, 90', pillHoverMidRgbLight: '253, 200, 145',
        pillInsetRgb: '220, 170, 130', shadowRgb: '170, 90, 30',
        pillRgbDark: '251, 146, 60',
        accentLight: '#c2410c', accentDark: '#fb923c',
        linkLight: '#c2410c', linkDark: '#fb923c',
        flashLight: '#ea580c', flashDark: '#f97316',
        flashRgbLight: '234, 88, 12', flashRgbDark: '249, 115, 22',
        selectedLight: '#fdeedd', selectedDark: '#3d2812',
        multiLight: '#fdeedd', multiDark: '#3d2812', navLight: '#fdeedd',
        appearanceRgbLight: '251, 146, 60', appearanceRgbDark: '251, 146, 60',
      },
      purple: {
        swatch: '#a855f7',
        washRgbLight: '168, 85, 247', wash2RgbLight: '233, 213, 255',
        washRgbDark: '147, 51, 234', wash2RgbDark: '126, 34, 206',
        pillRgbLight: '216, 180, 254', pillMidRgbLight: '233, 213, 255',
        pillHoverRgbLight: '200, 160, 253', pillHoverMidRgbLight: '221, 196, 255',
        pillInsetRgb: '190, 160, 220', shadowRgb: '110, 60, 170',
        pillRgbDark: '192, 132, 252',
        accentLight: '#7e22ce', accentDark: '#c084fc',
        linkLight: '#7e22ce', linkDark: '#c084fc',
        flashLight: '#9333ea', flashDark: '#a855f7',
        flashRgbLight: '147, 51, 234', flashRgbDark: '168, 85, 247',
        selectedLight: '#f1e7fd', selectedDark: '#33204d',
        multiLight: '#f1e7fd', multiDark: '#33204d', navLight: '#f1e7fd',
        appearanceRgbLight: '192, 132, 252', appearanceRgbDark: '192, 132, 252',
      },
      neutral: {
        swatch: '#9ca3af',
        washRgbLight: '120, 130, 145', wash2RgbLight: '200, 205, 212',
        washRgbDark: '148, 163, 184', wash2RgbDark: '100, 116, 139',
        pillRgbLight: '209, 213, 219', pillMidRgbLight: '229, 231, 235',
        pillHoverRgbLight: '195, 200, 208', pillHoverMidRgbLight: '220, 223, 228',
        pillInsetRgb: '180, 185, 192', shadowRgb: '80, 85, 95',
        pillRgbDark: '209, 213, 219',
        accentLight: '#0f0f0f', accentDark: '#f1f1f1',
        linkLight: '#065fd4', linkDark: '#3ea6ff',
        flashLight: '#0f0f0f', flashDark: '#f1f1f1',
        flashRgbLight: '15, 15, 15', flashRgbDark: '241, 241, 241',
        selectedLight: '#eeeeee', selectedDark: '#2e2e2e',
        multiLight: '#ececec', multiDark: '#2e2e2e', navLight: '#eeeeee',
        appearanceRgbLight: '156, 163, 175', appearanceRgbDark: '209, 213, 219',
      },
    }

    function isAccentId(id) {
      return typeof id === 'string' && Object.prototype.hasOwnProperty.call(ACCENTS, id)
    }
    function accentStorage() {
      try {
        return typeof localStorage !== 'undefined' ? localStorage : null
      } catch (e) {
        return null
      }
    }
    function loadAccentId(storage) {
      var store = storage || accentStorage()
      try {
        var saved = store ? store.getItem(ACCENT_STORAGE_KEY) : null
        return isAccentId(saved) ? saved : DEFAULT_ACCENT
      } catch (e) {
        return DEFAULT_ACCENT
      }
    }
    function saveAccentId(id, storage) {
      var store = storage || accentStorage()
      try {
        if (store && isAccentId(id)) store.setItem(ACCENT_STORAGE_KEY, id)
      } catch (e) { /* private mode: choice lasts for the session */ }
    }
    function rgba(rgb, alpha) {
      return 'rgba(' + rgb + ', ' + alpha + ')'
    }

    // Full token layer for one accent: base palette plus the
    // accent-carrying tokens. Primary buttons never change.
    function buildTokens(accentId) {
      var a = ACCENTS[isAccentId(accentId) ? accentId : DEFAULT_ACCENT]
      var tokens = {}
      Object.keys(TOKENS).forEach(function (name) { tokens[name] = TOKENS[name] })
      tokens['--dsw-alias-bg-multi-select'] = pair(a.multiLight, a.multiDark)
      tokens['--dsw-specific-sidebar-nav-item-active-accent'] = pair(a.navLight, '#3d3d3d')
      tokens['--dsw-specific-sidebar-right-flash'] = pair(a.flashLight, a.flashDark)
      tokens['--dsw-alias-border-selected'] = pair(rgba(a.flashRgbLight, '0.35'), rgba(a.flashRgbDark, '0.45'))
      tokens['--dsw-alias-brand-primary-new-colorprimary-new-color'] = pair(a.flashLight, a.flashDark)
      tokens['--dsw-alias-link'] = pair(a.linkLight, a.linkDark)
      tokens['--dsw-alias-trajectory-accent'] = pair(a.flashLight, a.flashDark)
      tokens['--dsw-alias-appearance-selected-fill'] = pair(a.selectedLight, a.selectedDark)
      tokens['--dsw-alias-appearance-selected-border'] = pair(rgba(a.appearanceRgbLight, '0.14'), rgba(a.appearanceRgbDark, '0.18'))
      tokens['--dsw-alias-interactive-bg-hover-accent'] = pair(rgba(a.flashRgbLight, '0.08'), rgba(a.flashRgbDark, '0.14'))
      tokens['--dsw-focus-ring-color'] = pair(a.accentLight, a.accentDark)
      tokens['--dsw-alias-onboarding-accent'] = pair(a.accentLight, a.accentDark)
      return tokens
    }

    // Stylesheet for what tokens cannot reach. Elevation tokens are
    // declared by stock on `body, body *`, so they are redeclared
    // stronger here (v0.2.0, warm-tinted in v0.3.0). The red glow sits
    // on the frame's ::before (web only) with the columns lifted above
    // it; the conversation root and bottom row go transparent so the
    // glow shows through the centre. Glass surfaces get translucent
    // fills + backdrop blur/saturate + specular edges; blur area is
    // limited to chrome surfaces, never message/code content.
    var GLASS_CSS = [
      // ----- elevation shadows (v0.2.0 strength, warm tint) -----
      'html body, html body * {',
      '  --dsw-elevation-stroke: 0 0 0 1px var(--dsw-elevation-stroke-color);',
      '  --dsw-elevation-panel: var(--dsw-elevation-stroke), inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 -1px 0 rgba(0, 0, 0, 0.04), 0 2px 6px 0 rgba(0, 0, 0, 0.06), 0 12px 32px 0 rgba(0, 0, 0, 0.09);',
      '  --dsw-elevation-prominent: var(--dsw-elevation-stroke), inset 0 1px 0 rgba(255, 255, 255, 0.75), inset 0 -1px 0 rgba(0, 0, 0, 0.05), 0 4px 12px 0 rgba(0, 0, 0, 0.08), 0 20px 48px 0 rgba(0, 0, 0, 0.13);',
      '  --dsw-elevation-soft: var(--dsw-elevation-stroke), inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(0, 0, 0, 0.04), 0 2px 8px 0 rgba(0, 0, 0, 0.07), 0 16px 40px 0 rgba(0, 0, 0, 0.11);',
      '}',
      'html body[data-ds-dark-theme], html body[data-ds-dark-theme] * {',
      '  --dsw-elevation-panel: var(--dsw-elevation-stroke), inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 2px 6px 0 rgba(0, 0, 0, 0.35), 0 12px 32px 0 rgba(0, 0, 0, 0.45);',
      '  --dsw-elevation-prominent: var(--dsw-elevation-stroke), inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 -1px 0 rgba(0, 0, 0, 0.3), 0 4px 12px 0 rgba(0, 0, 0, 0.4), 0 20px 48px 0 rgba(0, 0, 0, 0.55);',
      '  --dsw-elevation-soft: var(--dsw-elevation-stroke), inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 -1px 0 rgba(0, 0, 0, 0.3), 0 2px 8px 0 rgba(0, 0, 0, 0.4), 0 16px 40px 0 rgba(0, 0, 0, 0.5);',
      '}',

      // ----- white ground + soft mesh wash behind frame (web only) -----
      // v0.6.4: marble veins removed (user: ugly, messy). Layers:
      // ultra-fine grain plus soft rose/grey mesh washes only, no
      // line work crossing text. Near-white at a glance.
      'html:not([data-platform]) body [class*="_frame"]:has([class*="_sidebarCol"])::before {',
      '  content: "";',
      '  position: fixed;',
      '  inset: 0;',
      '  z-index: 0;',
      '  pointer-events: none;',
      '  background-image:',
      '    url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3C/filter%3E%3Crect width=\'160\' height=\'160\' filter=\'url(%23n)\' opacity=\'0.025\'/%3E%3C/svg%3E"),',
      '    radial-gradient(900px 620px at 0% -10%, rgba(244, 114, 182, 0.075), rgba(244, 114, 182, 0) 64%),',
      '    radial-gradient(860px 600px at 102% 0%, rgba(148, 163, 184, 0.065), rgba(148, 163, 184, 0) 64%),',
      '    radial-gradient(980px 700px at 92% 112%, rgba(251, 207, 232, 0.07), rgba(251, 207, 232, 0) 66%);',
      '  background-size: 160px 160px, auto, auto, auto;',
      '  background-repeat: repeat, no-repeat, no-repeat, no-repeat;',
      '}',
      'html:not([data-platform]) body[data-ds-dark-theme] [class*="_frame"]:has([class*="_sidebarCol"])::before {',
      '  background-image:',
      '    url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3C/filter%3E%3Crect width=\'160\' height=\'160\' filter=\'url(%23n)\' opacity=\'0.04\'/%3E%3C/svg%3E"),',
      '    radial-gradient(900px 620px at 0% -10%, rgba(225, 29, 72, 0.10), rgba(225, 29, 72, 0) 64%),',
      '    radial-gradient(860px 600px at 102% 0%, rgba(148, 163, 184, 0.08), rgba(148, 163, 184, 0) 64%),',
      '    radial-gradient(980px 700px at 92% 112%, rgba(190, 24, 93, 0.09), rgba(190, 24, 93, 0) 66%);',
      '  background-size: 160px 160px, auto, auto, auto;',
      '  background-repeat: repeat, no-repeat, no-repeat, no-repeat;',
      '}',
      'html:not([data-platform]) body [class*="_sidebarCol"],',
      'html:not([data-platform]) body [class*="_centerCol"],',
      'html:not([data-platform]) body [class*="_rightbarCol"],',
      'html:not([data-platform]) body [class*="_bottomRow"] {',
      '  position: relative;',
      '  z-index: 1;',
      '}',
      // Let the mesh ground show through every column, full height
      // even for short chats (v0.6.1). Stock opaque layers verified in
      // rc.1: conversation root bg-base, composer seat gradient to
      // solid bg-base, dockkit empty-tab host bg-base over the right
      // column guide. The conversation root is reached through the
      // slot renderer's [data-slot="main"] Anchor wrapper, not as a
      // direct child of _mainPanel (v0.6.4 fix). All go transparent;
      // the fixed frame ground
      // behind them carries the wash to the bottom edge.
      'html:not([data-platform]) body [class*="_centerCol"],',
      'html:not([data-platform]) body [class*="_rightbarCol"],',
      'html:not([data-platform]) body [class*="_mainPanel"],',
      'html:not([data-platform]) body [class*="_bottomRow"],',
      'html:not([data-platform]) body [class*="_mainPanel"] [data-slot="main"] > [data-phase],',
      'html:not([data-platform]) body [class*="_emptyTabHost"],',
      'html:not([data-platform]) body [class*="_tabHost"],',
      'html:not([data-platform]) body [class*="_panelBody"],',
      'html:not([data-platform]) body [class*="_tabBody"],',
      'html:not([data-platform]) body [class*="_guide"],',
      'html:not([data-platform]) body [class*="_pane"],',
      'html:not([data-platform]) body [class*="_paneBody"] {',
      '  background: transparent;',
      '}',
      'html:not([data-platform]) body [class*="_composerSeat"] {',
      '  background: linear-gradient(180deg, rgba(252, 252, 252, 0) 0px, rgba(252, 252, 252, 0.55) 36px);',
      '}',
      'html:not([data-platform]) body[data-ds-dark-theme] [class*="_composerSeat"] {',
      '  background: linear-gradient(180deg, rgba(15, 15, 15, 0) 0px, rgba(15, 15, 15, 0.55) 36px);',
      '}',

      // ----- right column guide cards: white glass, no exposed border -----
      'html body [class*="_rightbarCol"] :is([class$="_entry"], [class*="_entry "]),',
      'html body [class*="_guide"] :is([class$="_entry"], [class*="_entry "]) {',
      '  background: linear-gradient(180deg, rgba(255, 255, 255, 0.78), rgba(252, 252, 252, 0.66));',
      '  -webkit-backdrop-filter: blur(16px) saturate(165%);',
      '  backdrop-filter: blur(16px) saturate(165%);',
      '  border-color: rgba(0, 0, 0, 0.05);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(0, 0, 0, 0.03), 0 2px 6px 0 rgba(0, 0, 0, 0.05), 0 10px 28px 0 rgba(0, 0, 0, 0.07);',
      '}',
      'html body [class*="_rightbarCol"] :is([class$="_entry"], [class*="_entry "]):hover,',
      'html body [class*="_guide"] :is([class$="_entry"], [class*="_entry "]):hover {',
      '  background: linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.82));',
      '}',
      'html body[data-ds-dark-theme] [class*="_rightbarCol"] :is([class$="_entry"], [class*="_entry "]),',
      'html body[data-ds-dark-theme] [class*="_guide"] :is([class$="_entry"], [class*="_entry "]) {',
      '  background: linear-gradient(180deg, rgba(39, 39, 39, 0.78), rgba(24, 24, 24, 0.66));',
      '  border-color: rgba(255, 255, 255, 0.07);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 2px 6px 0 rgba(0, 0, 0, 0.35), 0 10px 28px 0 rgba(0, 0, 0, 0.45);',
      '}',
      'html body[data-ds-dark-theme] [class*="_rightbarCol"] :is([class$="_entry"], [class*="_entry "]):hover,',
      'html body[data-ds-dark-theme] [class*="_guide"] :is([class$="_entry"], [class*="_entry "]):hover {',
      '  background: linear-gradient(180deg, rgba(45, 45, 45, 0.9), rgba(33, 33, 33, 0.85));',
      '}',
      'html body :is([class$="_float"], [class*="_float "]) {',
      '  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(252, 252, 252, 0.84));',
      '  -webkit-backdrop-filter: blur(20px) saturate(170%);',
      '  backdrop-filter: blur(20px) saturate(170%);',
      '}',
      'html body[data-ds-dark-theme] :is([class$="_float"], [class*="_float "]) {',
      '  background: linear-gradient(180deg, rgba(33, 33, 33, 0.9), rgba(24, 24, 24, 0.84));',
      '}',

      // ----- terminal: same mesh ground (xterm DOM renderer) -----
      // Stock _screen paints bg-base and xterm reads its theme
      // background/foreground from the computed style, so keeping
      // background-color #fcfcfc under the mesh wash keeps the
      // ANSI palette anchored while the wash shows through the rows.
      'html body [class*="_screen"]:has(.xterm) {',
      '  background-color: #fcfcfc;',
      '  background-image:',
      '    url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3C/filter%3E%3Crect width=\'160\' height=\'160\' filter=\'url(%23n)\' opacity=\'0.025\'/%3E%3C/svg%3E"),',
      '    radial-gradient(900px 620px at 0% -10%, rgba(244, 114, 182, 0.075), rgba(244, 114, 182, 0) 64%),',
      '    radial-gradient(860px 600px at 102% 0%, rgba(148, 163, 184, 0.065), rgba(148, 163, 184, 0) 64%),',
      '    radial-gradient(980px 700px at 92% 112%, rgba(251, 207, 232, 0.07), rgba(251, 207, 232, 0) 66%);',
      '  background-size: 160px 160px, auto, auto, auto;',
      '  background-repeat: repeat, no-repeat, no-repeat, no-repeat;',
      '  color: var(--dsw-alias-label-primary);',
      '}',
      'html body[data-ds-dark-theme] [class*="_screen"]:has(.xterm) {',
      '  background-color: #0f0f0f;',
      '  background-image:',
      '    url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3C/filter%3E%3Crect width=\'160\' height=\'160\' filter=\'url(%23n)\' opacity=\'0.04\'/%3E%3C/svg%3E"),',
      '    radial-gradient(900px 620px at 0% -10%, rgba(225, 29, 72, 0.10), rgba(225, 29, 72, 0) 64%),',
      '    radial-gradient(860px 600px at 102% 0%, rgba(148, 163, 184, 0.08), rgba(148, 163, 184, 0) 64%),',
      '    radial-gradient(980px 700px at 92% 112%, rgba(190, 24, 93, 0.09), rgba(190, 24, 93, 0) 66%);',
      '  background-size: 160px 160px, auto, auto, auto;',
      '  background-repeat: repeat, no-repeat, no-repeat, no-repeat;',
      '}',
      'html body [class*="_screen"]:has(.xterm) .xterm-viewport,',
      'html body [class*="_screen"]:has(.xterm) .xterm-rows {',
      '  background: transparent;',
      '}',

      // ----- liquid glass: sidebar -----
      'html body [class*="_sidebarCol"] {',
      '  background: linear-gradient(180deg, rgba(255, 255, 255, 0.78), rgba(250, 250, 250, 0.68));',
      '  -webkit-backdrop-filter: blur(20px) saturate(170%);',
      '  backdrop-filter: blur(20px) saturate(170%);',
      '  border-right: 1px solid rgba(0, 0, 0, 0.06);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);',
      '}',
      'html body[data-ds-dark-theme] [class*="_sidebarCol"] {',
      '  background: linear-gradient(180deg, rgba(24, 24, 24, 0.78), rgba(15, 15, 15, 0.7));',
      '  border-right: 1px solid rgba(255, 255, 255, 0.08);',
      '  box-shadow: inset -1px 0 0 rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.07);',
      '}',

      // ----- liquid glass: conversation header -----
      'html body header[data-window-drag] {',
      '  background: linear-gradient(180deg, rgba(255, 255, 255, 0.82), rgba(255, 255, 255, 0.66));',
      '  -webkit-backdrop-filter: blur(18px) saturate(170%);',
      '  backdrop-filter: blur(18px) saturate(170%);',
      '  border-bottom: 1px solid rgba(0, 0, 0, 0.06);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 8px 24px 0 rgba(0, 0, 0, 0.05);',
      '}',
      'html body[data-ds-dark-theme] header[data-window-drag] {',
      '  background: linear-gradient(180deg, rgba(24, 24, 24, 0.82), rgba(15, 15, 15, 0.66));',
      '  border-bottom: 1px solid rgba(255, 255, 255, 0.08);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 8px 24px 0 rgba(0, 0, 0, 0.3);',
      '}',

      // ----- liquid glass: composer card -----
      'html body [data-composer-card] {',
      '  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(252, 252, 252, 0.82));',
      '  -webkit-backdrop-filter: blur(22px) saturate(175%);',
      '  backdrop-filter: blur(22px) saturate(175%);',
      '}',
      'html body[data-ds-dark-theme] [data-composer-card] {',
      '  background: linear-gradient(180deg, rgba(33, 33, 33, 0.9), rgba(24, 24, 24, 0.82));',
      '}',

      // ----- menus/popovers: near-opaque over chat text (v0.8.5) -----
      // Slash/trigger menu, context menu and popovers keep radius and
      // shadow but lose the see-through fill; sidebar/header glass stays.
      'html body [data-trigger-menu], html body [data-menu-popup],',
      'html body [data-menu-material], html body [data-context-menu],',
      'html body [data-quote-popover] {',
      '  background: rgba(255, 255, 255, 0.97);',
      '}',
      'html body[data-ds-dark-theme] [data-trigger-menu],',
      'html body[data-ds-dark-theme] [data-menu-popup],',
      'html body[data-ds-dark-theme] [data-menu-material],',
      'html body[data-ds-dark-theme] [data-context-menu],',
      'html body[data-ds-dark-theme] [data-quote-popover] {',
      '  background: rgba(33, 33, 33, 0.97);',
      '}',
      'html body [class*="_material"] {',
      '  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(0, 0, 0, 0.04), 0 18px 44px 0 rgba(0, 0, 0, 0.14);',
      '}',
      'html body[data-ds-dark-theme] [class*="_material"] {',
      '  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 -1px 0 rgba(0, 0, 0, 0.3), 0 18px 44px 0 rgba(0, 0, 0, 0.5);',
      '}',

      // ----- liquid glass: modal dialogs -----
      'html body [role="dialog"][aria-modal="true"] {',
      '  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(252, 252, 252, 0.96));',
      '  -webkit-backdrop-filter: blur(22px) saturate(170%);',
      '  backdrop-filter: blur(22px) saturate(170%);',
      '  border: 1px solid rgba(0, 0, 0, 0.06);',
      '}',
      'html body[data-ds-dark-theme] [role="dialog"][aria-modal="true"] {',
      '  background: linear-gradient(180deg, rgba(33, 33, 33, 0.98), rgba(24, 24, 24, 0.96));',
      '  border: 1px solid rgba(255, 255, 255, 0.1);',
      '}',

      // ----- rose corner-blush pill: selected sidebar/search row (v0.4.1) -----
      // Reference: YouTube Premium iOS selected tab. Pink blushes only
      // the top-left corner and fades out fast; the rest of the pill is
      // near-white glass with no visible border ring.
      'html body:not([data-ds-dark-theme]) [class*="_sessionRow"][class*="_selected"],',
      'html body:not([data-ds-dark-theme]) [class*="_searchResultRow"][class*="_selected"] {',
      '  background: radial-gradient(58% 190% at 4% -35%, rgba(247, 168, 189, 0.62) 0%, rgba(249, 196, 209, 0.3) 34%, rgba(249, 196, 209, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 252, 252, 0.8) 100%);',
      '  -webkit-backdrop-filter: blur(14px) saturate(170%);',
      '  backdrop-filter: blur(14px) saturate(170%);',
      '  border-radius: 999px;',
      '  border-color: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(214, 140, 160, 0.07), 0 2px 8px 0 rgba(160, 60, 80, 0.12), 0 8px 20px 0 rgba(160, 60, 80, 0.1);',
      '}',
      'html body[data-ds-dark-theme] [class*="_sessionRow"][class*="_selected"],',
      'html body[data-ds-dark-theme] [class*="_searchResultRow"][class*="_selected"] {',
      '  background: radial-gradient(58% 190% at 4% -35%, rgba(251, 113, 133, 0.42) 0%, rgba(251, 113, 133, 0.18) 34%, rgba(251, 113, 133, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.07) 100%);',
      '  -webkit-backdrop-filter: blur(14px) saturate(160%);',
      '  backdrop-filter: blur(14px) saturate(160%);',
      '  border-radius: 999px;',
      '  border-color: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 2px 8px 0 rgba(0, 0, 0, 0.35), 0 8px 20px 0 rgba(0, 0, 0, 0.4);',
      '}',

      // ----- rose corner-blush pill: selected tabs (v0.4.1) -----
      // Verified rc.1 hooks: primitives tabs carry aria-selected,
      // conversation/dockkit use _tabActive, trajectory/schedule/cordis
      // use _detailTabActive/_filterTabActive/_sourceTabActive.
      'html body:not([data-ds-dark-theme]) [class*="_tab"][aria-selected="true"],',
      'html body:not([data-ds-dark-theme]) [class*="_tabActive"],',
      'html body:not([data-ds-dark-theme]) [class*="_detailTabActive"],',
      'html body:not([data-ds-dark-theme]) [class*="_filterTabActive"],',
      'html body:not([data-ds-dark-theme]) [class*="_sourceTabActive"] {',
      '  background: radial-gradient(58% 190% at 4% -35%, rgba(247, 168, 189, 0.62) 0%, rgba(249, 196, 209, 0.3) 34%, rgba(249, 196, 209, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 252, 252, 0.8) 100%);',
      '  -webkit-backdrop-filter: blur(10px) saturate(170%);',
      '  backdrop-filter: blur(10px) saturate(170%);',
      '  border-radius: 999px;',
      '  border-color: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(214, 140, 160, 0.07), 0 2px 8px 0 rgba(160, 60, 80, 0.12);',
      '}',
      'html body[data-ds-dark-theme] [class*="_tab"][aria-selected="true"],',
      'html body[data-ds-dark-theme] [class*="_tabActive"],',
      'html body[data-ds-dark-theme] [class*="_detailTabActive"],',
      'html body[data-ds-dark-theme] [class*="_filterTabActive"],',
      'html body[data-ds-dark-theme] [class*="_sourceTabActive"] {',
      '  background: radial-gradient(58% 190% at 4% -35%, rgba(251, 113, 133, 0.42) 0%, rgba(251, 113, 133, 0.18) 34%, rgba(251, 113, 133, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.07) 100%);',
      '  -webkit-backdrop-filter: blur(10px) saturate(160%);',
      '  backdrop-filter: blur(10px) saturate(160%);',
      '  border-radius: 999px;',
      '  border-color: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 2px 8px 0 rgba(0, 0, 0, 0.35);',
      '}',
      // The conversation tab underline is replaced by the pill itself.
      'html body [class*="_tabActive"]::after {',
      '  background: transparent;',
      '}',

      // ----- rose corner-blush pills (v0.4.1, gradient only, no blur) -----
      'html body:not([data-ds-dark-theme]) [class*="_pill"],',
      'html body:not([data-ds-dark-theme]) [class*="_chipActive"],',
      'html body:not([data-ds-dark-theme]) [class*="_tag"][data-tone="neutral"],',
      'html body:not([data-ds-dark-theme]) [class*="_tag"][data-tone="outline"] {',
      '  background: radial-gradient(58% 190% at 4% -35%, rgba(247, 168, 189, 0.62) 0%, rgba(249, 196, 209, 0.3) 34%, rgba(249, 196, 209, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 252, 252, 0.8) 100%);',
      '  border-radius: 999px;',
      '  border-color: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(214, 140, 160, 0.07), 0 2px 8px 0 rgba(160, 60, 80, 0.1);',
      '}',
      'html body:not([data-ds-dark-theme]) [class*="_pill"]:hover,',
      'html body:not([data-ds-dark-theme]) [class*="_pill"][aria-expanded="true"] {',
      '  background: radial-gradient(58% 190% at 4% -35%, rgba(245, 150, 176, 0.72) 0%, rgba(247, 182, 198, 0.36) 34%, rgba(247, 182, 198, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 250, 251, 0.85) 100%);',
      '  color: var(--dsw-alias-label-primary);',
      '}',
      'html body[data-ds-dark-theme] [class*="_pill"],',
      'html body[data-ds-dark-theme] [class*="_chipActive"],',
      'html body[data-ds-dark-theme] [class*="_tag"][data-tone="neutral"],',
      'html body[data-ds-dark-theme] [class*="_tag"][data-tone="outline"] {',
      '  background: radial-gradient(58% 190% at 4% -35%, rgba(251, 113, 133, 0.42) 0%, rgba(251, 113, 133, 0.18) 34%, rgba(251, 113, 133, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.07) 100%);',
      '  border-radius: 999px;',
      '  border-color: transparent;',
      '  color: var(--dsw-alias-label-primary);',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.13), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 2px 8px 0 rgba(0, 0, 0, 0.32);',
      '}',

      // ----- selectable chips: selected must be unmistakable (v0.8.6) -----
      // The blush rule above paints every _pill alike, which erased the
      // stock active fill/border: schedule Weekday pills (Mon..Sun,
      // aria-pressed + _active class) all looked unselected. Form chips
      // now invert (black on light, white on dark, bold, clear ring);
      // unselected chips stay pale with secondary text. Sidebar rows
      // keep the approved soft blush and are not matched here.
      'html body button[class*="_pill"][aria-pressed="false"],',
      'html body button[class*="_chip"][aria-pressed="false"] {',
      '  background: rgba(0, 0, 0, 0.04);',
      '  color: var(--dsw-alias-label-secondary);',
      '  font-weight: 500;',
      '  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);',
      '}',
      'html body button[class*="_pill"][aria-pressed="false"]:hover,',
      'html body button[class*="_chip"][aria-pressed="false"]:hover {',
      '  background: rgba(0, 0, 0, 0.08);',
      '  color: var(--dsw-alias-label-primary);',
      '}',
      'html body[data-ds-dark-theme] button[class*="_pill"][aria-pressed="false"],',
      'html body[data-ds-dark-theme] button[class*="_chip"][aria-pressed="false"] {',
      '  background: rgba(255, 255, 255, 0.06);',
      '  color: var(--dsw-alias-label-secondary);',
      '  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);',
      '}',
      'html body[data-ds-dark-theme] button[class*="_pill"][aria-pressed="false"]:hover,',
      'html body[data-ds-dark-theme] button[class*="_chip"][aria-pressed="false"]:hover {',
      '  background: rgba(255, 255, 255, 0.12);',
      '  color: var(--dsw-alias-label-primary);',
      '}',
      'html body button[class*="_pill"][aria-pressed="true"],',
      'html body button[class*="_pill"][class*="_active"],',
      'html body button[class*="_chip"][aria-pressed="true"],',
      'html body [class*="_chipActive"][class*="_chipActive"],',
      'html body button[class*="_pill"][data-state="checked"],',
      'html body button[class*="_pill"][data-state="selected"],',
      'html body button[class*="_chip"][data-state="checked"],',
      'html body button[class*="_chip"][data-state="selected"],',
      'html body button[class*="_selected"]:not([class*="_sessionRow"]):not([class*="_searchResultRow"]) {',
      '  background: #0f0f0f !important;',
      '  color: #ffffff !important;',
      '  font-weight: 650;',
      '  border-color: #0f0f0f;',
      '  box-shadow: inset 0 0 0 1px #0f0f0f, 0 2px 8px 0 rgba(0, 0, 0, 0.18);',
      '}',
      'html body[data-ds-dark-theme] button[class*="_pill"][aria-pressed="true"],',
      'html body[data-ds-dark-theme] button[class*="_pill"][class*="_active"],',
      'html body[data-ds-dark-theme] button[class*="_chip"][aria-pressed="true"],',
      'html body[data-ds-dark-theme] [class*="_chipActive"][class*="_chipActive"],',
      'html body[data-ds-dark-theme] button[class*="_pill"][data-state="checked"],',
      'html body[data-ds-dark-theme] button[class*="_pill"][data-state="selected"],',
      'html body[data-ds-dark-theme] button[class*="_chip"][data-state="checked"],',
      'html body[data-ds-dark-theme] button[class*="_chip"][data-state="selected"],',
      'html body[data-ds-dark-theme] button[class*="_selected"]:not([class*="_sessionRow"]):not([class*="_searchResultRow"]) {',
      '  background: #f1f1f1 !important;',
      '  color: #0f0f0f !important;',
      '  border-color: #f1f1f1;',
      '  box-shadow: inset 0 0 0 1px #f1f1f1, 0 2px 8px 0 rgba(0, 0, 0, 0.45);',
      '}',

      // ----- chat bubble lift (fill token is translucent glass tint) -----
      'html body [class*="_bubble"]:not([class*="_bubbleWidth"]) {',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7), 0 1px 2px 0 rgba(0, 0, 0, 0.05), 0 6px 18px 0 rgba(0, 0, 0, 0.06);',
      '}',

      'html body[data-ds-dark-theme] [class*="_bubble"]:not([class*="_bubbleWidth"]) {',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 1px 2px 0 rgba(0, 0, 0, 0.3), 0 6px 18px 0 rgba(0, 0, 0, 0.35);',
      '}',

      // ----- text selection follows the accent (v0.7.0) -----
      'html body ::selection {',
      '  background: rgba(249, 196, 209, 0.45);',
      '}',
      'html body[data-ds-dark-theme] ::selection {',
      '  background: rgba(251, 113, 133, 0.35);',
      '}',

      // ----- scrollbars: YouTube/iOS style (v0.6.2) -----
      // Stock ui-theme scrollbar.css already renders a transparent
      // track with a token thumb; widen the hit area to 10px with a
      // 2px transparent thumb border so the visible thumb is a 6px
      // rounded grey pill. Surfaces that rebind the geometry locally
      // (menus 6px, schedule 9px) keep their own values.
      'html body {',
      '  --dsh-scrollbar-width: 10px;',
      '  --dsh-scrollbar-thumb-border: 2px;',
      '}',
      'html body ::-webkit-scrollbar {',
      '  width: var(--dsh-scrollbar-width);',
      '  height: var(--dsh-scrollbar-width);',
      '}',
      'html body ::-webkit-scrollbar-track,',
      'html body ::-webkit-scrollbar-corner {',
      '  background: transparent;',
      '}',
      'html body ::-webkit-scrollbar-thumb {',
      '  border: var(--dsh-scrollbar-thumb-border) solid transparent;',
      '  border-radius: 999px;',
      '  background: var(--dsh-scrollbar-thumb);',
      '  background-clip: content-box;',
      '}',
      '@media (hover: hover) {',
      '  html body ::-webkit-scrollbar-thumb:hover {',
      '    background-color: var(--dsh-scrollbar-thumb-hover);',
      '  }',
      '}',
      'html body ::-webkit-scrollbar-thumb:active {',
      '  background-color: #8c8c8c;',
      '}',
      'html body[data-ds-dark-theme] ::-webkit-scrollbar-thumb:active {',
      '  background-color: #8a8a8a;',
      '}',
      // Firefox path only: declaring scrollbar-width/color where
      // ::-webkit-scrollbar exists would silence the rules above
      // (stock scrollbar.css documents this gate).
      '@supports not selector(::-webkit-scrollbar) {',
      '  html body, html body * {',
      '    scrollbar-width: thin;',
      '    scrollbar-color: var(--dsh-scrollbar-thumb) transparent;',
      '  }',
      '}',

      // ----- turn rail ticks: faint grey, black active (v0.6.2) -----
      // The rail frame/scroller/marks stay transparent (the pink
      // block was the ground layer leaking in, fixed above); ticks
      // soften so the rail reads as a quiet index, not a scrollbar.
      'html body :is([class$="_frame"], [class*="_frame "])[class*="_frame"]:has([class*="_marks"]),',
      'html body [class*="_scroller"]:has([class*="_marks"]),',
      'html body [class*="_marks"] {',
      '  background: transparent;',
      '}',
      'html body [class*="_marks"] > :is([class$="_mark"], [class*="_mark "])::before {',
      '  background: rgba(0, 0, 0, 0.18);',
      '}',
      'html body [class*="_marks"] > [class*="_markUnloaded"]::before {',
      '  opacity: 0.45;',
      '}',
      'html body [class*="_marks"] > [class*="_markPreview"]::before {',
      '  background: rgba(0, 0, 0, 0.45);',
      '}',
      'html body [class*="_marks"] > [class*="_markActive"]::before {',
      '  background: #0f0f0f;',
      '}',
      'html body[data-ds-dark-theme] [class*="_marks"] > :is([class$="_mark"], [class*="_mark "])::before {',
      '  background: rgba(255, 255, 255, 0.22);',
      '}',
      'html body[data-ds-dark-theme] [class*="_marks"] > [class*="_markPreview"]::before {',
      '  background: rgba(255, 255, 255, 0.5);',
      '}',
      'html body[data-ds-dark-theme] [class*="_marks"] > [class*="_markActive"]::before {',
      '  background: #f1f1f1;',
      '}',

      // ----- fallback: no backdrop-filter support -----
      '@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {',
      '  html body [class*="_sidebarCol"] { background: #fafafa; }',
      '  html body header[data-window-drag] { background: #ffffff; }',
      '  html body [data-composer-card] { background: #ffffff; }',
      '  html body [role="dialog"][aria-modal="true"] { background: #ffffff; }',
      '  html body [class*="_material"] { background: #ffffff; }',
      '  html body [class*="_sessionRow"][class*="_selected"],',
      '  html body [class*="_searchResultRow"][class*="_selected"] { background: radial-gradient(58% 190% at 4% -35%, rgba(247, 168, 189, 0.62) 0%, rgba(249, 196, 209, 0.3) 34%, rgba(249, 196, 209, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 252, 252, 0.8) 100%); }',
      '  html body [class*="_tab"][aria-selected="true"], html body [class*="_tabActive"],',
      '  html body [class*="_detailTabActive"], html body [class*="_filterTabActive"],',
      '  html body [class*="_sourceTabActive"], html body [class*="_pill"],',
      '  html body [class*="_chipActive"] { background: radial-gradient(58% 190% at 4% -35%, rgba(247, 168, 189, 0.62) 0%, rgba(249, 196, 209, 0.3) 34%, rgba(249, 196, 209, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 252, 252, 0.8) 100%); }',
      '  html body[data-ds-dark-theme] [class*="_sidebarCol"] { background: #0f0f0f; }',
      '  html body[data-ds-dark-theme] header[data-window-drag] { background: #0f0f0f; }',
      '  html body[data-ds-dark-theme] [data-composer-card] { background: #212121; }',
      '  html body[data-ds-dark-theme] [role="dialog"][aria-modal="true"] { background: #212121; }',
      '  html body[data-ds-dark-theme] [class*="_material"] { background: #212121; }',
      '  html body[data-ds-dark-theme] [class*="_sessionRow"][class*="_selected"],',
      '  html body[data-ds-dark-theme] [class*="_searchResultRow"][class*="_selected"],',
      '  html body[data-ds-dark-theme] [class*="_tab"][aria-selected="true"],',
      '  html body[data-ds-dark-theme] [class*="_tabActive"],',
      '  html body[data-ds-dark-theme] [class*="_pill"],',
      '  html body[data-ds-dark-theme] [class*="_chipActive"] { background: radial-gradient(58% 190% at 4% -35%, rgba(251, 113, 133, 0.42) 0%, rgba(251, 113, 133, 0.18) 34%, rgba(251, 113, 133, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.07) 100%); }',
      '}',

      // ----- reduced transparency: solid surfaces, no blur -----
      '@media (prefers-reduced-transparency: reduce) {',
      '  html body [class*="_sidebarCol"], html body header[data-window-drag],',
      '  html body [data-composer-card], html body [role="dialog"][aria-modal="true"],',
      '  html body [class*="_sessionRow"][class*="_selected"],',
      '  html body [class*="_searchResultRow"][class*="_selected"],',
      '  html body [class*="_tab"][aria-selected="true"], html body [class*="_tabActive"],',
      '  html body [class*="_detailTabActive"], html body [class*="_filterTabActive"],',
      '  html body [class*="_sourceTabActive"] {',
      '    -webkit-backdrop-filter: none;',
      '    backdrop-filter: none;',
      '  }',
      '  html body [class*="_sessionRow"][class*="_selected"],',
      '  html body [class*="_searchResultRow"][class*="_selected"],',
      '  html body [class*="_tab"][aria-selected="true"], html body [class*="_tabActive"],',
      '  html body [class*="_detailTabActive"], html body [class*="_filterTabActive"],',
      '  html body [class*="_sourceTabActive"], html body [class*="_pill"],',
      '  html body [class*="_chipActive"] { background: radial-gradient(58% 190% at 4% -35%, rgba(247, 168, 189, 0.62) 0%, rgba(249, 196, 209, 0.3) 34%, rgba(249, 196, 209, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 252, 252, 0.8) 100%); }',
      '  html body[data-ds-dark-theme] [class*="_sessionRow"][class*="_selected"],',
      '  html body[data-ds-dark-theme] [class*="_searchResultRow"][class*="_selected"],',
      '  html body[data-ds-dark-theme] [class*="_tab"][aria-selected="true"],',
      '  html body[data-ds-dark-theme] [class*="_tabActive"],',
      '  html body[data-ds-dark-theme] [class*="_pill"],',
      '  html body[data-ds-dark-theme] [class*="_chipActive"] { background: radial-gradient(58% 190% at 4% -35%, rgba(251, 113, 133, 0.42) 0%, rgba(251, 113, 133, 0.18) 34%, rgba(251, 113, 133, 0) 62%), linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.07) 100%); }',
      '  html body [class*="_sidebarCol"] { background: #fafafa; }',
      '  html body header[data-window-drag] { background: #ffffff; }',
      '  html body [data-composer-card] { background: #ffffff; }',
      '  html body [role="dialog"][aria-modal="true"] { background: #ffffff; }',
      '  html body[data-ds-dark-theme] [class*="_sidebarCol"] { background: #0f0f0f; }',
      '  html body[data-ds-dark-theme] header[data-window-drag] { background: #0f0f0f; }',
      '  html body[data-ds-dark-theme] [data-composer-card] { background: #212121; }',
      '  html body[data-ds-dark-theme] [role="dialog"][aria-modal="true"] { background: #212121; }',
      '}',
    ].join('\n')

    // Stylesheet for one accent: GLASS_CSS is the rose template;
    // every rose rgba literal is swapped for the accent equivalent.
    // Unit tests assert no rose literal survives a non-rose build.
    function buildGlassCss(accentId) {
      var id = isAccentId(accentId) ? accentId : DEFAULT_ACCENT
      if (id === DEFAULT_ACCENT) return GLASS_CSS
      var a = ACCENTS[id]
      var swaps = [
        ['rgba(244, 114, 182, 0.075)', rgba(a.washRgbLight, '0.075')],
        ['rgba(251, 207, 232, 0.07)', rgba(a.wash2RgbLight, '0.07')],
        ['rgba(225, 29, 72, 0.10)', rgba(a.washRgbDark, '0.10')],
        ['rgba(190, 24, 93, 0.09)', rgba(a.wash2RgbDark, '0.09')],
        ['rgba(247, 168, 189, 0.62)', rgba(a.pillRgbLight, '0.62')],
        ['rgba(249, 196, 209, 0.45)', rgba(a.pillMidRgbLight, '0.45')],
        ['rgba(249, 196, 209, 0.3)', rgba(a.pillMidRgbLight, '0.3')],
        ['rgba(249, 196, 209, 0)', rgba(a.pillMidRgbLight, '0')],
        ['rgba(245, 150, 176, 0.72)', rgba(a.pillHoverRgbLight, '0.72')],
        ['rgba(247, 182, 198, 0.36)', rgba(a.pillHoverMidRgbLight, '0.36')],
        ['rgba(247, 182, 198, 0)', rgba(a.pillHoverMidRgbLight, '0')],
        ['rgba(214, 140, 160, 0.07)', rgba(a.pillInsetRgb, '0.07')],
        ['rgba(160, 60, 80, 0.12)', rgba(a.shadowRgb, '0.12')],
        ['rgba(160, 60, 80, 0.1)', rgba(a.shadowRgb, '0.1')],
        ['rgba(251, 113, 133, 0.42)', rgba(a.pillRgbDark, '0.42')],
        ['rgba(251, 113, 133, 0.35)', rgba(a.pillRgbDark, '0.35')],
        ['rgba(251, 113, 133, 0.18)', rgba(a.pillRgbDark, '0.18')],
        ['rgba(251, 113, 133, 0)', rgba(a.pillRgbDark, '0')],
      ]
      var css = GLASS_CSS
      swaps.forEach(function (swap) {
        css = css.split(swap[0]).join(swap[1])
      })
      return css
    }


    // ----- interface language: Vietnamese / English / Simplified Chinese -----
    // The plugin owns exactly three interface languages. When the DSH
    // locale service is present the choice is synced with the native
    // Language preference (vi is registered as a language pack with a
    // small common/settings dictionary; stock namespaces without a
    // Vietnamese dictionary fall back to English, which the settings
    // row states plainly). Without the service the plugin still
    // translates its own UI and persists the choice in localStorage.
    var LANGUAGE_ORDER = ['vi', 'en', 'zh-CN']
    var LANGUAGE_STORAGE_KEY = 'dsh-theme-soft:language'
    var LANGUAGE_NATIVE_IDS = { vi: 'vi', en: 'en', 'zh-CN': 'zh' }
    var LANGUAGE_LABELS = { vi: 'Tiếng Việt', en: 'English', 'zh-CN': '中文' }
    var MESSAGES = {
      vi: {
        'settings.accent.title': 'Màu nhấn',
        'settings.accent.description': 'Áp dụng ngay cho vệt loang nền, pill đang chọn, vùng bôi đen, vòng focus và điểm nhấn. Sáng/tối đổi ở mục Appearance phía trên.',
        'settings.accent.aria': 'Màu nhấn của theme',
        'settings.language.title': 'Ngôn ngữ',
        'settings.language.description': 'Áp dụng ngay cho giao diện của plugin và đồng bộ với mục Language của DSH. Phần DSH gốc chưa có bản dịch tiếng Việt sẽ hiện tiếng Anh; English và 中文 dùng bản dịch sẵn của DSH.',
        'settings.language.aria': 'Ngôn ngữ giao diện của plugin',
        'accent.rose': 'Hồng',
        'accent.blue': 'Xanh dương',
        'accent.green': 'Xanh lá',
        'accent.orange': 'Cam',
        'accent.purple': 'Tím',
        'accent.neutral': 'Trung tính',
        'guide.description': 'Workspace, kết nối MCP, plugin, context và thay đổi Git của phiên hiện tại',
        'column.title': 'Environment',
        'column.refresh': 'Làm mới',
        'header.ariaKnown': 'Environment, Context đã dùng {percent}, bấm để mở/đóng cột Environment',
        'header.ariaUnknown': 'Environment, Context chưa có số liệu, bấm để mở/đóng cột Environment',
        'card.environment': 'Workspace',
        'card.connections': 'Kết nối / MCP',
        'card.plugins': 'Plugins',
        'card.context': 'Context',
        'card.autocompact': 'Auto-compact',
        'card.changes': 'Changes',
        'card.collapse': 'Thu gọn thẻ {title}',
        'card.expand': 'Mở thẻ {title}',
        'env.loadingWorkspace': 'Đang đọc workspace…',
        'env.workspaceFallback': 'Workspace',
        'env.folderMissing': 'Thư mục không còn tồn tại',
        'env.noWorkspace': 'Phiên này chưa gắn với workspace nào.',
        'instructions.title': 'Hướng dẫn',
        'instructions.none': 'Chưa có file hướng dẫn trong workspace',
        'instructions.detailEmpty': 'DSH đọc AGENTS.md và file hướng dẫn tương đương ở gốc workspace. Chưa thấy file nào ở đó.',
        'memory.title': 'Bộ nhớ',
        'memory.none': 'Chưa có file bộ nhớ trong workspace',
        'memory.detailEmpty': 'Mục này chỉ liệt kê MEMORY.md và chỉ mục bộ nhớ nếu workspace có.',
        'count.file.one': '{count} file',
        'count.file.other': '{count} file',
        'count.server.one': '{count} server',
        'count.server.other': '{count} server',
        'count.tool.one': '{count} tool',
        'count.tool.other': '{count} tool',
        'count.plugin.one': '{count} plugin',
        'count.plugin.other': '{count} plugin',
        'mcp.loading': 'Đang đọc trạng thái MCP…',
        'mcp.unavailable': 'Profile này không có MCP manager nên không đọc được trạng thái kết nối.',
        'mcp.error': 'Không đọc được trạng thái MCP lúc này. Bấm Làm mới để thử lại.',
        'mcp.none': 'Chưa có MCP server nào được cấu hình.',
        'mcp.noToolCount': 'Chưa có số tool',
        'mcp.notConfigured': 'không còn cấu hình',
        'mcp.detailConnected': 'Đã kết nối thật theo MCP manager, {tools} (đã đăng ký với eager, được chào với on-demand). Tên từng tool không nằm trong luồng trạng thái nên không liệt kê ở đây.',
        'mcp.detailState': 'Trạng thái runtime từ MCP manager: {state}. Chỉ ghi “Đã kết nối” khi manager báo connected.',
        'mcp.summaryConnected': '{count} đã kết nối',
        'mcp.summaryWaiting': '{count} chờ cấp quyền',
        'mcp.state.connected': 'Đã kết nối',
        'mcp.state.connecting': 'Đang kết nối',
        'mcp.state.reconnecting': 'Đang kết nối lại',
        'mcp.state.waitingCredentials': 'Thiếu thông tin đăng nhập',
        'mcp.state.waitingAuthorization': 'Chờ cấp quyền',
        'mcp.state.failed': 'Lỗi',
        'mcp.state.closed': 'Đã đóng',
        'mcp.state.disabled': 'Đang tắt',
        'mcp.state.unknown': 'Chưa kiểm chứng',
        'skills.title': 'Kỹ năng',
        'skills.badge': 'Phiên này',
        'skills.none': 'Chưa có kỹ năng nào áp dụng',
        'skills.loading': 'Đang đọc…',
        'skills.error': 'Không đọc được danh sách kỹ năng',
        'skills.detailEmpty': 'Danh sách kỹ năng áp dụng cho phiên hiện tại, đọc từ catalog của DSH.',
        'plugins.loading': 'Đang đọc danh sách plugin…',
        'plugins.unavailable': 'Profile này không có Plugin Manager nên không đọc được danh sách plugin.',
        'plugins.error': 'Không đọc được danh sách plugin lúc này. Bấm Làm mới để thử lại.',
        'plugins.none': 'Chưa có plugin cài thêm nào đang áp dụng cho profile này.',
        'plugins.alsoMcp': 'cũng là MCP server ở mục trên',
        'plugins.package': 'Gói: {name}',
        'plugins.kindLine': 'Loại: Plugin {kind}{mcp}.',
        'plugins.kindMcp': ', đồng thời đăng ký MCP server',
        'plugins.kindNotMcp': ', không phải MCP server',
        'plugins.components': 'Thành phần đã đăng ký:',
        'plugins.summaryRunning': '{count} đang chạy',
        'plugin.kind.official': 'Chính thống',
        'plugin.kind.outside': 'Ngoài nền',
        'plugin.state.active': 'Đang chạy',
        'plugin.state.loading': 'Đang tải',
        'plugin.state.unloading': 'Đang dừng',
        'plugin.state.failed': 'Lỗi',
        'plugin.state.disabled': 'Đã tắt',
        'plugin.state.installed': 'Đã cài',
        'plugin.state.unknown': 'Chưa kiểm chứng',
        'context.empty': 'Chưa có số liệu context. Gửi một tin nhắn trong phiên này, số liệu sẽ hiện ở đây.',
        'context.part.messages': 'Hội thoại',
        'context.part.tools': 'Công cụ',
        'context.part.system': 'Hướng dẫn hệ thống',
        'context.part.free': 'Còn trống tới ngưỡng auto-compact',
        'context.part.buffer': 'Vùng đệm auto-compact',
        'context.used': '{percent} đã dùng',
        'context.noData': 'Chưa có số liệu',
        'context.noteEstimate': 'Số chia nhóm là ước lượng của DSH.',
        'context.noteNormalised': 'Số chia nhóm là ước lượng của DSH, đã chuẩn hoá theo tổng đã dùng.',
        'context.noteNoBreakdown': 'DSH chưa có số chia nhóm cho phiên này.',
        'context.session': 'Cả phiên: {bits}',
        'context.cacheHit': 'Cache hit {percent}',
        'context.input': 'Input {tokens}',
        'context.output': 'Output {tokens}',
        'autocompact.over': 'Đã qua ngưỡng auto-compact ước lượng ({threshold} token); DSH sẽ tự compact khi điều kiện chín.',
        'autocompact.under': 'Ước lượng compact ở {threshold} token, còn khoảng {remaining} token. Ngưỡng thật có thể thấp hơn.',
        'autocompact.empty': 'Chưa có số liệu để ước lượng ngưỡng auto-compact.',
        'autocompact.summary': 'Ngưỡng ~{threshold}',
        'autocompact.limitLabel': 'Giới hạn cảnh báo',
        'autocompact.limitDsh': 'Theo DSH',
        'autocompact.limitNote': 'Giới hạn cảnh báo của plugin, lưu trên trình duyệt này. DSH rc.1 không cho plugin đổi ngưỡng auto-compact gốc; DSH vẫn tự compact theo ngưỡng của nó, có thể sớm hơn giới hạn bạn chọn.',
        'autocompact.limitUnder': 'Cảnh báo ở {threshold} token ({percent}% cửa sổ), còn khoảng {remaining} token.',
        'autocompact.limitOver': 'Đã vượt giới hạn cảnh báo {threshold} token ({percent}% cửa sổ). Nên compact sớm.',
        'autocompact.limitAria': 'Chọn giới hạn cảnh báo compact',
        'compact.confirm': 'Compact sẽ tóm tắt lịch sử cũ của phiên này để giải phóng context. Tiếp tục?',
        'compact.now': 'Compact ngay',
        'compact.cancel': 'Huỷ',
        'compact.session': 'Compact session',
        'compact.running': 'Đang compact…',
        'compact.done': 'Đã compact.',
        'compact.unavailable': 'Lệnh /compact không khả dụng trong phiên này.',
        'compact.failed': 'Không compact được: {detail}',
        'compact.unknownError': 'lỗi không rõ',
        'compact.runningNote': 'Phiên đang chạy, compact chỉ dùng được khi agent rảnh.',
        'compact.noCommands': 'Profile này không có lệnh /compact; gõ /compact trong khung chat nếu DSH hỗ trợ.',
        'changes.loading': 'Đang đọc Git…',
        'changes.notRepo': 'Workspace này không phải Git repo.',
        'changes.changed.one': '{count} file đổi',
        'changes.changed.other': '{count} file đổi',
        'changes.untracked.one': '{count} file mới chưa theo dõi',
        'changes.untracked.other': '{count} file mới chưa theo dõi',
        'changes.binary.one': '{count} file nhị phân',
        'changes.binary.other': '{count} file nhị phân',
        'changes.note': 'Số dòng tính trên file đã theo dõi so với HEAD; file mới chưa theo dõi chỉ tính vào số file.',
        'changes.createPr': 'Tạo PR',
        'changes.prNote': 'Mở trang compare của GitHub ({base} ← {branch}), không tự push hay tạo PR.',
        'pr.detached': 'Đang ở detached HEAD, không có branch để tạo PR.',
        'pr.baseBranch': 'Đang ở branch gốc ({base}), hãy tạo branch mới để mở PR.',
        'pr.notPushed': 'Branch chưa push lên origin nên chưa mở được trang tạo PR.',
        'pr.unknownBase': 'Chưa xác định được branch gốc trên origin.',
        'pr.notGitHub': 'Remote origin không phải GitHub.',
      },
      en: {
        'settings.accent.title': 'Accent colour',
        'settings.accent.description': 'Applies immediately to the background wash, selected pills, text selection, focus ring and accents. Switch light/dark in Appearance above.',
        'settings.accent.aria': 'Theme accent colour',
        'settings.language.title': 'Language',
        'settings.language.description': 'Applies immediately to this plugin and syncs with the DSH Language preference. Stock DSH areas without a Vietnamese dictionary fall back to English; English and 中文 use the built-in DSH translations.',
        'settings.language.aria': 'Plugin interface language',
        'accent.rose': 'Rose',
        'accent.blue': 'Blue',
        'accent.green': 'Green',
        'accent.orange': 'Orange',
        'accent.purple': 'Purple',
        'accent.neutral': 'Neutral',
        'guide.description': 'Workspace, MCP connections, plugins, context and Git changes for the current session',
        'column.title': 'Environment',
        'column.refresh': 'Refresh',
        'header.ariaKnown': 'Environment, context {percent} used, activate to open or close the Environment column',
        'header.ariaUnknown': 'Environment, no context data yet, activate to open or close the Environment column',
        'card.environment': 'Workspace',
        'card.connections': 'Connections / MCP',
        'card.plugins': 'Plugins',
        'card.context': 'Context',
        'card.autocompact': 'Auto-compact',
        'card.changes': 'Changes',
        'card.collapse': 'Collapse the {title} card',
        'card.expand': 'Expand the {title} card',
        'env.loadingWorkspace': 'Reading workspace…',
        'env.workspaceFallback': 'Workspace',
        'env.folderMissing': 'Folder no longer exists',
        'env.noWorkspace': 'This session is not attached to a workspace.',
        'instructions.title': 'Instructions',
        'instructions.none': 'No instruction file in this workspace',
        'instructions.detailEmpty': 'DSH reads AGENTS.md and equivalent instruction files at the workspace root. None were found there.',
        'memory.title': 'Memory',
        'memory.none': 'No memory file in this workspace',
        'memory.detailEmpty': 'This row only lists MEMORY.md and memory index files when the workspace has them.',
        'count.file.one': '{count} file',
        'count.file.other': '{count} files',
        'count.server.one': '{count} server',
        'count.server.other': '{count} servers',
        'count.tool.one': '{count} tool',
        'count.tool.other': '{count} tools',
        'count.plugin.one': '{count} plugin',
        'count.plugin.other': '{count} plugins',
        'mcp.loading': 'Reading MCP state…',
        'mcp.unavailable': 'This profile has no MCP manager, so connection state cannot be read.',
        'mcp.error': 'MCP state could not be read right now. Use Refresh to try again.',
        'mcp.none': 'No MCP server is configured yet.',
        'mcp.noToolCount': 'No tool count yet',
        'mcp.notConfigured': 'no longer configured',
        'mcp.detailConnected': 'Really connected according to the MCP manager, {tools} (registered for eager loading, offered for on-demand). Individual tool names are not in the status stream, so they are not listed here.',
        'mcp.detailState': 'Runtime state from the MCP manager: {state}. “Connected” is only shown when the manager reports connected.',
        'mcp.summaryConnected': '{count} connected',
        'mcp.summaryWaiting': '{count} waiting for authorization',
        'mcp.state.connected': 'Connected',
        'mcp.state.connecting': 'Connecting',
        'mcp.state.reconnecting': 'Reconnecting',
        'mcp.state.waitingCredentials': 'Missing credentials',
        'mcp.state.waitingAuthorization': 'Waiting for authorization',
        'mcp.state.failed': 'Error',
        'mcp.state.closed': 'Closed',
        'mcp.state.disabled': 'Off',
        'mcp.state.unknown': 'Unverified',
        'skills.title': 'Skills',
        'skills.badge': 'This session',
        'skills.none': 'No skills apply yet',
        'skills.loading': 'Reading…',
        'skills.error': 'Skill list could not be read',
        'skills.detailEmpty': 'Skills applying to the current session, read from the DSH catalog.',
        'plugins.loading': 'Reading the plugin list…',
        'plugins.unavailable': 'This profile has no Plugin Manager, so the plugin list cannot be read.',
        'plugins.error': 'The plugin list could not be read right now. Use Refresh to try again.',
        'plugins.none': 'No additional plugin applies to this profile yet.',
        'plugins.alsoMcp': 'also an MCP server above',
        'plugins.package': 'Package: {name}',
        'plugins.kindLine': 'Kind: {kind} plugin{mcp}.',
        'plugins.kindMcp': ', also registers an MCP server',
        'plugins.kindNotMcp': ', not an MCP server',
        'plugins.components': 'Registered components:',
        'plugins.summaryRunning': '{count} running',
        'plugin.kind.official': 'Official',
        'plugin.kind.outside': 'Outside base',
        'plugin.state.active': 'Running',
        'plugin.state.loading': 'Loading',
        'plugin.state.unloading': 'Stopping',
        'plugin.state.failed': 'Error',
        'plugin.state.disabled': 'Disabled',
        'plugin.state.installed': 'Installed',
        'plugin.state.unknown': 'Unverified',
        'context.empty': 'No context data yet. Send a message in this session and the figures will appear here.',
        'context.part.messages': 'Conversation',
        'context.part.tools': 'Tools',
        'context.part.system': 'System instructions',
        'context.part.free': 'Free up to the auto-compact threshold',
        'context.part.buffer': 'Auto-compact buffer',
        'context.used': '{percent} used',
        'context.noData': 'No data yet',
        'context.noteEstimate': 'The group split is a DSH estimate.',
        'context.noteNormalised': 'The group split is a DSH estimate, normalised to the used total.',
        'context.noteNoBreakdown': 'DSH has no group split for this session yet.',
        'context.session': 'Session total: {bits}',
        'context.cacheHit': 'Cache hit {percent}',
        'context.input': 'Input {tokens}',
        'context.output': 'Output {tokens}',
        'autocompact.over': 'Past the estimated auto-compact threshold ({threshold} tokens); DSH will compact when conditions are ready.',
        'autocompact.under': 'Estimated to compact at {threshold} tokens, about {remaining} tokens to go. The real threshold may be lower.',
        'autocompact.empty': 'No data yet to estimate the auto-compact threshold.',
        'autocompact.summary': 'Threshold ~{threshold}',
        'autocompact.limitLabel': 'Warning limit',
        'autocompact.limitDsh': 'Follow DSH',
        'autocompact.limitNote': 'A plugin warning limit stored in this browser. DSH rc.1 does not let plugins change the built-in auto-compact threshold; DSH still compacts on its own threshold, which may be earlier than your chosen limit.',
        'autocompact.limitUnder': 'Warns at {threshold} tokens ({percent}% of the window), about {remaining} tokens to go.',
        'autocompact.limitOver': 'Past the {threshold}-token warning limit ({percent}% of the window). Consider compacting soon.',
        'autocompact.limitAria': 'Choose the compact warning limit',
        'compact.confirm': 'Compacting summarises older history in this session to free context. Continue?',
        'compact.now': 'Compact now',
        'compact.cancel': 'Cancel',
        'compact.session': 'Compact session',
        'compact.running': 'Compacting…',
        'compact.done': 'Compacted.',
        'compact.unavailable': 'The /compact command is not available in this session.',
        'compact.failed': 'Could not compact: {detail}',
        'compact.unknownError': 'unknown error',
        'compact.runningNote': 'The session is running; compact is available when the agent is idle.',
        'compact.noCommands': 'This profile has no /compact command; type /compact in the chat box if DSH supports it.',
        'changes.loading': 'Reading Git…',
        'changes.notRepo': 'This workspace is not a Git repository.',
        'changes.changed.one': '{count} changed file',
        'changes.changed.other': '{count} changed files',
        'changes.untracked.one': '{count} new untracked file',
        'changes.untracked.other': '{count} new untracked files',
        'changes.binary.one': '{count} binary file',
        'changes.binary.other': '{count} binary files',
        'changes.note': 'Line counts cover tracked files against HEAD; new untracked files only count toward the file total.',
        'changes.createPr': 'Create PR',
        'changes.prNote': 'Opens the GitHub compare page ({base} ← {branch}); nothing is pushed and no PR is created for you.',
        'pr.detached': 'Detached HEAD: there is no branch to open a PR from.',
        'pr.baseBranch': 'On the base branch ({base}); create a new branch to open a PR.',
        'pr.notPushed': 'The branch has not been pushed to origin, so the PR page cannot be opened yet.',
        'pr.unknownBase': 'The base branch on origin could not be determined.',
        'pr.notGitHub': 'The origin remote is not GitHub.',
      },
      'zh-CN': {
        'settings.accent.title': '强调色',
        'settings.accent.description': '立即应用于背景晕染、选中胶囊、文本选区、焦点环和强调元素。亮/暗模式在上方 Appearance 中切换。',
        'settings.accent.aria': '主题强调色',
        'settings.language.title': '语言',
        'settings.language.description': '立即应用于本插件界面，并与 DSH 的 Language 偏好同步。DSH 原生区域暂无越南语词典时回退为英文；English 和中文使用 DSH 内置翻译。',
        'settings.language.aria': '插件界面语言',
        'accent.rose': '玫瑰粉',
        'accent.blue': '蓝色',
        'accent.green': '绿色',
        'accent.orange': '橙色',
        'accent.purple': '紫色',
        'accent.neutral': '中性灰',
        'guide.description': '当前会话的工作区、MCP 连接、插件、上下文与 Git 变更',
        'column.title': '环境',
        'column.refresh': '刷新',
        'header.ariaKnown': '环境，上下文已用 {percent}，点击打开或关闭环境栏',
        'header.ariaUnknown': '环境，暂无上下文数据，点击打开或关闭环境栏',
        'card.environment': '工作区',
        'card.connections': '连接 / MCP',
        'card.plugins': '插件',
        'card.context': '上下文',
        'card.autocompact': '自动压缩',
        'card.changes': '变更',
        'card.collapse': '折叠{title}卡片',
        'card.expand': '展开{title}卡片',
        'env.loadingWorkspace': '正在读取工作区…',
        'env.workspaceFallback': '工作区',
        'env.folderMissing': '文件夹已不存在',
        'env.noWorkspace': '此会话尚未关联工作区。',
        'instructions.title': '说明文件',
        'instructions.none': '工作区中没有说明文件',
        'instructions.detailEmpty': 'DSH 会读取工作区根目录的 AGENTS.md 及同类说明文件。此处未找到。',
        'memory.title': '记忆文件',
        'memory.none': '工作区中没有记忆文件',
        'memory.detailEmpty': '此处仅列出工作区中存在的 MEMORY.md 和记忆索引文件。',
        'count.file.one': '{count} 个文件',
        'count.file.other': '{count} 个文件',
        'count.server.one': '{count} 个服务器',
        'count.server.other': '{count} 个服务器',
        'count.tool.one': '{count} 个工具',
        'count.tool.other': '{count} 个工具',
        'count.plugin.one': '{count} 个插件',
        'count.plugin.other': '{count} 个插件',
        'mcp.loading': '正在读取 MCP 状态…',
        'mcp.unavailable': '此 profile 没有 MCP manager，无法读取连接状态。',
        'mcp.error': '暂时无法读取 MCP 状态。点击刷新重试。',
        'mcp.none': '尚未配置 MCP 服务器。',
        'mcp.noToolCount': '暂无工具数量',
        'mcp.notConfigured': '已不在配置中',
        'mcp.detailConnected': '根据 MCP manager 确实已连接，{tools}（eager 模式为已注册，on-demand 模式为已提供）。状态流中没有单个工具名称，因此不在此处列出。',
        'mcp.detailState': 'MCP manager 的运行时状态：{state}。仅当 manager 报告 connected 时才显示“已连接”。',
        'mcp.summaryConnected': '{count} 个已连接',
        'mcp.summaryWaiting': '{count} 个等待授权',
        'mcp.state.connected': '已连接',
        'mcp.state.connecting': '连接中',
        'mcp.state.reconnecting': '重新连接中',
        'mcp.state.waitingCredentials': '缺少登录信息',
        'mcp.state.waitingAuthorization': '等待授权',
        'mcp.state.failed': '错误',
        'mcp.state.closed': '已关闭',
        'mcp.state.disabled': '已关闭',
        'mcp.state.unknown': '未验证',
        'skills.title': '技能',
        'skills.badge': '本会话',
        'skills.none': '暂无适用技能',
        'skills.loading': '正在读取…',
        'skills.error': '无法读取技能列表',
        'skills.detailEmpty': '适用于当前会话的技能，读取自 DSH catalog。',
        'plugins.loading': '正在读取插件列表…',
        'plugins.unavailable': '此 profile 没有 Plugin Manager，无法读取插件列表。',
        'plugins.error': '暂时无法读取插件列表。点击刷新重试。',
        'plugins.none': '此 profile 暂无额外插件。',
        'plugins.alsoMcp': '同时也是上方 MCP 服务器',
        'plugins.package': '包：{name}',
        'plugins.kindLine': '类型：{kind}插件{mcp}。',
        'plugins.kindMcp': '，同时注册 MCP 服务器',
        'plugins.kindNotMcp': '，不是 MCP 服务器',
        'plugins.components': '已注册组件：',
        'plugins.summaryRunning': '{count} 个运行中',
        'plugin.kind.official': '官方',
        'plugin.kind.outside': '基础包外',
        'plugin.state.active': '运行中',
        'plugin.state.loading': '加载中',
        'plugin.state.unloading': '停止中',
        'plugin.state.failed': '错误',
        'plugin.state.disabled': '已禁用',
        'plugin.state.installed': '已安装',
        'plugin.state.unknown': '未验证',
        'context.empty': '暂无上下文数据。在此会话发送一条消息后，数据会显示在这里。',
        'context.part.messages': '对话',
        'context.part.tools': '工具',
        'context.part.system': '系统说明',
        'context.part.free': '距自动压缩阈值的空余',
        'context.part.buffer': '自动压缩缓冲区',
        'context.used': '已用 {percent}',
        'context.noData': '暂无数据',
        'context.noteEstimate': '分组拆分是 DSH 的估算。',
        'context.noteNormalised': '分组拆分是 DSH 的估算，已按已用总量归一化。',
        'context.noteNoBreakdown': 'DSH 暂无此会话的分组拆分。',
        'context.session': '整个会话：{bits}',
        'context.cacheHit': '缓存命中 {percent}',
        'context.input': '输入 {tokens}',
        'context.output': '输出 {tokens}',
        'autocompact.over': '已超过估算的自动压缩阈值（{threshold} token）；条件满足时 DSH 会自动压缩。',
        'autocompact.under': '估算在 {threshold} token 时压缩，还剩约 {remaining} token。真实阈值可能更低。',
        'autocompact.empty': '暂无数据估算自动压缩阈值。',
        'autocompact.summary': '阈值 ~{threshold}',
        'autocompact.limitLabel': '警告上限',
        'autocompact.limitDsh': '跟随 DSH',
        'autocompact.limitNote': '这是保存在此浏览器中的插件警告上限。DSH rc.1 不允许插件更改内置的自动压缩阈值；DSH 仍按自身阈值压缩，可能早于你选择的上限。',
        'autocompact.limitUnder': '在 {threshold} token（窗口的 {percent}%）时警告，还剩约 {remaining} token。',
        'autocompact.limitOver': '已超过 {threshold} token 的警告上限（窗口的 {percent}%），建议尽快压缩。',
        'autocompact.limitAria': '选择压缩警告上限',
        'compact.confirm': '压缩会总结此会话的旧历史以释放上下文。继续吗？',
        'compact.now': '立即压缩',
        'compact.cancel': '取消',
        'compact.session': '压缩会话',
        'compact.running': '正在压缩…',
        'compact.done': '已压缩。',
        'compact.unavailable': '此会话中 /compact 命令不可用。',
        'compact.failed': '无法压缩：{detail}',
        'compact.unknownError': '未知错误',
        'compact.runningNote': '会话正在运行；agent 空闲时才能压缩。',
        'compact.noCommands': '此 profile 没有 /compact 命令；如 DSH 支持，可在聊天框输入 /compact。',
        'changes.loading': '正在读取 Git…',
        'changes.notRepo': '此工作区不是 Git 仓库。',
        'changes.changed.one': '{count} 个文件已变更',
        'changes.changed.other': '{count} 个文件已变更',
        'changes.untracked.one': '{count} 个新文件未跟踪',
        'changes.untracked.other': '{count} 个新文件未跟踪',
        'changes.binary.one': '{count} 个二进制文件',
        'changes.binary.other': '{count} 个二进制文件',
        'changes.note': '行数统计已跟踪文件与 HEAD 的差异；未跟踪新文件仅计入文件数。',
        'changes.createPr': '创建 PR',
        'changes.prNote': '打开 GitHub compare 页面（{base} ← {branch}），不会自动 push 或创建 PR。',
        'pr.detached': '处于 detached HEAD，没有可创建 PR 的分支。',
        'pr.baseBranch': '当前在基础分支（{base}），请新建分支再创建 PR。',
        'pr.notPushed': '分支尚未 push 到 origin，暂无法打开创建 PR 页面。',
        'pr.unknownBase': '无法确定 origin 上的基础分支。',
        'pr.notGitHub': 'origin 远程不是 GitHub。',
      },
    }
    // Small Vietnamese dictionaries for the stock namespaces this plugin
    // can honestly cover; every other stock namespace falls back to
    // English through the registered fallback chain.
    var VI_COMMON_MESSAGES = {
      ok: 'OK', cancel: 'Huỷ', close: 'Đóng', copy: 'Sao chép', copied: 'Đã sao chép',
      'codeBlock.title': 'Khối mã', 'codeBlock.wrap': 'Xuống dòng', 'codeBlock.unwrap': 'Không xuống dòng',
      'copy.failed': 'Sao chép thất bại', 'copy.value': 'Sao chép giá trị', 'copy.json': 'Sao chép JSON',
      'copy.path': 'Sao chép đường dẫn thuộc tính', 'copy.prettyJson': 'Sao chép JSON dễ đọc',
      'copy.compactJson': 'Sao chép JSON gọn', 'copy.optionsHint': '{action}; chuột phải để xem tuỳ chọn sao chép',
      retry: 'Thử lại', loading: 'Đang tải…', 'load.failed': 'Tải thất bại', submit: 'Gửi',
      submitting: 'Đang gửi…', next: 'Tiếp', previous: 'Trước', skip: 'Bỏ qua', delete: 'Xoá',
      edit: 'Sửa', save: 'Lưu', search: 'Tìm kiếm', more: 'Thêm', collapse: 'Thu gọn',
      expand: 'Mở rộng', back: 'Quay lại', 'brand.localBuild': 'DSH Local Build',
      'workspace.defaultName': 'Workspace mặc định', unknown: 'Không rõ', none: 'Không có',
      truncated: 'Đã cắt bớt', 'json.label': 'JSON', 'markdown.footnotes': 'Chú thích',
      'markdown.truncatedCharacters': '… đã cắt {total} ký tự',
      'number.thousand': '{value}K', 'number.million': '{value}M',
    }
    function isLanguageId(id) {
      return LANGUAGE_ORDER.indexOf(id) !== -1
    }
    function matchLanguageTag(tag) {
      if (typeof tag !== 'string') return null
      var lower = tag.toLowerCase()
      if (lower === 'vi' || lower.indexOf('vi-') === 0) return 'vi'
      if (lower === 'en' || lower.indexOf('en-') === 0) return 'en'
      if (lower === 'zh' || lower.indexOf('zh-') === 0) return 'zh-CN'
      return null
    }
    function resolveLanguageId(saved, nativeActive, browserLanguages) {
      if (isLanguageId(saved)) return saved
      var fromNative = matchLanguageTag(nativeActive)
      if (fromNative) return fromNative
      var tags = Array.isArray(browserLanguages) ? browserLanguages : []
      for (var i = 0; i < tags.length; i++) {
        var matched = matchLanguageTag(tags[i])
        if (matched) return matched
      }
      return 'vi'
    }
    function browserLanguageTags() {
      try {
        if (typeof navigator === 'undefined') return []
        var tags = Array.isArray(navigator.languages) ? navigator.languages.slice() : []
        if (navigator.language) tags.push(navigator.language)
        return tags
      } catch (e) {
        return []
      }
    }
    function loadLanguageId(storage) {
      var store = storage || accentStorage()
      try {
        var saved = store ? store.getItem(LANGUAGE_STORAGE_KEY) : null
        return isLanguageId(saved) ? saved : null
      } catch (e) {
        return null
      }
    }
    function saveLanguageId(id, storage) {
      var store = storage || accentStorage()
      try {
        if (store && isLanguageId(id)) store.setItem(LANGUAGE_STORAGE_KEY, id)
      } catch (e) { /* private mode: choice lasts for the session */ }
    }
    var currentLanguageId = resolveLanguageId(loadLanguageId(), null, browserLanguageTags())
    var languageListeners = []
    var localeService = null
    function getLanguageId() {
      return currentLanguageId
    }
    function t(key, params) {
      var dict = MESSAGES[currentLanguageId] || MESSAGES.vi
      var template = dict[key] || MESSAGES.en[key] || key
      if (!params) return template
      return template.replace(/\{(\w+)\}/g, function (match, name) {
        return name in params ? String(params[name]) : match
      })
    }
    function countText(base, count) {
      return t(base + (count === 1 ? '.one' : '.other'), { count: count })
    }
    function notifyLanguage() {
      languageListeners.slice().forEach(function (fn) { fn(currentLanguageId) })
    }
    function useLanguageTick() {
      var state = React.useState(currentLanguageId)
      React.useEffect(function () {
        var listener = function (id) { state[1](id) }
        languageListeners.push(listener)
        return function () {
          languageListeners = languageListeners.filter(function (fn) { return fn !== listener })
        }
      }, [])
      return state[0]
    }
    function setLanguage(id, options) {
      if (!isLanguageId(id)) return currentLanguageId
      var opts = options || {}
      var changed = id !== currentLanguageId
      currentLanguageId = id
      if (opts.persist !== false) saveLanguageId(id)
      if (opts.syncNative !== false && localeService
        && typeof localeService.setLocale === 'function') {
        try { localeService.setLocale(LANGUAGE_NATIVE_IDS[id]) } catch (e) { /* plugin UI still switched */ }
      }
      if (changed) notifyLanguage()
      return currentLanguageId
    }
    function adoptNativeLocale(active) {
      var mapped = matchLanguageTag(active)
      if (mapped && mapped !== currentLanguageId) {
        setLanguage(mapped, { syncNative: false })
      }
      return currentLanguageId
    }
    // Attach the official DSH locale service when present: register the
    // Vietnamese language pack + this plugin's dictionaries, then sync
    // both ways. Every step is guarded so a profile without the service
    // (or with a duplicate registration) still gets the plugin UI.
    function attachLocaleService(service, registerEffect) {
      if (!service) return function () {}
      localeService = service
      var disposers = []
      function own(register) {
        try {
          var dispose = registerEffect ? registerEffect(register) : register()
          if (typeof dispose === 'function') disposers.push(dispose)
        } catch (e) { /* duplicate or unavailable: keep the rest */ }
      }
      if (typeof service.addLanguage === 'function') {
        own(function () {
          return service.addLanguage({ id: 'vi', label: 'Tiếng Việt', fallback: 'en' })
        })
      }
      if (typeof service.register === 'function') {
        own(function () {
          return service.register('theme-soft', {
            en: MESSAGES.en, zh: MESSAGES['zh-CN'], vi: MESSAGES.vi,
          })
        })
        own(function () { return service.register('common', 'vi', VI_COMMON_MESSAGES) })
        own(function () {
          return service.register('settings.locale', 'vi', { 'language.title': 'Ngôn ngữ' })
        })
      }
      var unsubscribe = null
      if (typeof service.subscribe === 'function') {
        try {
          unsubscribe = service.subscribe(function () {
            var snapshot = typeof service.getSnapshot === 'function' ? service.getSnapshot() : null
            if (snapshot) adoptNativeLocale(snapshot.active)
          })
        } catch (e) { unsubscribe = null }
      }
      var saved = loadLanguageId()
      var snapshot = typeof service.getSnapshot === 'function' ? service.getSnapshot() : null
      if (saved) {
        // An explicit earlier plugin choice wins and is pushed to DSH.
        if (typeof service.setLocale === 'function') {
          try { service.setLocale(LANGUAGE_NATIVE_IDS[saved]) } catch (e) {}
        }
        if (saved !== currentLanguageId) setLanguage(saved, { syncNative: false })
      } else if (snapshot) {
        adoptNativeLocale(snapshot.active)
      }
      return function () {
        if (typeof unsubscribe === 'function') unsubscribe()
        disposers.slice().reverse().forEach(function (dispose) {
          try { dispose() } catch (e) {}
        })
        if (localeService === service) localeService = null
      }
    }

    // ----- accent runtime state -----
    var currentAccentId = loadAccentId()
    var accentListeners = []
    var runtime = { ctx: null, styleEl: null }

    function getAccentId() {
      return currentAccentId
    }
    function notifyAccent() {
      accentListeners.slice().forEach(function (fn) { fn(currentAccentId) })
    }
    // Switch accent immediately: re-register the token layer under
    // the same source (the runtime replaces it) and swap the
    // stylesheet text in place. No reload, appearance untouched.
    function setAccent(id) {
      if (!isAccentId(id)) return currentAccentId
      currentAccentId = id
      saveAccentId(id)
      if (runtime.ctx) {
        runtime.ctx.theme.overrideTokens('dsh-theme-soft', buildTokens(id))
      }
      if (runtime.styleEl) {
        runtime.styleEl.textContent = buildGlassCss(id)
      }
      notifyAccent()
      return currentAccentId
    }

    function installGlassCss() {
      if (typeof document === 'undefined' || !document.head) return function () {}
      var style = document.createElement('style')
      style.id = 'dsh-theme-soft-glass'
      style.textContent = buildGlassCss(currentAccentId)
      document.head.appendChild(style)
      runtime.styleEl = style
      return function () {
        style.remove()
        if (runtime.styleEl === style) runtime.styleEl = null
      }
    }

    // ----- Settings > General accent colour row (v0.7.0) -----
    // Registered into the official `settings.general.item` list slot
    // at order 12, right under Appearance (10) and font size (11).
    // Inline styles read the theme tokens, so the row follows the
    // active light/dark scheme and accent without its own palette.
    function AccentRow() {
      useLanguageTick()
      var state = React.useState(currentAccentId)
      var accentId = state[0]
      var setAccentId = state[1]
      React.useEffect(function () {
        var listener = function (id) { setAccentId(id) }
        accentListeners.push(listener)
        return function () {
          accentListeners = accentListeners.filter(function (fn) { return fn !== listener })
        }
      }, [])
      var h = React.createElement
      return h('div', { style: { padding: '4px 0 8px' } }, [
        h('div', {
          key: 'title',
          style: {
            fontSize: 14, fontWeight: 600, marginBottom: 4,
            color: 'var(--dsw-alias-label-primary)',
          },
        }, t('settings.accent.title')),
        h('div', {
          key: 'desc',
          style: {
            fontSize: 12.5, lineHeight: 1.45, marginBottom: 10,
            color: 'var(--dsw-alias-label-secondary)',
          },
        }, t('settings.accent.description')),
        h('div', {
          key: 'row',
          role: 'group',
          'aria-label': t('settings.accent.aria'),
          style: { display: 'flex', flexWrap: 'wrap', gap: 10 },
        }, ACCENT_ORDER.map(function (id) {
          var accent = ACCENTS[id]
          var selected = accentId === id
          return h('button', {
            key: id,
            type: 'button',
            'aria-pressed': selected,
            title: t('accent.' + id),
            onClick: function () { setAccent(id) },
            style: {
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              background: 'transparent', border: 'none', cursor: 'pointer',
              padding: '4px 2px', font: 'inherit',
            },
          }, [
            h('span', {
              key: 'swatch',
              'aria-hidden': 'true',
              style: {
                width: 28, height: 28, borderRadius: 999,
                background: accent.swatch,
                boxShadow: selected
                  ? '0 0 0 2px var(--dsw-alias-bg-layer-1), 0 0 0 4px var(--dsw-alias-label-primary)'
                  : 'inset 0 0 0 1px rgba(127, 127, 127, 0.3)',
              },
            }),
            h('span', {
              key: 'label',
              style: {
                fontSize: 12,
                fontWeight: selected ? 600 : 400,
                color: selected
                  ? 'var(--dsw-alias-label-primary)'
                  : 'var(--dsw-alias-label-secondary)',
              },
            }, t('accent.' + id)),
          ])
        })),
      ])
    }


    // ----- Settings > General language row (v0.8.4) -----
    // Exactly three plugin interface languages, native names kept.
    // Switching applies immediately and syncs the DSH Language
    // preference when the locale service is present.
    function LanguageRow() {
      var languageId = useLanguageTick()
      var h = React.createElement
      return h('div', { style: { padding: '4px 0 8px' } }, [
        h('div', {
          key: 'title',
          style: {
            fontSize: 14, fontWeight: 600, marginBottom: 4,
            color: 'var(--dsw-alias-label-primary)',
          },
        }, t('settings.language.title')),
        h('div', {
          key: 'desc',
          style: {
            fontSize: 12.5, lineHeight: 1.45, marginBottom: 10,
            color: 'var(--dsw-alias-label-secondary)',
          },
        }, t('settings.language.description')),
        h('div', {
          key: 'row',
          role: 'group',
          'aria-label': t('settings.language.aria'),
          style: { display: 'flex', flexWrap: 'wrap', gap: 8 },
        }, LANGUAGE_ORDER.map(function (id) {
          var selected = languageId === id
          return h('button', {
            key: id,
            type: 'button',
            'aria-pressed': selected,
            title: LANGUAGE_LABELS[id],
            onClick: function () { setLanguage(id) },
            style: {
              border: 'none', cursor: 'pointer', font: 'inherit', fontSize: 13,
              fontWeight: selected ? 650 : 500, borderRadius: 999,
              padding: '7px 14px',
              color: selected
                ? 'var(--dsw-alias-button-primary-label, #fff)'
                : 'var(--dsw-alias-label-primary)',
              background: selected
                ? 'var(--dsw-alias-button-primary-fill, #0f0f0f)'
                : 'var(--dsw-alias-button-primary-dimmed)',
            },
          }, LANGUAGE_LABELS[id])
        })),
      ])
    }

    // ----- Environment column (v0.8.0, merged context panel) -----
    // A native Right Sidebar page tab: the column is a real grid track,
    // the chat shrinks beside it, and terminal/files/preview stay as
    // sibling tabs. The header button only opens/closes the column.
    // Data: session projections (context), the MCP manager watch stream
    // (connection state), the skills catalog, and this plugin's own
    // authenticated read-only host route (workspace/Git metadata).
    var ENV_ID = 'dsh-theme-soft/environment'
    var ENV_KIND = 'theme-soft-environment'
    var h = React.createElement

    var envRuntime = {
      sidebarRight: null,
      remote: null,
      mcpManager: null,
      skills: null,
      commands: null,
      pluginManager: null,
      listeners: [],
    }
    function notifyEnvRuntime() {
      envRuntime.listeners.slice().forEach(function (fn) { fn() })
    }
    function subscribeEnvRuntime(fn) {
      envRuntime.listeners.push(fn)
      return function () {
        envRuntime.listeners = envRuntime.listeners.filter(function (item) { return item !== fn })
      }
    }

    function finiteNonNegative(value) {
      return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0
    }
    function formatTokens(value) {
      var n = finiteNonNegative(value)
      if (n < 1000) return String(Math.round(n))
      var units = [[1e9, 'B'], [1e6, 'M'], [1e3, 'K']]
      for (var i = 0; i < units.length; i++) {
        if (n >= units[i][0]) {
          var text = (n / units[i][0]).toFixed(1)
          if (text.slice(-2) === '.0') text = text.slice(0, -2)
          return text + units[i][1]
        }
      }
      return String(Math.round(n))
    }
    function occupancyPercent(usedTokens, contextWindow) {
      if (!(contextWindow > 0) || !Number.isFinite(usedTokens) || usedTokens < 0) return null
      return Math.min(100, Math.max(0, usedTokens / contextWindow * 100))
    }
    function formatPercent(percent) {
      if (percent === null || percent === undefined || !Number.isFinite(percent)) return '—'
      var clamped = Math.min(100, Math.max(0, percent))
      if (clamped > 0 && clamped < 1) return '<1%'
      if (clamped < 10) {
        var text = clamped.toFixed(1)
        if (text.slice(-2) === '.0') text = text.slice(0, -2)
        return text + '%'
      }
      return Math.round(clamped) + '%'
    }
    function warningLevel(percent) {
      if (percent === null || percent === undefined || !Number.isFinite(percent)) return 'unknown'
      if (percent >= 95) return 'danger'
      if (percent >= 80) return 'warn'
      return 'normal'
    }

    // Auto-compact threshold estimate. compaction-basic defaults:
    // thresholdRatio 0.8, headroomTokens 65536, plus an output reserve
    // the client cannot see, so this is an upper-bound estimate and the
    // UI labels it as such.
    var AUTOCOMPACT_RATIO = 0.8
    var AUTOCOMPACT_HEADROOM = 65536
    function estimateAutoCompactThreshold(contextWindow) {
      if (!(contextWindow > 0)) return 0
      return Math.max(0, Math.floor(Math.min(
        contextWindow * AUTOCOMPACT_RATIO,
        contextWindow - AUTOCOMPACT_HEADROOM,
      )))
    }

    // Plugin warning limit for the Auto-compact card. rc.1 exposes no
    // API for a plugin to change compaction-basic's thresholdRatio
    // (immutable preset config, no settings namespace), so this is a
    // browser-local warning/reminder limit only; DSH still compacts on
    // its own threshold. 'dsh' follows the estimate above.
    var COMPACT_LIMIT_OPTIONS = ['dsh', 50, 60, 70, 80, 90]
    var COMPACT_LIMIT_STORAGE_KEY = 'dsh-theme-soft:compact-limit'
    function isCompactLimitChoice(value) {
      return COMPACT_LIMIT_OPTIONS.indexOf(value) !== -1
    }
    function loadCompactLimit() {
      try {
        if (typeof localStorage === 'undefined') return 'dsh'
        var saved = localStorage.getItem(COMPACT_LIMIT_STORAGE_KEY)
        if (saved === 'dsh') return 'dsh'
        var num = Number(saved)
        return isCompactLimitChoice(num) ? num : 'dsh'
      } catch (e) {
        return 'dsh'
      }
    }
    function saveCompactLimit(choice) {
      try {
        if (typeof localStorage !== 'undefined' && isCompactLimitChoice(choice)) {
          localStorage.setItem(COMPACT_LIMIT_STORAGE_KEY, String(choice))
        }
      } catch (e) {}
    }
    function computeCompactLimit(model, choice) {
      var picked = isCompactLimitChoice(choice) ? choice : 'dsh'
      if (!model || !model.known || !(model.contextWindow > 0)) {
        return { choice: picked, known: false, thresholdTokens: 0, remainingTokens: 0, overLimit: false, percentOfWindow: null }
      }
      var threshold = picked === 'dsh'
        ? model.thresholdTokens
        : Math.floor(model.contextWindow * picked / 100)
      return {
        choice: picked,
        known: true,
        thresholdTokens: threshold,
        remainingTokens: Math.max(0, threshold - model.usedTokens),
        overLimit: model.usedTokens >= threshold,
        percentOfWindow: Math.round(threshold / model.contextWindow * 100),
      }
    }

    /**
     * Context display model. The three breakdown groups are the token
     * meter's heuristic composition, scaled to the clamped used figure.
     * rc.1 cannot split MCP tools / skills / memory files out of the
     * tools/system groups, so they stay folded into their parent rows.
     */
    function computeContextModel(pressure, breakdown, usage) {
      var contextWindow = pressure ? finiteNonNegative(pressure.contextWindow) : 0
      var usedRaw = pressure
        ? (pressure.projectedTokens !== undefined && pressure.projectedTokens !== null
          ? pressure.projectedTokens
          : pressure.pressureTokens)
        : undefined
      var usedKnown = typeof usedRaw === 'number' && Number.isFinite(usedRaw) && usedRaw >= 0
      var known = usedKnown && contextWindow > 0
      var usedTokens = known ? Math.min(usedRaw, contextWindow) : 0
      var percent = known ? occupancyPercent(usedRaw, contextWindow) : null
      var threshold = known ? estimateAutoCompactThreshold(contextWindow) : 0
      var bufferTokens = known ? Math.max(0, contextWindow - Math.max(threshold, usedTokens)) : 0
      var freeUntilThreshold = known ? Math.max(0, threshold - usedTokens) : 0
      var freeTokens = known ? Math.max(0, contextWindow - usedTokens) : 0

      var rawParts = [
        { key: 'messages', label: t('context.part.messages'), raw: breakdown ? finiteNonNegative(breakdown.messageTokens) : 0 },
        { key: 'tools', label: t('context.part.tools'), raw: breakdown ? finiteNonNegative(breakdown.toolsTokens) : 0 },
        { key: 'system', label: t('context.part.system'), raw: breakdown ? finiteNonNegative(breakdown.systemTokens) : 0 },
      ]
      var rawSum = rawParts.reduce(function (sum, part) { return sum + part.raw }, 0)
      var hasBreakdown = rawSum > 0
      var parts = rawParts.map(function (part) {
        var tokens
        if (known && hasBreakdown) tokens = Math.round(part.raw / rawSum * usedTokens)
        else if (known) tokens = 0
        else tokens = Math.round(part.raw)
        return {
          key: part.key,
          label: part.label,
          tokens: tokens,
          percent: known ? occupancyPercent(tokens, contextWindow) : null,
        }
      })
      parts.push({
        key: 'free',
        label: t('context.part.free'),
        tokens: Math.round(freeUntilThreshold),
        percent: known ? occupancyPercent(freeUntilThreshold, contextWindow) : null,
      })
      parts.push({
        key: 'buffer',
        label: t('context.part.buffer'),
        tokens: Math.round(bufferTokens),
        percent: known ? occupancyPercent(bufferTokens, contextWindow) : null,
      })

      var session = null
      if (usage) {
        var inputTokens = finiteNonNegative(usage.uncachedInputTokens)
          + finiteNonNegative(usage.cacheReadTokens)
          + finiteNonNegative(usage.cacheWriteTokens)
        var outputTokens = finiteNonNegative(usage.outputTokens)
        if (inputTokens > 0 || outputTokens > 0) {
          session = {
            cacheHitPercent: inputTokens > 0
              ? finiteNonNegative(usage.cacheReadTokens) / inputTokens * 100
              : null,
            inputTokens: inputTokens,
            outputTokens: outputTokens,
          }
        }
      }

      return {
        known: known,
        percent: percent,
        percentText: formatPercent(percent),
        level: warningLevel(percent),
        usedTokens: Math.round(usedTokens),
        contextWindow: contextWindow,
        freeTokens: Math.round(freeTokens),
        thresholdTokens: threshold,
        remainingToThreshold: Math.round(freeUntilThreshold),
        overThreshold: known && usedTokens > threshold,
        parts: parts,
        hasBreakdown: hasBreakdown,
        session: session,
      }
    }

    // ----- MCP connection model (sanitized: no URLs, headers, env) -----
    var MCP_STATE_LABEL_KEYS = {
      connected: 'mcp.state.connected',
      connecting: 'mcp.state.connecting',
      reconnecting: 'mcp.state.reconnecting',
      'waiting-credentials': 'mcp.state.waitingCredentials',
      'waiting-authorization': 'mcp.state.waitingAuthorization',
      failed: 'mcp.state.failed',
      closed: 'mcp.state.closed',
      disabled: 'mcp.state.disabled',
    }
    function mcpStateLabel(state) {
      return t(MCP_STATE_LABEL_KEYS[state] || 'mcp.state.unknown')
    }
    function sanitizeMcpServers(list) {
      if (!Array.isArray(list)) return []
      return list.map(function (server) {
        var status = (server && server.status) || {}
        var state = typeof status.state === 'string' ? status.state : 'unknown'
        return {
          name: String((server && server.name) || 'MCP').slice(0, 80),
          configured: !!(server && server.configured),
          state: state,
          label: mcpStateLabel(state),
          labelKey: MCP_STATE_LABEL_KEYS[state] || 'mcp.state.unknown',
          toolCount: state === 'connected' && Number.isFinite(status.toolCount)
            ? Math.max(0, Math.round(status.toolCount))
            : null,
        }
      })
    }
    function mcpDotClass(state) {
      if (state === 'connected') return 'dts-dot-ok'
      if (state === 'connecting' || state === 'reconnecting') return 'dts-dot-warn'
      if (state === 'failed' || state === 'waiting-credentials' || state === 'waiting-authorization') return 'dts-dot-danger'
      return 'dts-dot-unknown'
    }

    // ----- Plugin model (sanitized: no source paths, URLs or secrets) -----
    var PLUGIN_BASE_BUNDLES = {
      '@deepseek-ai/dsh-base': true,
      '@deepseek-ai/dsh-web-app': true,
    }
    function localizedText(value) {
      if (typeof value === 'string') return value
      if (value && typeof value === 'object') {
        var primary = currentLanguageId.split('-')[0]
        return String(value[currentLanguageId] || value[primary] || value.en || value.vi || value.zh || '')
      }
      return ''
    }
    function cleanPluginText(value, limit) {
      var text = localizedText(value)
        .replace(/https?:\/\/[^\s)]+/gi, '')
        .replace(/\bBearer\s+[^\s,;]+/gi, 'Bearer …')
        .replace(/\b(token|api[_-]?key|secret|password)\s*[:=]\s*[^\s,;]+/gi, '$1=…')
        .split(/(?<=[.!?])\s+/)
        .filter(function (sentence) { return !/\b(cla[u]de|anthro[p]ic)\b/i.test(sentence) })
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
      return text.slice(0, limit || 180)
    }
    function prettyPluginName(name, meta) {
      var title = cleanPluginText(meta && meta.title, 80)
      if (title) return title
      var base = String(name || 'Plugin').split('/').pop().replace(/^dsh-/, '')
      return base.split('-').filter(Boolean).map(function (part) {
        return part.charAt(0).toUpperCase() + part.slice(1)
      }).join(' ') || 'Plugin'
    }
    function normalizePluginKey(value) {
      return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '')
    }
    function sanitizePlugins(bundles, pluginEntries, mcpNames) {
      if (!Array.isArray(bundles)) return []
      var entriesById = {}
      ;(Array.isArray(pluginEntries) ? pluginEntries : []).forEach(function (entry) {
        if (entry && entry.entryId) entriesById[String(entry.entryId)] = entry
      })
      var mcpKeys = {}
      ;(Array.isArray(mcpNames) ? mcpNames : []).forEach(function (name) {
        mcpKeys[normalizePluginKey(name)] = true
      })
      var seen = {}
      var result = []
      bundles.forEach(function (bundle) {
        if (!bundle || typeof bundle.name !== 'string') return
        if (PLUGIN_BASE_BUNDLES[bundle.name]) return
        // Only profile-installed plugins: shipped base/optional bundles
        // that the profile merely enables stay out of this compact list.
        if (!bundle.installed) return
        if (bundle.official && !bundle.enabled) return
        if (seen[bundle.name]) return
        seen[bundle.name] = true
        var rows = Array.isArray(bundle.rows) ? bundle.rows : []
        var phases = rows.map(function (row) {
          var entry = row && row.entryId ? entriesById[String(row.entryId)] : null
          return entry ? entry.fiberPhase : null
        })
        var state = 'unknown'
        if (bundle.error) state = 'failed'
        else if (!bundle.enabled) state = 'disabled'
        else if (phases.indexOf('active') !== -1) state = 'active'
        else if (phases.indexOf('failed') !== -1) state = 'failed'
        else if (phases.indexOf('loading') !== -1 || phases.indexOf('pending') !== -1) state = 'loading'
        else if (phases.indexOf('unloading') !== -1) state = 'unloading'
        else if (bundle.installed) state = 'installed'
        var labelKey = 'plugin.state.' + state
        var label = t(labelKey)
        var displayName = prettyPluginName(bundle.name, bundle.meta)
        var alsoMcp = !!(mcpKeys[normalizePluginKey(bundle.name)]
          || mcpKeys[normalizePluginKey(displayName)])
        result.push({
          name: bundle.name,
          displayName: displayName,
          version: typeof bundle.version === 'string' ? bundle.version.slice(0, 40) : '',
          official: !!bundle.official,
          kind: t(bundle.official ? 'plugin.kind.official' : 'plugin.kind.outside'),
          kindKey: bundle.official ? 'plugin.kind.official' : 'plugin.kind.outside',
          alsoMcp: alsoMcp,
          state: state,
          label: label,
          labelKey: labelKey,
          description: cleanPluginText(
            (bundle.meta && bundle.meta.description) || bundle.description || '', 220),
          rows: rows.map(function (row) {
            return String((row && (row.moduleName || row.rowId)) || '').slice(0, 100)
          }).filter(Boolean).slice(0, 12),
        })
      })
      var stateRank = { active: 0, loading: 1, failed: 2, installed: 3, unknown: 4, unloading: 5, disabled: 6 }
      result.sort(function (a, b) {
        if (a.official !== b.official) return a.official ? 1 : -1
        var rank = (stateRank[a.state] || 9) - (stateRank[b.state] || 9)
        return rank || a.displayName.localeCompare(b.displayName)
      })
      return result
    }
    function pluginDotClass(state) {
      if (state === 'active') return 'dts-dot-ok'
      if (state === 'loading' || state === 'unloading') return 'dts-dot-warn'
      if (state === 'failed') return 'dts-dot-danger'
      return 'dts-dot-unknown'
    }

    var ENV_CSS = [
      // Hide the stock session-panel list toggle in the session header:
      // the Environment column replaces that panel, so its toggle next to
      // the Environment pill is a duplicate. Scoped to the stock button's
      // own data attribute; removing this plugin restores it.
      'button[data-session-panel-toggle]{display:none!important}',
      '.dts-env-button{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border:0;border-radius:999px;cursor:pointer;font:inherit;font-size:12.5px;font-weight:550;line-height:1;color:var(--dsw-alias-label-primary);background:transparent;white-space:nowrap}',
      '.dts-env-button:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}',
      '.dts-env-button-active{background:var(--dsw-alias-appearance-selected-fill)}',
      '.dts-env-button-percent{color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}',
      '@media (max-width:720px){.dts-env-button{padding:0 8px}.dts-env-button-label{display:none}}',
            '.dts-env-button:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}',
      '.dts-dot{width:8px;height:8px;border-radius:999px;flex:none;background:var(--dsw-alias-label-caption)}',
      '.dts-dot-ok{background:var(--dsw-alias-state-success-primary,#1a7f37)}',
      '.dts-dot-warn{background:var(--dsw-alias-state-warn-primary,#f59e0b)}',
      '.dts-dot-danger{background:var(--dsw-alias-state-error-primary,#d93025)}',
      '.dts-dot-unknown{background:var(--dsw-alias-label-caption)}',
      '.dts-env{height:100%;box-sizing:border-box;overflow-y:auto;padding:12px 12px 24px;display:flex;flex-direction:column;gap:12px;color:var(--dsw-alias-label-primary);font-size:13.5px;line-height:1.45;background:radial-gradient(90% 28% at 100% 0%,var(--dsw-alias-appearance-selected-fill),transparent 62%),linear-gradient(180deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-base))}',
      '.dts-env *{box-sizing:border-box}',
      '.dts-env-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:2px 4px 0}',
      '.dts-env-title{font-size:15px;font-weight:650}',
      '.dts-refresh{border:0;border-radius:999px;cursor:pointer;font:inherit;font-size:12px;padding:5px 10px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-button-primary-dimmed)}',
      '.dts-refresh:hover{background:var(--dsw-alias-interactive-bg-hover-solid);color:var(--dsw-alias-label-primary)}',
      '.dts-section{margin:0}',
      '.dts-card-head{display:flex;align-items:center;gap:9px;margin:0}'
      ,'.dts-card-toggle{width:100%;display:flex;align-items:center;gap:9px;border:0;background:transparent;cursor:pointer;font:inherit;text-align:left;color:inherit;padding:2px;margin:-2px;border-radius:12px}'
      ,'.dts-card-toggle:hover{background:var(--dsw-alias-interactive-bg-hover-accent)}'
      ,'.dts-card-toggle:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}'
      ,'.dts-card-body{margin-top:12px}'
      ,'.dts-card-summary{margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:58%}'
      ,'.dts-card-chev{flex:none;color:var(--dsw-alias-label-secondary);font-size:12px}'
      ,'.dts-card-mark{width:4px;height:18px;border-radius:999px;background:var(--dsw-focus-ring-color);box-shadow:0 0 0 3px var(--dsw-alias-appearance-selected-fill);flex:none}'
      ,'.dts-section-title{font-size:14.5px;font-weight:700;letter-spacing:-.01em;color:var(--dsw-alias-label-primary);margin:0}'
      ,'.dts-card-subtitle{margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.dts-card{position:relative;border:1px solid var(--dsw-alias-border-l1);border-radius:18px;padding:16px;background:radial-gradient(75% 70% at 0% -18%,var(--dsw-alias-appearance-selected-fill),transparent 58%),linear-gradient(180deg,var(--dsw-alias-bg-layer-1),var(--dsw-alias-bg-layer-1));box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 1px 2px rgba(15,23,42,.05),0 14px 30px rgba(15,23,42,.08);transition:transform .18s ease,box-shadow .18s ease}'
      ,'.dts-card:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 2px 4px rgba(15,23,42,.06),0 18px 36px rgba(15,23,42,.11)}'
      ,'body[data-ds-dark-theme] .dts-card{background:radial-gradient(75% 70% at 0% -18%,var(--dsw-alias-appearance-selected-fill),transparent 58%),linear-gradient(180deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 1px 2px rgba(0,0,0,.35),0 16px 34px rgba(0,0,0,.34)}'
      ,'.dts-workspace{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:12px 13px;margin-bottom:4px;background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 1px 0 rgba(255,255,255,.5)}'
      ,'.dts-badge{display:inline-flex;align-items:center;flex:none;border-radius:999px;padding:3px 8px;font-size:11px;font-weight:650;line-height:1.25;white-space:nowrap;background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-secondary)}'
      ,'.dts-badge-ok{background:rgba(26,127,55,.12);color:var(--dsw-alias-state-success-primary,#1a7f37)}'
      ,'.dts-badge-warn{background:rgba(245,158,11,.16);color:#b45309}'
      ,'.dts-badge-danger{background:rgba(217,48,37,.12);color:var(--dsw-alias-state-error-primary,#d93025)}'
      ,'.dts-badge-accent{background:var(--dsw-alias-appearance-selected-fill);color:var(--dsw-alias-label-primary)}',
      '.dts-ws-name{font-weight:650;font-size:14px;word-break:break-word}',
      '.dts-path{margin-top:3px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;color:var(--dsw-alias-label-secondary);word-break:break-all}',
      '.dts-meta{margin-top:8px;display:flex;flex-wrap:wrap;gap:6px}',
      '.dts-chip{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:3px 9px;font-size:12px;background:var(--dsw-alias-button-primary-dimmed);color:var(--dsw-alias-label-primary)}',
      '.dts-row{display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--dsw-alias-border-l1)}',
      '.dts-row:last-child{border-bottom:0}',
      '.dts-row-main{flex:1;min-width:0}',
      '.dts-row-name{font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.dts-row-sub{font-size:12px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.dts-row-value{color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap;font-size:12.5px}',
      '.dts-expand{width:100%;display:flex;align-items:center;gap:8px;padding:10px 2px;border:0;border-bottom:1px solid var(--dsw-alias-border-l1);background:transparent;cursor:pointer;font:inherit;text-align:left;color:inherit}',
      '.dts-expand:hover{background:var(--dsw-alias-interactive-bg-hover-accent)}',
      '.dts-expand:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:1px}',
      '.dts-chev{flex:none;color:var(--dsw-alias-label-secondary);font-size:11px}',
      '.dts-detail{margin:2px 0 10px;padding:10px 12px;border-radius:12px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:12.5px}',
      '.dts-detail ul{margin:4px 0;padding-left:16px}',
      '.dts-detail li{margin:2px 0;word-break:break-word}',
      '.dts-empty{color:var(--dsw-alias-label-secondary);font-size:12.5px;padding:4px 0}',
      '.dts-big{display:flex;align-items:baseline;justify-content:space-between;gap:12px}',
      '.dts-percent{font-size:32px;font-weight:700;letter-spacing:-.02em}',
      '.dts-percent-warn{color:var(--dsw-alias-state-warn-label,#b45309)}',
      '.dts-percent-danger{color:var(--dsw-alias-state-error-primary,#d93025)}',
      '.dts-used{color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.dts-bar{display:flex;height:10px;margin-top:12px;box-shadow:inset 0 1px 2px rgba(15,23,42,.12);border-radius:999px;overflow:hidden;background:var(--dsw-alias-bg-layer-3)}',
      '.dts-seg{height:100%;flex:none}',
      '.dts-seg-messages{background:#2563eb}',
      '.dts-seg-tools{background:#f59e0b}',
      '.dts-seg-system{background:#14b8a6}',
      '.dts-seg-used{background:#909090}',
      '.dts-seg-buffer{background:repeating-linear-gradient(45deg,rgba(127,127,127,.45) 0 4px,rgba(127,127,127,.15) 4px 8px)}',
      '.dts-seg-free{background:transparent}',
      '.dts-swatch{width:9px;height:9px;border-radius:3px;flex:none}',
      '.dts-swatch-messages{background:#2563eb}',
      '.dts-swatch-tools{background:#f59e0b}',
      '.dts-swatch-system{background:#14b8a6}',
      '.dts-swatch-buffer{background:repeating-linear-gradient(45deg,rgba(127,127,127,.45) 0 3px,rgba(127,127,127,.15) 3px 6px)}',
      '.dts-swatch-free{background:var(--dsw-alias-bg-layer-3);box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l2)}',
      '.dts-note{margin-top:10px;color:var(--dsw-alias-label-secondary);font-size:12px}',
      '.dts-session{margin-top:10px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:12.5px;font-variant-numeric:tabular-nums}',
      '.dts-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}',
      '.dts-btn{border:0;border-radius:999px;cursor:pointer;font:inherit;font-size:13px;font-weight:600;padding:8px 14px;color:var(--dsw-alias-bg-base,#fff);background:var(--dsw-alias-button-primary-fill,#0f0f0f);text-decoration:none;display:inline-flex;align-items:center}',
      '.dts-btn-ghost{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-button-primary-dimmed);font-weight:550}',
      '.dts-btn:hover{opacity:.88}',
      '.dts-btn:disabled{opacity:.45;cursor:not-allowed}',
      '.dts-btn:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}',
      '.dts-btn-alert{background:var(--dsw-alias-state-error-primary,#d93025);color:#fff;box-shadow:0 6px 18px rgba(217,48,37,.35)}',
      '.dts-limit-label{font-size:12.5px;font-weight:650;margin-top:2px}',
      '.dts-limit-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
      '.dts-limit-pill{border:0;border-radius:999px;cursor:pointer;font:inherit;font-size:12.5px;font-weight:550;padding:6px 12px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-button-primary-dimmed)}',
      '.dts-limit-pill:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}',
      '.dts-limit-pill[aria-pressed="true"]{background:var(--dsw-alias-button-primary-fill,#0f0f0f);color:var(--dsw-alias-bg-base,#fff);font-weight:650}',
      '.dts-limit-pill:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}',
      '.dts-limit-over{color:var(--dsw-alias-state-error-primary,#d93025);font-weight:600}',
      '.dts-changes{font-variant-numeric:tabular-nums}',
      '.dts-add{color:var(--dsw-alias-state-success-primary,#1a7f37);font-weight:650}',
      '.dts-del{color:var(--dsw-alias-state-error-primary,#d93025);font-weight:650}',
    ].join('\n')

    function installEnvCss() {
      if (typeof document === 'undefined' || !document.head) return function () {}
      var existing = document.getElementById('dsh-theme-soft-environment-css')
      if (existing) existing.remove()
      var style = document.createElement('style')
      style.id = 'dsh-theme-soft-environment-css'
      style.textContent = ENV_CSS
      document.head.appendChild(style)
      return function () { style.remove() }
    }

    function EnvironmentGuideIcon(props) {
      var size = (props && props.size) || 16
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
        'aria-hidden': 'true', className: props && props.className,
      }, [
        h('rect', { key: 'r', x: 1.5, y: 2.5, width: 13, height: 11, rx: 2, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('path', { key: 'p', d: 'M10 2.5v11', stroke: 'currentColor', strokeWidth: 1.4 }),
      ])
    }

    function toggleEnvironmentColumn() {
      var sidebarRight = envRuntime.sidebarRight
      if (!sidebarRight) return false
      try {
        var active = typeof sidebarRight.active === 'function' ? sidebarRight.active() : null
        if (sidebarRight.isExpanded() && active && active.kind === ENV_KIND) {
          sidebarRight.toggleExpanded()
        } else {
          sidebarRight.openTab(ENV_KIND)
        }
        return true
      } catch (e) {
        return false
      }
    }

    function isEnvironmentColumnOpen() {
      var sidebarRight = envRuntime.sidebarRight
      if (!sidebarRight) return false
      try {
        var active = typeof sidebarRight.active === 'function' ? sidebarRight.active() : null
        return !!(sidebarRight.isExpanded() && active && active.kind === ENV_KIND)
      } catch (e) {
        return false
      }
    }

    function EnvironmentHeaderButton(props) {
      useLanguageTick()
      var useProjection = props && props.useProjection
      var pressure = useProjection ? useProjection('contextPressure') : undefined
      var model = computeContextModel(pressure, undefined, undefined)
      var activeState = React.useState(function () { return isEnvironmentColumnOpen() })
      var active = activeState[0]
      var setActive = activeState[1]
      React.useEffect(function () {
        function sync() { setActive(isEnvironmentColumnOpen()) }
        sync()
        var unsubscribes = [subscribeEnvRuntime(sync)]
        var sidebarRight = envRuntime.sidebarRight
        if (sidebarRight && sidebarRight.openTabs && sidebarRight.openTabs.subscribe) {
          unsubscribes.push(sidebarRight.openTabs.subscribe(sync))
        }
        if (sidebarRight && sidebarRight.mounted && sidebarRight.mounted.subscribe) {
          unsubscribes.push(sidebarRight.mounted.subscribe(sync))
        }
        return function () {
          unsubscribes.forEach(function (unsubscribe) {
            if (typeof unsubscribe === 'function') unsubscribe()
          })
        }
      }, [])
      var percent = model.known ? model.percentText : '—'
      var ariaLabel = model.known
        ? t('header.ariaKnown', { percent: model.percentText })
        : t('header.ariaUnknown')
      var dotClass = model.level === 'warn' ? 'dts-dot-warn'
        : model.level === 'danger' ? 'dts-dot-danger'
          : model.level === 'normal' ? 'dts-dot-ok' : 'dts-dot-unknown'
      return h('button', {
        type: 'button',
        className: 'dts-env-button' + (active ? ' dts-env-button-active' : ''),
        'aria-label': ariaLabel,
        'aria-pressed': !!active,
        title: ariaLabel,
        onClick: function () {
          toggleEnvironmentColumn()
          setActive(isEnvironmentColumnOpen())
        },
      }, [
        h(EnvironmentGuideIcon, { key: 'icon', size: 16 }),
        h('span', { key: 'label', className: 'dts-env-button-label' }, t('column.title')),
        h('span', { key: 'dot', className: 'dts-dot ' + dotClass, 'aria-hidden': 'true' }),
        h('span', { key: 'percent', className: 'dts-env-button-percent' }, percent),
      ])
    }

    function badgeToneFromDot(dotClass) {
      if (dotClass === 'dts-dot-ok') return 'ok'
      if (dotClass === 'dts-dot-warn') return 'warn'
      if (dotClass === 'dts-dot-danger') return 'danger'
      return 'unknown'
    }

    var CARD_STORAGE_KEY = 'dsh-theme-soft:environment-cards:v1'
    function defaultCardState() {
      return {
        environment: true, connections: true, plugins: false,
        context: true, autocompact: true, changes: true,
      }
    }
    function parseCardState(raw) {
      var state = defaultCardState()
      try {
        var saved = typeof raw === 'string' ? JSON.parse(raw) : raw
        if (saved && typeof saved === 'object') {
          Object.keys(state).forEach(function (key) {
            if (typeof saved[key] === 'boolean') state[key] = saved[key]
          })
        }
      } catch (e) {}
      return state
    }
    function toggleCardState(prev, key) {
      var next = {}
      Object.keys(prev).forEach(function (k) { next[k] = prev[k] })
      next[key] = !prev[key]
      return next
    }

    function expandableRow(options) {
      var children = [
        h('span', { key: 'chev', className: 'dts-chev', 'aria-hidden': 'true' }, options.expanded ? '▾' : '▸'),
      ]
      if (options.dotClass) {
        children.push(h('span', { key: 'dot', className: 'dts-dot ' + options.dotClass, 'aria-hidden': 'true' }))
      }
      children.push(h('span', { key: 'main', className: 'dts-row-main' }, [
        h('div', { key: 'name', className: 'dts-row-name' }, options.name),
        options.sub ? h('div', { key: 'sub', className: 'dts-row-sub' }, options.sub) : null,
      ]))
      if (options.badge) {
        children.push(h('span', {
          key: 'badge',
          className: 'dts-badge dts-badge-' + (options.badgeTone || 'unknown'),
        }, options.badge))
      }
      if (options.value) {
        children.push(h('span', { key: 'value', className: 'dts-row-value' }, options.value))
      }
      var rows = [h('button', {
        key: 'head',
        type: 'button',
        className: 'dts-expand',
        'aria-expanded': !!options.expanded,
        onClick: options.onToggle,
      }, children)]
      if (options.expanded && options.detail) {
        rows.push(h('div', { key: 'detail', className: 'dts-detail' }, options.detail))
      }
      return h('div', { key: options.key }, rows)
    }

    function EnvironmentBody(props) {
      useLanguageTick()
      var sessionId = props && props.sessionId
      var useProjection = props && props.useProjection
      var pressure = useProjection ? useProjection('contextPressure') : undefined
      var breakdown = useProjection ? useProjection('contextBreakdown') : undefined
      var usage = useProjection ? useProjection('tokenUsage') : undefined
      var running = false
      if (props && props.useSession) {
        try { running = !!props.useSession(function (s) { return s && s.running }) } catch (e) { running = false }
      }
      var workspace = null
      if (props && props.useWorkspaces) {
        try {
          var snapshot = props.useWorkspaces(function (s) { return s })
          var items = (snapshot && snapshot.items) || []
          for (var i = 0; i < items.length; i++) {
            if ((items[i].sessionIds || []).indexOf(sessionId) !== -1) { workspace = items[i]; break }
          }
        } catch (e) { workspace = null }
      }

      var tickState = React.useState(0)
      var refreshTick = tickState[0]
      var setRefreshTick = tickState[1]
      var runtimeTickState = React.useState(0)
      var setRuntimeTick = runtimeTickState[1]
      React.useEffect(function () {
        return subscribeEnvRuntime(function () { setRuntimeTick(function (n) { return n + 1 }) })
      }, [])

      var hostState = React.useState({ status: 'loading', data: null })
      var host = hostState[0]
      var setHost = hostState[1]
      React.useEffect(function () {
        if (typeof fetch === 'undefined') {
          setHost({ status: 'unavailable', data: null })
          return undefined
        }
        var cancelled = false
        setHost(function (prev) { return { status: prev.data ? 'ready' : 'loading', data: prev.data } })
        fetch('/theme-soft/api/bootstrap', { credentials: 'same-origin' })
          .then(function (res) { return res.json() })
          .then(function (boot) {
            return fetch('/theme-soft/api/environment', {
              method: 'POST',
              credentials: 'same-origin',
              headers: {
                'content-type': 'application/json',
                'x-theme-soft-csrf': boot.csrf || '',
              },
              body: JSON.stringify({
                sessionId: sessionId || '',
                workspaceId: workspace ? workspace.workspaceId : '',
              }),
            })
          })
          .then(function (res) { return res.json() })
          .then(function (answer) {
            if (cancelled) return
            if (answer && answer.ok) setHost({ status: 'ready', data: answer.environment })
            else setHost({ status: 'error', data: null })
          })
          .catch(function () { if (!cancelled) setHost({ status: 'error', data: null }) })
        return function () { cancelled = true }
      }, [sessionId, workspace && workspace.workspaceId, refreshTick])

      var mcpState = React.useState({ status: 'loading', servers: [] })
      var mcp = mcpState[0]
      var setMcp = mcpState[1]
      React.useEffect(function () {
        var remote = envRuntime.remote
        var manager = envRuntime.mcpManager
        if (!remote || !manager || typeof remote.$stream !== 'function') {
          setMcp({ status: 'unavailable', servers: [] })
          return undefined
        }
        var controller = typeof AbortController !== 'undefined' ? new AbortController() : null
        var stream = remote.$stream({
          name: 'Environment MCP servers',
          open: function (signal) { return manager.watch(signal) },
          ended: function () { return new Error('MCP watch stream ended') },
        })
        var stopped = false
        ;(async function () {
          try {
            for await (var item of stream) {
              if (stopped) break
              setMcp({ status: 'ready', servers: sanitizeMcpServers(item.value) })
              item.accept()
            }
          } catch (e) {
            if (!stopped) setMcp(function (prev) {
              return prev.status === 'ready' ? prev : { status: 'error', servers: [] }
            })
          }
        })()
        return function () {
          stopped = true
          if (controller) controller.abort()
          if (stream && typeof stream.dispose === 'function') stream.dispose()
        }
      }, [envRuntime.mcpManager, refreshTick])

      var skillsState = React.useState({ status: 'loading', names: [] })
      var skills = skillsState[0]
      var setSkills = skillsState[1]
      React.useEffect(function () {
        var api = envRuntime.skills
        if (!api || typeof api.list !== 'function' || !sessionId) {
          setSkills({ status: 'unavailable', names: [] })
          return undefined
        }
        var controller = typeof AbortController !== 'undefined' ? new AbortController() : null
        var cancelled = false
        api.list({ sessionId: sessionId }, controller ? controller.signal : undefined)
          .then(function (result) {
            if (cancelled) return
            if (result && result.ok && result.value && Array.isArray(result.value.skills)) {
              setSkills({
                status: 'ready',
                names: result.value.skills.map(function (skill) {
                  return String((skill && (skill.name || skill.id)) || '').slice(0, 80)
                }).filter(Boolean),
              })
            } else {
              setSkills({ status: 'error', names: [] })
            }
          })
          .catch(function () { if (!cancelled) setSkills({ status: 'error', names: [] }) })
        return function () {
          cancelled = true
          if (controller) controller.abort()
        }
      }, [sessionId, envRuntime.skills, refreshTick])

      var pluginsState = React.useState({ status: 'loading', items: [] })
      var plugins = pluginsState[0]
      var setPlugins = pluginsState[1]
      React.useEffect(function () {
        var manager = envRuntime.pluginManager
        if (!manager || typeof manager.listBundles !== 'function'
          || typeof manager.listPlugins !== 'function') {
          setPlugins({ status: 'unavailable', items: [] })
          return undefined
        }
        var cancelled = false
        Promise.all([manager.listBundles({}), manager.listPlugins()])
          .then(function (answers) {
            if (cancelled) return
            var bundles = answers[0]
            var entries = answers[1]
            if (bundles && bundles.ok && entries && entries.ok) {
              setPlugins({
                status: 'ready',
                items: sanitizePlugins(
                  bundles.value,
                  entries.value,
                  mcp.servers.map(function (server) { return server.name }),
                ),
              })
            } else {
              setPlugins({ status: 'error', items: [] })
            }
          })
          .catch(function () {
            if (!cancelled) setPlugins({ status: 'error', items: [] })
          })
        return function () { cancelled = true }
      }, [envRuntime.pluginManager, mcp.servers, refreshTick])

      var expandedState = React.useState({})
      var expanded = expandedState[0]
      var setExpanded = expandedState[1]
      function toggleExpanded(key) {
        setExpanded(function (prev) {
          var next = {}
          Object.keys(prev).forEach(function (k) { next[k] = prev[k] })
          next[key] = !prev[key]
          return next
        })
      }

      var cardState = React.useState(function () {
        try {
          return parseCardState(
            typeof localStorage !== 'undefined' ? localStorage.getItem(CARD_STORAGE_KEY) : null)
        } catch (e) {
          return defaultCardState()
        }
      })
      var cardExpanded = cardState[0]
      var setCardExpanded = cardState[1]
      function toggleCard(key) {
        setCardExpanded(function (prev) {
          var next = toggleCardState(prev, key)
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem(CARD_STORAGE_KEY, JSON.stringify(next))
            }
          } catch (e) {}
          return next
        })
      }
      function sectionCard(key, title, summary, bodyChildren) {
        var open = !!cardExpanded[key]
        return h('section', {
          key: key,
          className: 'dts-card dts-card-' + key,
          'aria-label': title,
        }, [
          h('button', {
            key: 'head', type: 'button', className: 'dts-card-toggle',
            'aria-expanded': open,
            'aria-label': t(open ? 'card.collapse' : 'card.expand', { title: title }),
            onClick: function () { toggleCard(key) },
          }, [
            h('span', { key: 'mark', className: 'dts-card-mark', 'aria-hidden': 'true' }),
            h('h3', { key: 'title', className: 'dts-section-title' }, title),
            summary ? h('span', { key: 'summary', className: 'dts-card-summary' }, summary) : null,
            h('span', { key: 'chev', className: 'dts-card-chev', 'aria-hidden': 'true' }, open ? '▾' : '▸'),
          ]),
          open ? h('div', { key: 'body', className: 'dts-card-body' }, bodyChildren) : null,
        ])
      }

      var compactState = React.useState({ phase: 'idle', text: '' })
      var compact = compactState[0]
      var setCompact = compactState[1]
      var compactLimitState = React.useState(loadCompactLimit)
      var compactLimitChoice = compactLimitState[0]
      var setCompactLimitChoice = compactLimitState[1]
      function pickCompactLimit(choice) {
        if (!isCompactLimitChoice(choice)) return
        saveCompactLimit(choice)
        setCompactLimitChoice(choice)
      }
      function runCompact() {
        var commands = envRuntime.commands
        if (!commands || typeof commands.execute !== 'function' || !sessionId) return
        setCompact({ phase: 'running', text: '' })
        commands.execute(sessionId, '/compact', [])
          .then(function (result) {
            if (result && result.ok && result.value) {
              var outcome = result.value.result || result.value
              setCompact({
                phase: outcome.kind === 'error' ? 'error' : 'done',
                text: String(outcome.text || ''),
                code: outcome.text ? '' : 'compact.done',
              })
            } else if (result && result.ok) {
              setCompact({ phase: 'error', text: '', code: 'compact.unavailable' })
            } else {
              setCompact({
                phase: 'error', text: '', code: 'compact.failed',
                detail: String((result && result.error && result.error.message) || t('compact.unknownError')),
              })
            }
          })
          .catch(function (error) {
            setCompact({ phase: 'error', text: '', code: 'compact.failed', detail: String((error && error.message) || error) })
          })
      }

      var model = computeContextModel(pressure, breakdown, usage)
      var env = host.data
      var hostWorkspace = env && env.workspace
      var git = (env && env.git) || { isRepo: false }
      var instructions = (env && env.instructions) || []
      var memoryFiles = (env && env.memory) || []

      var children = []
      children.push(h('div', { key: 'head', className: 'dts-env-head' }, [
        h('span', { key: 'title', className: 'dts-env-title' }, t('column.title')),
        h('button', {
          key: 'refresh', type: 'button', className: 'dts-refresh',
          onClick: function () { setRefreshTick(function (n) { return n + 1 }) },
        }, t('column.refresh')),
      ]))

      // ----- Environment -----
      var envChildren = []
      if (host.status === 'loading' && !env) {
        envChildren.push(h('div', { key: 'loading', className: 'dts-empty' }, t('env.loadingWorkspace')))
      } else if (hostWorkspace || workspace) {
        var wsTitle = (hostWorkspace && hostWorkspace.title) || (workspace && workspace.title) || t('env.workspaceFallback')
        var wsPath = (hostWorkspace && hostWorkspace.path) || (workspace && workspace.path) || ''
        var chips = []
        if (git.isRepo && git.branch) chips.push(h('span', { key: 'branch', className: 'dts-chip' }, '⎇ ' + git.branch))
        if (git.isRepo && git.github) {
          chips.push(h('span', { key: 'gh', className: 'dts-chip' }, git.github.owner + '/' + git.github.repo))
        }
        if (hostWorkspace && hostWorkspace.missing) {
          chips.push(h('span', { key: 'missing', className: 'dts-chip' }, t('env.folderMissing')))
        }
        envChildren.push(h('div', { key: 'card', className: 'dts-workspace' }, [
          h('div', { key: 'name', className: 'dts-ws-name' }, wsTitle),
          wsPath ? h('div', { key: 'path', className: 'dts-path' }, wsPath) : null,
          chips.length ? h('div', { key: 'chips', className: 'dts-meta' }, chips) : null,
        ]))
      } else {
        envChildren.push(h('div', { key: 'none', className: 'dts-empty' },
          t('env.noWorkspace')))
      }
      envChildren.push(expandableRow({
        key: 'instructions',
        name: t('instructions.title'),
        sub: instructions.length ? instructions.join(' · ') : t('instructions.none'),
        value: instructions.length ? countText('count.file', instructions.length) : '—',
        expanded: !!expanded.instructions,
        onToggle: function () { toggleExpanded('instructions') },
        detail: instructions.length
          ? h('ul', null, instructions.map(function (name) { return h('li', { key: name }, name) }))
          : t('instructions.detailEmpty'),
      }))
      envChildren.push(expandableRow({
        key: 'memory',
        name: t('memory.title'),
        sub: memoryFiles.length ? memoryFiles.join(' · ') : t('memory.none'),
        value: memoryFiles.length ? countText('count.file', memoryFiles.length) : '—',
        expanded: !!expanded.memory,
        onToggle: function () { toggleExpanded('memory') },
        detail: memoryFiles.length
          ? h('ul', null, memoryFiles.map(function (name) { return h('li', { key: name }, name) }))
          : t('memory.detailEmpty'),
      }))
      children.push(sectionCard('environment', t('card.environment'), (hostWorkspace && hostWorkspace.title) || (workspace && workspace.title) || '', envChildren))

      // ----- Connections / MCP -----
      var connChildren = []
      if (mcp.status === 'loading') {
        connChildren.push(h('div', { key: 'mcp-loading', className: 'dts-empty' }, t('mcp.loading')))
      } else if (mcp.status === 'unavailable') {
        connChildren.push(h('div', { key: 'mcp-unavailable', className: 'dts-empty' },
          t('mcp.unavailable')))
      } else if (mcp.status === 'error') {
        connChildren.push(h('div', { key: 'mcp-error', className: 'dts-empty' },
          t('mcp.error')))
      } else if (!mcp.servers.length) {
        connChildren.push(h('div', { key: 'mcp-none', className: 'dts-empty' },
          t('mcp.none')))
      } else {
        mcp.servers.forEach(function (server) {
          var rowKey = 'mcp:' + server.name
          var sub = (server.toolCount !== null ? countText('count.tool', server.toolCount) : t('mcp.noToolCount'))
            + (server.configured ? '' : ' · ' + t('mcp.notConfigured'))
          connChildren.push(expandableRow({
            key: rowKey,
            name: server.name,
            sub: sub,
            badge: t(server.labelKey),
            badgeTone: badgeToneFromDot(mcpDotClass(server.state)),
            dotClass: mcpDotClass(server.state),
            expanded: !!expanded[rowKey],
            onToggle: function () { toggleExpanded(rowKey) },
            detail: server.state === 'connected'
              ? t('mcp.detailConnected', { tools: countText('count.tool', server.toolCount) })
              : t('mcp.detailState', { state: t(server.labelKey) }),
          }))
        })
      }
      connChildren.push(expandableRow({
        key: 'skills',
        name: t('skills.title'),
        sub: skills.status === 'ready'
          ? (skills.names.length ? skills.names.slice(0, 4).join(' · ') + (skills.names.length > 4 ? ' …' : '') : t('skills.none'))
          : skills.status === 'loading' ? t('skills.loading') : t('skills.error'),
        badge: t('skills.badge'),
        badgeTone: 'accent',
        value: skills.status === 'ready' ? String(skills.names.length) : '—',
        expanded: !!expanded.skills,
        onToggle: function () { toggleExpanded('skills') },
        detail: skills.names.length
          ? h('ul', null, skills.names.map(function (name) { return h('li', { key: name }, name) }))
          : t('skills.detailEmpty'),
      }))
      var mcpConnected = mcp.servers.filter(function (server) { return server.state === 'connected' }).length
      var mcpWaiting = mcp.servers.filter(function (server) {
        return server.state === 'waiting-authorization' || server.state === 'waiting-credentials'
      }).length
      var mcpSummary = mcp.status === 'ready'
        ? countText('count.server', mcp.servers.length)
          + ' · ' + t('mcp.summaryConnected', { count: mcpConnected })
          + (mcpWaiting ? ' · ' + t('mcp.summaryWaiting', { count: mcpWaiting }) : '')
        : ''
      children.push(sectionCard('connections', t('card.connections'), mcpSummary, connChildren))

      // ----- Plugins (separate from MCP servers) -----
      var pluginChildren = []
      if (plugins.status === 'loading') {
        pluginChildren.push(h('div', { key: 'plugins-loading', className: 'dts-empty' },
          t('plugins.loading')))
      } else if (plugins.status === 'unavailable') {
        pluginChildren.push(h('div', { key: 'plugins-unavailable', className: 'dts-empty' },
          t('plugins.unavailable')))
      } else if (plugins.status === 'error') {
        pluginChildren.push(h('div', { key: 'plugins-error', className: 'dts-empty' },
          t('plugins.error')))
      } else if (!plugins.items.length) {
        pluginChildren.push(h('div', { key: 'plugins-none', className: 'dts-empty' },
          t('plugins.none')))
      } else {
        var runningPlugins = plugins.items.filter(function (plugin) {
          return plugin.state === 'active'
        }).length
        var pluginRows = plugins.items.map(function (plugin) {
          var rowKey = 'plugin:' + plugin.name
          var sub = (plugin.version ? 'v' + plugin.version + ' · ' : '')
            + t(plugin.kindKey)
            + (plugin.alsoMcp ? ' · ' + t('plugins.alsoMcp') : '')
          var detail = []
          if (plugin.description) detail.push(h('p', { key: 'desc' }, plugin.description))
          detail.push(h('p', { key: 'package' }, t('plugins.package', { name: plugin.name })))
          detail.push(h('p', { key: 'kind' }, t('plugins.kindLine', {
            kind: t(plugin.kindKey),
            mcp: t(plugin.alsoMcp ? 'plugins.kindMcp' : 'plugins.kindNotMcp'),
          })))
          if (plugin.rows.length) {
            detail.push(h('p', { key: 'rows-title' }, t('plugins.components')))
            detail.push(h('ul', { key: 'rows' }, plugin.rows.map(function (row) {
              return h('li', { key: row }, row)
            })))
          }
          return expandableRow({
            key: rowKey,
            name: plugin.displayName,
            sub: sub,
            badge: t(plugin.labelKey),
            badgeTone: badgeToneFromDot(pluginDotClass(plugin.state)),
            dotClass: pluginDotClass(plugin.state),
            expanded: !!expanded[rowKey],
            onToggle: function () { toggleExpanded(rowKey) },
            detail: detail,
          })
        })
        pluginRows.forEach(function (row) { pluginChildren.push(row) })
      }
      var pluginSummary = plugins.status === 'ready' && plugins.items.length
        ? countText('count.plugin', plugins.items.length) + ' · '
          + t('plugins.summaryRunning', {
            count: plugins.items.filter(function (plugin) { return plugin.state === 'active' }).length,
          })
        : ''
      children.push(sectionCard('plugins', t('card.plugins'), pluginSummary, pluginChildren))

      // ----- Context -----
      var ctxChildren = []
      var autoChildren = []
      if (!model.known) {
        ctxChildren.push(h('div', { key: 'ctx-empty', className: 'dts-empty' },
          t('context.empty')))
        if (model.hasBreakdown) {
          model.parts.slice(0, 3).forEach(function (part) {
            ctxChildren.push(h('div', { key: part.key, className: 'dts-row' }, [
              h('span', { key: 's', className: 'dts-swatch dts-swatch-' + part.key }),
              h('span', { key: 'l', className: 'dts-row-main' }, part.label),
              h('span', { key: 'v', className: 'dts-row-value' }, formatTokens(part.tokens)),
            ]))
          })
          ctxChildren.push(h('p', { key: 'ctx-note', className: 'dts-note' },
            t('context.noteEstimate')))
        }
      } else {
        var percentClass = 'dts-percent'
          + (model.level === 'warn' ? ' dts-percent-warn' : '')
          + (model.level === 'danger' ? ' dts-percent-danger' : '')
        ctxChildren.push(h('div', { key: 'big', className: 'dts-big' }, [
          h('span', { key: 'p', className: percentClass }, t('context.used', { percent: model.percentText })),
          h('span', { key: 'u', className: 'dts-used' },
            formatTokens(model.usedTokens) + ' / ' + formatTokens(model.contextWindow)),
        ]))
        var segments = model.hasBreakdown
          ? model.parts.map(function (part) {
            return h('span', {
              key: part.key,
              className: 'dts-seg dts-seg-' + part.key,
              style: { width: (part.percent || 0) + '%' },
            })
          })
          : [
            h('span', { key: 'used', className: 'dts-seg dts-seg-used', style: { width: model.percent + '%' } }),
            h('span', {
              key: 'free', className: 'dts-seg dts-seg-free',
              style: { width: Math.max(0, 100 - model.percent) + '%' },
            }),
          ]
        ctxChildren.push(h('div', { key: 'bar', className: 'dts-bar', 'aria-hidden': 'true' }, segments))
        model.parts.forEach(function (part) {
          ctxChildren.push(h('div', { key: part.key, className: 'dts-row' }, [
            h('span', { key: 's', className: 'dts-swatch dts-swatch-' + part.key }),
            h('span', { key: 'l', className: 'dts-row-main' }, part.label),
            h('span', { key: 'v', className: 'dts-row-value' },
              formatTokens(part.tokens) + ' · ' + formatPercent(part.percent)),
          ]))
        })
        ctxChildren.push(h('p', { key: 'ctx-note', className: 'dts-note' },
          model.hasBreakdown ? t('context.noteNormalised') : t('context.noteNoBreakdown')))
        autoChildren.push(h('p', { key: 'compact-note', className: 'dts-note' },
          model.overThreshold
            ? t('autocompact.over', { threshold: formatTokens(model.thresholdTokens) })
            : t('autocompact.under', {
              threshold: formatTokens(model.thresholdTokens),
              remaining: formatTokens(model.remainingToThreshold),
            })))
      }
      if (model.session) {
        var bits = []
        if (model.session.cacheHitPercent !== null) {
          bits.push(t('context.cacheHit', { percent: formatPercent(model.session.cacheHitPercent) }))
        }
        bits.push(t('context.input', { tokens: formatTokens(model.session.inputTokens) }))
        bits.push(t('context.output', { tokens: formatTokens(model.session.outputTokens) }))
        ctxChildren.push(h('div', { key: 'session', className: 'dts-session' },
          t('context.session', { bits: bits.join(' · ') })))
      }
      var compactDisabled = running || compact.phase === 'running' || !envRuntime.commands
      var compactChildren = []
      if (compact.phase === 'confirm') {
        compactChildren.push(h('p', { key: 'confirm-text', className: 'dts-note' },
          t('compact.confirm')))
        compactChildren.push(h('div', { key: 'confirm-actions', className: 'dts-actions' }, [
          h('button', {
            key: 'yes', type: 'button', className: 'dts-btn', disabled: compactDisabled,
            onClick: runCompact,
          }, t('compact.now')),
          h('button', {
            key: 'no', type: 'button', className: 'dts-btn dts-btn-ghost',
            onClick: function () { setCompact({ phase: 'idle', text: '' }) },
          }, t('compact.cancel')),
        ]))
      } else {
        compactChildren.push(h('div', { key: 'actions', className: 'dts-actions' }, [
          h('button', {
            key: 'compact', type: 'button',
            className: 'dts-btn' + (computeCompactLimit(model, compactLimitChoice).overLimit ? ' dts-btn-alert' : ''),
            disabled: compactDisabled,
            onClick: function () { setCompact({ phase: 'confirm', text: '' }) },
          }, compact.phase === 'running' ? t('compact.running') : t('compact.session')),
        ]))
        if (running) {
          compactChildren.push(h('p', { key: 'running-note', className: 'dts-note' },
            t('compact.runningNote')))
        } else if (!envRuntime.commands) {
          compactChildren.push(h('p', { key: 'no-commands', className: 'dts-note' },
            t('compact.noCommands')))
        }
        var compactResult = compact.text
          || (compact.code ? t(compact.code, { detail: compact.detail || '' }) : '')
        if (compactResult) {
          compactChildren.push(h('p', { key: 'result', className: 'dts-note' }, compactResult))
        }
      }
      var compactLimit = computeCompactLimit(model, compactLimitChoice)
      autoChildren.push(h('div', { key: 'limit-label', className: 'dts-limit-label' },
        t('autocompact.limitLabel')))
      autoChildren.push(h('div', {
        key: 'limit-row', className: 'dts-limit-row', role: 'group',
        'aria-label': t('autocompact.limitAria'),
      }, COMPACT_LIMIT_OPTIONS.map(function (option) {
        return h('button', {
          key: String(option), type: 'button', className: 'dts-limit-pill',
          'aria-pressed': compactLimitChoice === option,
          onClick: function () { pickCompactLimit(option) },
        }, option === 'dsh' ? t('autocompact.limitDsh') : option + '%')
      })))
      if (compactLimit.known) {
        autoChildren.push(h('p', {
          key: 'limit-status',
          className: 'dts-note' + (compactLimit.overLimit ? ' dts-limit-over' : ''),
        }, compactLimit.overLimit
          ? t('autocompact.limitOver', {
            threshold: formatTokens(compactLimit.thresholdTokens),
            percent: compactLimit.percentOfWindow,
          })
          : t('autocompact.limitUnder', {
            threshold: formatTokens(compactLimit.thresholdTokens),
            percent: compactLimit.percentOfWindow,
            remaining: formatTokens(compactLimit.remainingTokens),
          })))
      }
      autoChildren.push(h('p', { key: 'limit-note', className: 'dts-note' },
        t('autocompact.limitNote')))
      autoChildren.push(h('div', { key: 'compact' }, compactChildren))
      children.push(sectionCard('context', t('card.context'),
        model.known ? t('context.used', { percent: model.percentText }) : t('context.noData'), ctxChildren))
      if (!autoChildren.length) {
        autoChildren.push(h('div', { key: 'auto-empty', className: 'dts-empty' },
          t('autocompact.empty')))
      }
      children.push(sectionCard('autocompact', t('card.autocompact'),
        model.known ? t('autocompact.summary', { threshold: formatTokens(model.thresholdTokens) }) : '', autoChildren))

      // ----- Changes / PR -----
      var changeChildren = []
      if (host.status === 'loading' && !env) {
        changeChildren.push(h('div', { key: 'loading', className: 'dts-empty' }, t('changes.loading')))
      } else if (!git.isRepo) {
        changeChildren.push(h('div', { key: 'not-repo', className: 'dts-empty' },
          t('changes.notRepo')))
      } else {
        changeChildren.push(h('div', { key: 'summary', className: 'dts-changes' }, [
          h('span', { key: 'add', className: 'dts-add' }, '+' + (git.additions || 0)),
          ' ',
          h('span', { key: 'del', className: 'dts-del' }, '−' + (git.deletions || 0)),
          ' · ' + countText('changes.changed', git.changedFiles || 0)
            + (git.untrackedFiles ? ' (' + countText('changes.untracked', git.untrackedFiles) + ')' : '')
            + (git.binaryFiles ? ' · ' + countText('changes.binary', git.binaryFiles) : ''),
        ]))
        changeChildren.push(h('p', { key: 'note', className: 'dts-note' },
          t('changes.note')))
        if (git.compareUrl) {
          changeChildren.push(h('div', { key: 'pr', className: 'dts-actions' }, [
            h('a', {
              key: 'create-pr', className: 'dts-btn', href: git.compareUrl,
              target: '_blank', rel: 'noreferrer noopener',
            }, t('changes.createPr')),
          ]))
          changeChildren.push(h('p', { key: 'pr-note', className: 'dts-note' },
            t('changes.prNote', { base: git.baseBranch, branch: git.branch })))
        } else {
          changeChildren.push(h('div', { key: 'pr', className: 'dts-actions' }, [
            h('button', { key: 'create-pr', type: 'button', className: 'dts-btn', disabled: true }, t('changes.createPr')),
          ]))
          if (git.prReasonCode) {
            changeChildren.push(h('p', { key: 'pr-note', className: 'dts-note' },
              t('pr.' + git.prReasonCode, { base: git.baseBranch || '' })))
          }
        }
      }
      children.push(sectionCard('changes', t('card.changes'),
        git.isRepo ? '+' + (git.additions || 0) + ' −' + (git.deletions || 0) : t('changes.notRepo'),
        changeChildren))

      return h('div', { className: 'dts-env', 'aria-label': t('column.title') }, children)
    }

    var inject = ['theme', 'slots', 'sidebarRight', 'sidebarRightTabs']

    function apply(ctx) {
      runtime.ctx = ctx
      ctx.effect(
        function () { return ctx.theme.overrideTokens('dsh-theme-soft', buildTokens(currentAccentId)) },
        'theme-soft: YouTube-style light/dark token layer',
      )
      ctx.effect(installGlassCss, 'theme-soft: mesh ground + liquid glass stylesheet')
      ctx.effect(function () {
        return function () {
          if (runtime.ctx === ctx) runtime.ctx = null
        }
      }, 'theme-soft: accent runtime cleanup')
      if (ctx.slots && ctx.slots.inject && ctx.slots.register) {
        ctx.slots.inject('settings.general.item', function () {
          var disposeAccent = ctx.slots.register(
            {
              name: 'settings.general.item',
              id: 'theme-soft-accent',
              order: 12,
              locale: 'theme-soft',
              label: function () { return t('settings.accent.title') },
            },
            AccentRow,
          )
          var disposeLanguage = ctx.slots.register(
            {
              name: 'settings.general.item',
              id: 'theme-soft-language',
              order: 13,
              locale: 'theme-soft',
              label: function () { return t('settings.language.title') },
            },
            LanguageRow,
          )
          return function () {
            if (typeof disposeLanguage === 'function') disposeLanguage()
            if (typeof disposeAccent === 'function') disposeAccent()
          }
        })
        // One right-column button in the header: shadow the stock
        // expand button in its single corner slot (official slot
        // shadowing, lowest priority renders) so only the Environment
        // pill remains. Removing this plugin restores the stock button;
        // the keyboard shortcut and guide tabs are untouched.
        ctx.slots.inject('conversation.session.header.corner', function () {
          try {
            return ctx.slots.register(
              {
                name: 'conversation.session.header.corner',
                priority: -1,
                locale: 'theme-soft',
              },
              function () { return null },
            )
          } catch (e) {
            return function () {}
          }
        })
      }
      // Environment column: native Right Sidebar page tab + header button.
      envRuntime.sidebarRight = ctx.sidebarRight || null
      ctx.effect(installEnvCss, 'theme-soft: environment column stylesheet')
      if (ctx.sidebarRightTabs && ctx.sidebarRightTabs.register) {
        ctx.effect(function () {
          return ctx.sidebarRightTabs.register({
            id: ENV_ID,
            kind: ENV_KIND,
            priority: 'extension',
            title: function () { return 'Env' },
            guide: [{
              id: 'environment',
              order: 40,
              title: function () { return 'Env' },
              description: function () { return t('guide.description') },
              icon: EnvironmentGuideIcon,
            }],
          })
        }, 'theme-soft: environment tab type')
      }
      if (ctx.slots && ctx.slots.inject && ctx.slots.register) {
        ctx.slots.inject('sidebar.right.pane.tab', function () {
          return ctx.slots.register(
            { name: 'sidebar.right.pane.tab', key: ENV_ID, locale: 'theme-soft' },
            EnvironmentBody,
          )
        })
        ctx.slots.inject('conversation.session.header.utilities', function () {
          return ctx.slots.register(
            {
              name: 'conversation.session.header.utilities',
              id: 'theme-soft-environment',
              order: -4,
              locale: 'theme-soft',
            },
            EnvironmentHeaderButton,
          )
        })
      }
      // Optional remotes: a profile without the MCP manager / skills /
      // commands still gets the theme and the rest of the column.
      if (typeof ctx.inject === 'function') {
        ctx.inject(['locale'], function (scope) {
          var detach = attachLocaleService(scope.locale, function (register) {
            var dispose = null
            scope.effect(function () {
              dispose = register()
              return function () {
                if (typeof dispose === 'function') dispose()
              }
            }, 'theme-soft: locale registration')
            return function () {
              if (typeof dispose === 'function') dispose()
            }
          })
          scope.effect(function () {
            return detach
          }, 'theme-soft: locale service cleanup')
        })
        ctx.inject(['remote', 'remote.mcpManager'], function (scope) {
          envRuntime.remote = scope.remote
          envRuntime.mcpManager = scope.remote.mcpManager
          notifyEnvRuntime()
          scope.effect(function () {
            return function () {
              if (envRuntime.mcpManager === scope.remote.mcpManager) {
                envRuntime.mcpManager = null
                notifyEnvRuntime()
              }
            }
          }, 'theme-soft: mcp manager runtime cleanup')
        })
        ctx.inject(['remote', 'remote.skills'], function (scope) {
          envRuntime.remote = scope.remote
          envRuntime.skills = scope.remote.skills
          notifyEnvRuntime()
          scope.effect(function () {
            return function () {
              if (envRuntime.skills === scope.remote.skills) {
                envRuntime.skills = null
                notifyEnvRuntime()
              }
            }
          }, 'theme-soft: skills runtime cleanup')
        })
        ctx.inject(['remote', 'remote.pluginManager'], function (scope) {
          envRuntime.remote = scope.remote
          envRuntime.pluginManager = scope.remote.pluginManager
          notifyEnvRuntime()
          scope.effect(function () {
            return function () {
              if (envRuntime.pluginManager === scope.remote.pluginManager) {
                envRuntime.pluginManager = null
                notifyEnvRuntime()
              }
            }
          }, 'theme-soft: plugin manager runtime cleanup')
        })
        ctx.inject(['remote', 'remote.commands'], function (scope) {
          envRuntime.remote = scope.remote
          envRuntime.commands = scope.remote.commands
          notifyEnvRuntime()
          scope.effect(function () {
            return function () {
              if (envRuntime.commands === scope.remote.commands) {
                envRuntime.commands = null
                notifyEnvRuntime()
              }
            }
          }, 'theme-soft: commands runtime cleanup')
        })
      }
      ctx.effect(function () {
        return function () {
          if (envRuntime.sidebarRight === ctx.sidebarRight) envRuntime.sidebarRight = null
        }
      }, 'theme-soft: environment runtime cleanup')
    }

    exports.inject = inject
    exports.apply = apply
    exports.TOKENS = TOKENS
    exports.GLASS_CSS = GLASS_CSS
    // Back-compat alias (v0.2.0 name).
    exports.ELEVATION_CSS = GLASS_CSS
    exports.ACCENTS = ACCENTS
    exports.ACCENT_ORDER = ACCENT_ORDER
    exports.DEFAULT_ACCENT = DEFAULT_ACCENT
    exports.buildTokens = buildTokens
    exports.buildGlassCss = buildGlassCss
    exports.loadAccentId = loadAccentId
    exports.saveAccentId = saveAccentId
    exports.isAccentId = isAccentId
    exports.getAccentId = getAccentId
    exports.setAccent = setAccent
    exports.AccentRow = AccentRow
    exports.LanguageRow = LanguageRow
    exports.LANGUAGE_ORDER = LANGUAGE_ORDER
    exports.LANGUAGE_LABELS = LANGUAGE_LABELS
    exports.MESSAGES = MESSAGES
    exports.VI_COMMON_MESSAGES = VI_COMMON_MESSAGES
    exports.getLanguageId = getLanguageId
    exports.setLanguage = setLanguage
    exports.loadLanguageId = loadLanguageId
    exports.saveLanguageId = saveLanguageId
    exports.isLanguageId = isLanguageId
    exports.resolveLanguageId = resolveLanguageId
    exports.matchLanguageTag = matchLanguageTag
    exports.attachLocaleService = attachLocaleService
    exports.t = t
    exports.ENV_CSS = ENV_CSS
    exports.__test = {
      formatTokens: formatTokens,
      formatPercent: formatPercent,
      occupancyPercent: occupancyPercent,
      warningLevel: warningLevel,
      estimateAutoCompactThreshold: estimateAutoCompactThreshold,
      COMPACT_LIMIT_OPTIONS: COMPACT_LIMIT_OPTIONS,
      COMPACT_LIMIT_STORAGE_KEY: COMPACT_LIMIT_STORAGE_KEY,
      isCompactLimitChoice: isCompactLimitChoice,
      loadCompactLimit: loadCompactLimit,
      saveCompactLimit: saveCompactLimit,
      computeCompactLimit: computeCompactLimit,
      computeContextModel: computeContextModel,
      sanitizeMcpServers: sanitizeMcpServers,
      toggleEnvironmentColumn: toggleEnvironmentColumn,
      EnvironmentHeaderButton: EnvironmentHeaderButton,
      sanitizePlugins: sanitizePlugins,
      isEnvironmentColumnOpen: isEnvironmentColumnOpen,
      EnvironmentBody: EnvironmentBody,
      defaultCardState: defaultCardState,
      parseCardState: parseCardState,
      toggleCardState: toggleCardState,
      CARD_STORAGE_KEY: CARD_STORAGE_KEY,
      LANGUAGE_STORAGE_KEY: LANGUAGE_STORAGE_KEY,
      envRuntime: envRuntime,
      ENV_ID: ENV_ID,
      ENV_KIND: ENV_KIND,
    }
    return module.exports
  },
})
