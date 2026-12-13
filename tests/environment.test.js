import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import vm from 'node:vm'
import {
  collectEnvironment,
  parseGitHubRemote,
  parseNumstat,
  parseStatusPorcelain,
} from '../src/environment.js'
import { createEnvironmentHandler } from '../src/index.js'

function loadClient() {
  const code = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
  let captured = null
  const window = { __ModuleLoader__: { load(def) { captured = def } } }
  vm.runInNewContext(code, { window, localStorage: { getItem: () => null, setItem: () => {} } })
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

test('context model scales breakdown and estimates auto-compact threshold', () => {
  const { computeContextModel, estimateAutoCompactThreshold } = loadClient().__test
  assert.equal(estimateAutoCompactThreshold(400000), 320000)
  assert.equal(estimateAutoCompactThreshold(1000000), 800000)
  assert.equal(estimateAutoCompactThreshold(100000), 34464)
  const model = computeContextModel(
    { projectedTokens: 200000, contextWindow: 400000 },
    { messageTokens: 100000, toolsTokens: 60000, systemTokens: 40000 },
    { uncachedInputTokens: 1000, cacheReadTokens: 9000, cacheWriteTokens: 0, outputTokens: 500 },
  )
  assert.equal(model.percentText, '50%')
  assert.equal(model.thresholdTokens, 320000)
  assert.equal(model.remainingToThreshold, 120000)
  assert.equal(model.overThreshold, false)
  const sum = model.parts.reduce((total, part) => total + part.tokens, 0)
  assert.equal(sum, 400000)
  assert.equal(model.session.cacheHitPercent, 90)
})

test('context model clamps over-window and handles empty projections', () => {
  const { computeContextModel } = loadClient().__test
  const over = computeContextModel(
    { projectedTokens: 500000, contextWindow: 400000 },
    { messageTokens: 10, toolsTokens: 0, systemTokens: 0 },
    null,
  )
  assert.equal(over.percent, 100)
  assert.equal(over.usedTokens, 400000)
  assert.equal(over.overThreshold, true)
  assert.ok(over.parts.every((part) => part.tokens >= 0))
  const empty = computeContextModel(undefined, undefined, undefined)
  assert.equal(empty.known, false)
  assert.equal(empty.percentText, '—')
})

test('MCP sanitizer keeps only safe metadata and honest states', () => {
  const { sanitizeMcpServers } = loadClient().__test
  const servers = sanitizeMcpServers([
    {
      name: 'Meta-ADS-MCP', configured: true,
      status: { state: 'connected', toolCount: 42, connectedAt: 1 },
      authorization: { url: 'https://example.com/?token=SECRET' },
    },
    { name: 'ggdrive', configured: true, status: { state: 'disabled' } },
    { name: 'broken', configured: true, status: { state: 'failed', reason: 'load', lastError: 'Bearer SECRET' } },
    { name: 'mystery', configured: false, status: { state: 'something-new' } },
  ])
  assert.equal(servers[0].label, 'Đã kết nối')
  assert.equal(servers[0].toolCount, 42)
  assert.equal(servers[1].label, 'Đang tắt')
  assert.equal(servers[2].label, 'Lỗi')
  assert.equal(servers[3].label, 'Chưa kiểm chứng')
  const rendered = JSON.stringify(servers)
  assert.ok(!rendered.includes('SECRET'))
  assert.ok(!rendered.includes('authorization'))
  assert.ok(!rendered.includes('lastError'))
})

test('header button toggles the native column instead of opening a popup', () => {
  const client = loadClient()
  const { envRuntime, toggleEnvironmentColumn, EnvironmentHeaderButton, ENV_KIND } = client.__test
  const calls = []
  let expanded = false
  let active = null
  envRuntime.sidebarRight = {
    isExpanded: () => expanded,
    active: () => active,
    openTab: (kind) => { calls.push(['openTab', kind]); expanded = true; active = { kind } },
    toggleExpanded: () => { calls.push(['toggleExpanded']); expanded = !expanded },
  }
  assert.equal(toggleEnvironmentColumn(), true)
  assert.deepEqual(calls, [['openTab', ENV_KIND]])
  assert.equal(toggleEnvironmentColumn(), true)
  assert.deepEqual(calls[1], ['toggleExpanded'])
  const button = EnvironmentHeaderButton({
    useProjection: (key) => (key === 'contextPressure'
      ? { projectedTokens: 100000, contextWindow: 400000 }
      : undefined),
  })
  assert.match(textOf(button), /Environment/)
  assert.match(textOf(button), /25%/)
  assert.equal(button.props['aria-pressed'], false)
  button.props.onClick()
  assert.deepEqual(calls[2], ['openTab', ENV_KIND])
  assert.match(button.props['aria-label'], /góc|Environment/)
  assert.equal(button.props['aria-haspopup'], undefined)
  assert.ok(client.ENV_CSS.includes('@media (max-width:720px)'))
  assert.ok(client.ENV_CSS.includes('.dts-env-button-label{display:none}'))
  // Stock session-panel list toggle hidden: Environment replaces it.
  assert.ok(client.ENV_CSS.includes('button[data-session-panel-toggle]{display:none!important}'))
  assert.ok(!client.ENV_CSS.includes('position:fixed'))
  assert.ok(!client.ENV_CSS.includes('z-index'))
  assert.match(client.ENV_CSS, /\.dts-env\{[^}]*height:100%[^}]*overflow-y:auto/)
})

test('environment body renders sections without fake data', () => {
  const { EnvironmentBody } = loadClient().__test
  const body = EnvironmentBody({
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
  })
  const text = textOf(body)
  for (const expected of ['Environment', 'Kết nối / MCP', 'Plugins', 'Context', 'Changes', 'Compact session', '50% đã dùng']) {
    assert.ok(text.includes(expected), expected)
  }
})

test('git parsers count status, numstat and GitHub remotes safely', () => {
  assert.deepEqual(parseStatusPorcelain(' M a.js\0?? new.txt\0R  renamed.js\0old.js\0'), { files: 3, untracked: 1 })
  assert.deepEqual(parseNumstat('10\t2\ta.js\0-\t-\timg.png\0'), { additions: 10, deletions: 2, binaryFiles: 1 })
  assert.deepEqual(parseGitHubRemote('git@github.com:owner/repo.git'), { owner: 'owner', repo: 'repo' })
  assert.deepEqual(
    parseGitHubRemote('https://user:SECRET@github.com/owner/repo.git'),
    { owner: 'owner', repo: 'repo' },
  )
  assert.equal(parseGitHubRemote('https://gitlab.com/owner/repo.git'), null)
  assert.equal(parseGitHubRemote('https://github.com.evil.example/owner/repo'), null)
})

function git(cwd, args) {
  execFileSync('git', args, { cwd, stdio: 'ignore' })
}

test('collectEnvironment reports branch, changes, instructions for a real repo', async () => {
  const root = mkdtempSync(path.join(tmpdir(), 'dts-env-'))
  git(root, ['init', '-b', 'main'])
  git(root, ['config', 'user.email', 'test@example.com'])
  git(root, ['config', 'user.name', 'Test'])
  writeFileSync(path.join(root, 'AGENTS.md'), '# rules\n')
  writeFileSync(path.join(root, 'a.txt'), 'one\ntwo\n')
  git(root, ['add', '.'])
  git(root, ['commit', '-m', 'init'])
  git(root, ['remote', 'add', 'origin', 'https://user:SECRET@github.com/owner/repo.git'])
  writeFileSync(path.join(root, 'a.txt'), 'one\ntwo\nthree\n')
  writeFileSync(path.join(root, 'new.txt'), 'new\n')

  const env = await collectEnvironment({ id: 'w1', title: 'Demo', path: root })
  assert.equal(env.git.isRepo, true)
  assert.equal(env.git.branch, 'main')
  assert.equal(env.git.changedFiles, 2)
  assert.equal(env.git.untrackedFiles, 1)
  assert.equal(env.git.additions, 1)
  assert.deepEqual(env.git.github, { owner: 'owner', repo: 'repo' })
  assert.equal(env.git.compareUrl, null)
  assert.ok(['baseBranch', 'notPushed'].includes(env.git.prReasonCode), env.git.prReasonCode)
  assert.equal('prReason' in env.git, false)
  assert.deepEqual(env.instructions, ['AGENTS.md'])
  assert.ok(!JSON.stringify(env).includes('SECRET'))
})

test('collectEnvironment handles non-git workspaces and missing folders', async () => {
  const root = mkdtempSync(path.join(tmpdir(), 'dts-plain-'))
  mkdirSync(path.join(root, 'memory'))
  writeFileSync(path.join(root, 'memory', 'INDEX.md'), '# index\n')
  const env = await collectEnvironment({ id: 'w2', title: 'Plain', path: root })
  assert.equal(env.git.isRepo, false)
  assert.deepEqual(env.memory, ['memory/INDEX.md'])
  const missing = await collectEnvironment({ id: 'w3', title: 'Gone', path: path.join(root, 'nope') })
  assert.equal(missing.workspace.missing, true)
  assert.equal(missing.git.isRepo, false)
})

test('host handler requires CSRF and resolves workspace by session', async () => {
  const root = mkdtempSync(path.join(tmpdir(), 'dts-handler-'))
  const registry = {
    list: () => [{ id: 'w1', title: 'Demo', path: root, sessionIds: ['s1'] }],
  }
  const handle = createEnvironmentHandler(registry)
  const call = (method, url, headers, body) => new Promise((resolve) => {
    const req = {
      method,
      url,
      headers: { host: 'localhost', ...headers },
      on(event, fn) {
        if (event === 'data' && body) fn(body)
        if (event === 'end') fn()
        return this
      },
    }
    const res = {
      writeHead(status) { this.status = status; return this },
      end(text) { resolve({ status: this.status, json: JSON.parse(text) }) },
    }
    handle(req, res)
  })
  const boot = await call('GET', '/theme-soft/api/bootstrap', {})
  assert.equal(boot.status, 200)
  const denied = await call('POST', '/theme-soft/api/environment', {}, JSON.stringify({ sessionId: 's1' }))
  assert.equal(denied.status, 403)
  const crossOrigin = await call('POST', '/theme-soft/api/environment', {
    origin: 'https://evil.example',
    'x-theme-soft-csrf': boot.json.csrf,
  }, JSON.stringify({ sessionId: 's1' }))
  assert.equal(crossOrigin.status, 403)
  const ok = await call('POST', '/theme-soft/api/environment', {
    origin: 'http://localhost',
    'x-theme-soft-csrf': boot.json.csrf,
  }, JSON.stringify({ sessionId: 's1', path: '/etc' }))
  assert.equal(ok.status, 200)
  assert.equal(ok.json.environment.workspace.title, 'Demo')
  assert.notEqual(ok.json.environment.workspace.path, '/etc')
})


test('plugin sanitizer joins bundle and live entry state without secrets', () => {
  const { sanitizePlugins } = loadClient().__test
  const plugins = sanitizePlugins([
    { name: '@deepseek-ai/dsh-base', official: true, installed: false, enabled: true, rows: [] },
    { name: '@deepseek-ai/dsh-experimental-terminal-bundle', official: true, installed: false, enabled: true, rows: [] },
    { name: '@deepseek-ai/dsh-notion', version: '0.3.0-rc.1', official: true, installed: true, enabled: false, rows: [] },
    {
      name: 'dsh-google-bridge', version: '0.1.1', official: false,
      installed: true, enabled: true,
      description: 'Google Drive and Sheets tools. Token=SECRET https://example.com/?key=SECRET',
      source: 'file:/home/user/private/dsh-google-bridge',
      rows: [{ rowId: 'google-bridge', moduleName: 'dsh-google-bridge', entryId: 'e1' }],
    },
    {
      name: 'dsh-telegram-send', version: '0.1.1', official: false,
      installed: true, enabled: false, rows: [],
    },
    {
      name: '@deepseek-ai/dsh-im-bundle', version: '0.3.0-rc.1', official: true,
      installed: true, enabled: true,
      rows: [{ rowId: 'notion', moduleName: '@deepseek-ai/dsh-im-bundle', entryId: 'e2' }],
    },
    {
      name: 'broken-plugin', version: '1.0.0', official: false,
      installed: true, enabled: true, error: { code: 'operation-error', diagnostic: 'Bearer SECRET' },
      rows: [{ rowId: 'broken', moduleName: 'broken-plugin', entryId: 'e3' }],
    },
    {
      name: 'mystery-plugin', version: '2.0.0', official: false,
      installed: true, enabled: true, rows: [],
    },
  ], [
    { entryId: 'e1', moduleName: 'dsh-google-bridge', enabled: true, fiberPhase: 'active' },
    { entryId: 'e2', moduleName: '@deepseek-ai/dsh-im-bundle', enabled: true, fiberPhase: 'failed', diagnostic: 'SECRET' },
    { entryId: 'e3', moduleName: 'broken-plugin', enabled: true, fiberPhase: 'failed' },
  ], ['Meta-ADS-MCP', 'dsh-google-bridge'])
  assert.equal(plugins.length, 5)
  const byName = Object.fromEntries(plugins.map((plugin) => [plugin.name, plugin]))
  assert.equal(byName['dsh-google-bridge'].label, 'Đang chạy')
  assert.equal(byName['dsh-google-bridge'].alsoMcp, true)
  assert.equal(byName['dsh-telegram-send'].label, 'Đã tắt')
  assert.equal(byName['@deepseek-ai/dsh-im-bundle'].label, 'Lỗi')
  assert.equal(byName['@deepseek-ai/dsh-im-bundle'].kind, 'Chính thống')
  assert.equal(byName['broken-plugin'].label, 'Lỗi')
  assert.equal(byName['mystery-plugin'].label, 'Đã cài')
  const rendered = JSON.stringify(plugins)
  assert.ok(!rendered.includes('SECRET'))
  assert.ok(!rendered.includes('/home/user/private'))
  assert.ok(!rendered.includes('source'))
})

test('plugin code has no third-party brand references; docs use style wording only', () => {
  const codeFiles = [
    '../lib/client.js',
    '../src/index.js',
    '../src/environment.js',
    '../LICENSE',
  ]
  const pattern = new RegExp('cla' + 'ude|anthro' + 'pic', 'i')
  for (const file of codeFiles) {
    const text = readFileSync(new URL(file, import.meta.url), 'utf8')
    assert.ok(!pattern.test(text), file)
  }
  // Docs/package may describe the layout as Claude-style for discoverability,
  // but must carry a non-affiliation disclaimer and never imply endorsement.
  const docFiles = ['../README.md', '../README.vi.md', '../README.zh-CN.md']
  for (const file of docFiles) {
    const text = readFileSync(new URL(file, import.meta.url), 'utf8')
    assert.ok(/Claude/.test(text), file)
    assert.ok(/Anthropic/.test(text), file)
  }
  const pkg = readFileSync(new URL('../package.json', import.meta.url), 'utf8')
  assert.ok(pkg.includes('Claude-style Environment sidebar'))
})

function findNodes(node, predicate, found = []) {
  if (!node || typeof node !== 'object') return found
  if (Array.isArray(node)) {
    node.forEach((child) => findNodes(child, predicate, found))
    return found
  }
  if (predicate(node)) found.push(node)
  findNodes(node.children, predicate, found)
  return found
}

test('environment cards collapse independently and persist state', () => {
  const client = loadClient()
  const { defaultCardState, parseCardState, toggleCardState, EnvironmentBody } = client.__test
  const defaults = defaultCardState()
  assert.equal(JSON.stringify(defaults), JSON.stringify({
    environment: true, connections: true, plugins: false,
    context: true, autocompact: true, changes: true,
  }))
  const restored = parseCardState(JSON.stringify({ connections: false, plugins: true, bogus: true }))
  assert.equal(restored.connections, false)
  assert.equal(restored.plugins, true)
  assert.equal(restored.context, true)
  assert.equal('bogus' in restored, false)
  assert.equal(toggleCardState(restored, 'connections').connections, true)
  assert.equal(parseCardState('not json').connections, true)

  const body = EnvironmentBody({
    sessionId: 's1',
    useProjection: (key) => {
      if (key === 'contextPressure') return { projectedTokens: 72900, contextWindow: 1000000 }
      if (key === 'contextBreakdown') return { messageTokens: 48300, toolsTokens: 15800, systemTokens: 8800 }
      return undefined
    },
    useSession: (selector) => selector({ running: false }),
    useWorkspaces: (selector) => selector({
      items: [{ workspaceId: 'w1', title: 'Demo Workspace', path: '/tmp/demo-workspace', sessionIds: ['s1'] }],
    }),
  })
  const cards = findNodes(body, (node) => String(node.props?.className || '').startsWith('dts-card dts-card-'))
  assert.deepEqual(cards.map((card) => card.props.className), [
    'dts-card dts-card-environment',
    'dts-card dts-card-connections',
    'dts-card dts-card-plugins',
    'dts-card dts-card-context',
    'dts-card dts-card-autocompact',
    'dts-card dts-card-changes',
  ])
  const toggles = findNodes(body, (node) => node.props?.className === 'dts-card-toggle')
  assert.equal(toggles.length, 6)
  assert.deepEqual(toggles.map((toggle) => toggle.props['aria-expanded']),
    [true, true, false, true, true, true])
  assert.match(textOf(toggles[1]), /Kết nối \/ MCP/)
  assert.match(textOf(toggles[3]), /7\.3% đã dùng/)
  const text = textOf(body)
  assert.ok(!text.includes('ngoài nền'))
  assert.ok(!text.includes('Plugin đang áp dụng'))
  assert.equal((text.match(/Workspace/g) || []).length >= 1, true)
  assert.ok(!text.includes('Môi trường'))
  assert.match(client.ENV_CSS, /\.dts-card\{[^}]*border-radius:18px[^}]*box-shadow:/)
  assert.match(client.ENV_CSS, /\.dts-env\{[^}]*display:flex[^}]*gap:12px/)
  assert.ok(!client.ENV_CSS.includes('position:fixed'))
})
