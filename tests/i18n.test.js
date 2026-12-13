import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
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
  const window = { __ModuleLoader__: { load(def) { captured = def } } }
  vm.runInNewContext(code, { window, localStorage: storage })
  const React = {
    Fragment: Symbol('Fragment'),
    createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
    useState: (init) => [typeof init === 'function' ? init() : init, () => {}],
    useEffect: () => {},
  }
  return captured.factory((name) => {
    if (name === 'react') return React
    throw new Error(`unexpected require: ${name}`)
  })
}

function textOf(node) {
  if (node === null || node === undefined || node === false) return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (typeof node.type === 'function') return textOf(node.type(node.props))
  return textOf(node.children)
}

function bodyProps() {
  return {
    sessionId: 's1',
    useProjection: (key) => {
      if (key === 'contextPressure') return { projectedTokens: 200000, contextWindow: 400000 }
      if (key === 'contextBreakdown') return { messageTokens: 100000, toolsTokens: 60000, systemTokens: 40000 }
      return undefined
    },
    useSession: (selector) => selector({ running: false }),
    useWorkspaces: (selector) => selector({
      items: [{ workspaceId: 'w1', title: 'Demo', path: '/tmp/demo', sessionIds: ['s1'] }],
    }),
  }
}

test('dictionaries have identical keys and placeholders in vi/en/zh-CN', () => {
  const client = loadClient()
  assert.deepEqual([...client.LANGUAGE_ORDER], ['vi', 'en', 'zh-CN'])
  const base = Object.keys(client.MESSAGES.vi).sort()
  assert.ok(base.length >= 120, `expected a full dictionary, got ${base.length}`)
  for (const lang of client.LANGUAGE_ORDER) {
    assert.deepEqual(Object.keys(client.MESSAGES[lang]).sort(), base, lang)
    for (const key of base) {
      const value = client.MESSAGES[lang][key]
      assert.equal(typeof value, 'string', `${lang} ${key}`)
      assert.ok(value.length > 0, `${lang} ${key}`)
      const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()
      assert.deepEqual(placeholders(value), placeholders(client.MESSAGES.vi[key]), `${lang} ${key}`)
    }
  }
  // Language names stay in their own language in every UI language.
  assert.equal(client.LANGUAGE_LABELS.vi, 'Tiếng Việt')
  assert.equal(client.LANGUAGE_LABELS.en, 'English')
  assert.equal(client.LANGUAGE_LABELS['zh-CN'], '中文')
})

test('language choice persists, restores and falls back safely', () => {
  const storage = memoryStorage()
  const client = loadClient(storage)
  assert.equal(client.getLanguageId(), 'vi')
  client.setLanguage('zh-CN')
  assert.equal(client.getLanguageId(), 'zh-CN')
  assert.equal(storage.data['dsh-theme-soft:language'], 'zh-CN')
  assert.equal(loadClient(storage).getLanguageId(), 'zh-CN')
  client.setLanguage('fr')
  assert.equal(client.getLanguageId(), 'zh-CN')
  const bad = memoryStorage({ 'dsh-theme-soft:language': 'klingon' })
  assert.equal(client.loadLanguageId(bad), null)
  assert.equal(loadClient(bad).getLanguageId(), 'vi')
  const throwing = { getItem() { throw new Error('denied') }, setItem() { throw new Error('denied') } }
  assert.equal(client.loadLanguageId(throwing), null)
  client.saveLanguageId('en', throwing)
  // Resolution: saved > DSH locale > browser > Vietnamese.
  assert.equal(client.resolveLanguageId('en', 'zh', ['vi']), 'en')
  assert.equal(client.resolveLanguageId(null, 'zh-CN', ['vi']), 'zh-CN')
  assert.equal(client.resolveLanguageId(null, 'ja', ['en-GB', 'vi']), 'en')
  assert.equal(client.resolveLanguageId(null, 'ja', ['fr-FR']), 'vi')
  assert.equal(client.matchLanguageTag('vi-VN'), 'vi')
  assert.equal(client.matchLanguageTag('zh-Hans-CN'), 'zh-CN')
  assert.equal(client.matchLanguageTag('de'), null)
})

test('plugin UI renders fully in Vietnamese, English and Simplified Chinese', () => {
  const client = loadClient()
  const expectations = {
    vi: {
      body: ['Kết nối / MCP', '50% đã dùng', 'Hướng dẫn', 'Bộ nhớ', 'Kỹ năng'],
      accent: ['Màu nhấn', 'Hồng', 'Trung tính'],
      language: ['Ngôn ngữ', 'Tiếng Việt', 'English', '中文'],
      absent: ['Connections / MCP', 'Accent colour'],
    },
    en: {
      body: ['Connections / MCP', '50% used', 'Instructions', 'Memory', 'Skills'],
      accent: ['Accent colour', 'Rose', 'Neutral'],
      language: ['Language', 'Tiếng Việt', 'English', '中文'],
      absent: ['Kết nối', 'đã dùng', 'Màu nhấn', 'Hướng dẫn', 'Bộ nhớ'],
    },
    'zh-CN': {
      body: ['连接 / MCP', '已用 50%', '说明文件', '记忆文件', '技能', '插件', '上下文', '变更'],
      accent: ['强调色', '玫瑰粉', '中性灰'],
      language: ['语言', 'Tiếng Việt', 'English', '中文'],
      absent: ['Kết nối', 'đã dùng', 'Màu nhấn', 'Connections / MCP'],
    },
  }
  for (const lang of client.LANGUAGE_ORDER) {
    client.setLanguage(lang, { syncNative: false })
    const body = textOf(client.__test.EnvironmentBody(bodyProps()))
    const accent = textOf(client.AccentRow())
    const language = textOf(client.LanguageRow())
    const header = client.__test.EnvironmentHeaderButton({
      useProjection: () => ({ projectedTokens: 100000, contextWindow: 400000 }),
    })
    for (const expected of expectations[lang].body) assert.ok(body.includes(expected), `${lang} body: ${expected}`)
    for (const expected of expectations[lang].accent) assert.ok(accent.includes(expected), `${lang} accent: ${expected}`)
    for (const expected of expectations[lang].language) assert.ok(language.includes(expected), `${lang} language: ${expected}`)
    for (const absent of expectations[lang].absent) {
      assert.ok(!body.includes(absent) && !accent.includes(absent), `${lang} must not contain: ${absent}`)
    }
    assert.ok(header.props['aria-label'].includes('25%'), `${lang} header aria`)
    assert.equal(header.props.title, header.props['aria-label'])
  }
  // MCP/plugin state labels follow the active language at render time.
  client.setLanguage('en', { syncNative: false })
  assert.equal(client.__test.sanitizeMcpServers([
    { name: 'x', configured: true, status: { state: 'connected', toolCount: 1 } },
  ])[0].label, 'Connected')
  client.setLanguage('zh-CN', { syncNative: false })
  assert.equal(client.__test.sanitizePlugins([
    { name: 'demo-plugin', version: '1.0.0', official: false, installed: true, enabled: true, rows: [] },
  ], [], [])[0].label, '已安装')
})

function fakeLocaleService(active = 'en') {
  const listeners = []
  const service = {
    active,
    added: [],
    registered: [],
    setCalls: [],
    addLanguage(def) { service.added.push(def); return () => {} },
    register(ns, localeOrDicts, dict) {
      service.registered.push([ns, localeOrDicts, dict])
      return () => {}
    },
    getSnapshot() { return { active: service.active, locales: [], revision: 1 } },
    subscribe(fn) { listeners.push(fn); return () => {} },
    setLocale(id) {
      service.setCalls.push(id)
      service.active = id
      listeners.slice().forEach((fn) => fn())
    },
    emit() { listeners.slice().forEach((fn) => fn()) },
  }
  return service
}

test('locale service integration registers vi pack and syncs both ways', () => {
  const storage = memoryStorage()
  const client = loadClient(storage)
  const service = fakeLocaleService('zh')
  const detach = client.attachLocaleService(service)
  // Vietnamese language pack + plugin/common/settings dictionaries.
  assert.equal(JSON.stringify(service.added), JSON.stringify([{ id: 'vi', label: 'Tiếng Việt', fallback: 'en' }]))
  const namespaces = service.registered.map((entry) => entry[0])
  assert.deepEqual(namespaces, ['theme-soft', 'common', 'settings.locale'])
  assert.deepEqual(Object.keys(service.registered[0][1]).sort(), ['en', 'vi', 'zh'])
  assert.equal(service.registered[1][1], 'vi')
  assert.ok(Object.keys(service.registered[1][2]).length >= 40)
  // No saved plugin choice: adopt the DSH locale (zh -> zh-CN).
  assert.equal(client.getLanguageId(), 'zh-CN')
  // Plugin switch pushes the native id (zh-CN -> zh, vi -> vi).
  client.setLanguage('en')
  assert.deepEqual(service.setCalls, ['en'])
  client.setLanguage('zh-CN')
  assert.deepEqual(service.setCalls, ['en', 'zh'])
  // Native switch flows back into the plugin UI.
  service.active = 'vi'
  service.emit()
  assert.equal(client.getLanguageId(), 'vi')
  assert.equal(storage.data['dsh-theme-soft:language'], 'vi')
  // An unrelated native locale leaves the plugin language alone.
  service.active = 'ja'
  service.emit()
  assert.equal(client.getLanguageId(), 'vi')
  detach()
})

test('saved plugin language wins over the DSH locale on attach', () => {
  const storage = memoryStorage({ 'dsh-theme-soft:language': 'en' })
  const client = loadClient(storage)
  const service = fakeLocaleService('zh')
  client.attachLocaleService(service)
  assert.equal(client.getLanguageId(), 'en')
  assert.deepEqual(service.setCalls, ['en'])
})

test('duplicate vi registration does not break dictionary registration', () => {
  const client = loadClient()
  const service = fakeLocaleService('en')
  service.addLanguage = () => { throw new Error('already registered') }
  client.attachLocaleService(service)
  assert.equal(service.registered.length, 3)
  assert.equal(client.getLanguageId(), 'en')
})

test('package is clean: files whitelist, no install scripts, minimal deps', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(pkg.version, '0.8.7')
  assert.deepEqual(pkg.files, [
    'src', 'lib', 'cordis.patch.yml',
    'README.md', 'README.vi.md', 'README.zh-CN.md', 'LICENSE',
  ])
  for (const script of ['preinstall', 'install', 'postinstall', 'prepare']) {
    assert.equal(pkg.scripts[script], undefined, script)
  }
  assert.equal(pkg.dependencies, undefined)
  assert.deepEqual(Object.keys(pkg.peerDependencies), ['@deepseek-ai/cordis'])
  for (const file of ['README.md', 'README.vi.md', 'README.zh-CN.md', 'LICENSE', '.gitignore']) {
    assert.ok(existsSync(new URL('../' + file, import.meta.url)), file)
  }
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-locale'))
})


test('compact warning limit: threshold, remaining, over-limit, persistence', () => {
  const storage = memoryStorage()
  const client = loadClient(storage)
  const T = client.__test
  assert.deepEqual([...T.COMPACT_LIMIT_OPTIONS], ['dsh', 50, 60, 70, 80, 90])
  const model = T.computeContextModel(
    { contextWindow: 200000, pressureTokens: 130000 }, null, null)
  const dsh = T.computeCompactLimit(model, 'dsh')
  assert.equal(dsh.thresholdTokens, Math.min(160000, 200000 - 65536))
  assert.equal(dsh.remainingTokens, dsh.thresholdTokens - 130000)
  assert.equal(dsh.overLimit, false)
  const sixty = T.computeCompactLimit(model, 60)
  assert.equal(sixty.thresholdTokens, 120000)
  assert.equal(sixty.percentOfWindow, 60)
  assert.equal(sixty.overLimit, true)
  assert.equal(sixty.remainingTokens, 0)
  const ninety = T.computeCompactLimit(model, 90)
  assert.equal(ninety.thresholdTokens, 180000)
  assert.equal(ninety.overLimit, false)
  assert.equal(T.computeCompactLimit(model, 42).choice, 'dsh')
  assert.equal(T.computeCompactLimit(model, 'x').choice, 'dsh')
  assert.equal(T.isCompactLimitChoice(70), true)
  assert.equal(T.isCompactLimitChoice(75), false)
  assert.equal(T.computeCompactLimit({ known: false }, 50).known, false)
  assert.equal(T.loadCompactLimit(), 'dsh')
  T.saveCompactLimit(70)
  assert.equal(storage.data[T.COMPACT_LIMIT_STORAGE_KEY], '70')
  assert.equal(T.loadCompactLimit(), 70)
  T.saveCompactLimit('dsh')
  assert.equal(T.loadCompactLimit(), 'dsh')
  storage.data[T.COMPACT_LIMIT_STORAGE_KEY] = 'bogus'
  assert.equal(T.loadCompactLimit(), 'dsh')
  T.saveCompactLimit(42)
  assert.equal(storage.data[T.COMPACT_LIMIT_STORAGE_KEY], 'bogus')
})

test('compact warning limit renders in all three languages', () => {
  const client = loadClient()
  const html = {}
  for (const lang of ['vi', 'en', 'zh-CN']) {
    client.setLanguage(lang, { syncNative: false })
    html[lang] = textOf(client.__test.EnvironmentBody(bodyProps()))
  }
  assert.match(html.vi, /Giới hạn cảnh báo/)
  assert.match(html.vi, /Theo DSH/)
  assert.match(html.en, /Warning limit/)
  assert.match(html.en, /Follow DSH/)
  assert.match(html['zh-CN'], /警告上限/)
  assert.match(html['zh-CN'], /跟随 DSH/)
  for (const lang of ['vi', 'en', 'zh-CN']) {
    for (const pct of ['50%', '60%', '70%', '80%', '90%']) {
      assert.ok(html[lang].includes(pct), `${lang} missing ${pct}`)
    }
  }
})
