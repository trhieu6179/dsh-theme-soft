/**
 * Read-only Environment metadata for dsh-theme-soft v0.8.4.
 *
 * The client Environment column asks this module (through the plugin's
 * authenticated host route) for workspace/Git facts it cannot read from
 * session projections: branch, working-tree change counts, GitHub remote
 * identity, and which instruction/memory files exist in the workspace.
 *
 * Safety contract:
 * - The workspace is resolved on the host from the session id through the
 *   workspace registry; a path supplied by the client is never trusted.
 * - Git runs via execFile with fixed argv (no shell, no interpolation),
 *   a short timeout, and cwd pinned to the realpath of the workspace.
 *   The repository top-level must contain (or equal) the workspace, so a
 *   workspace inside a larger repo reports that repo, and a workspace
 *   that is not in any repo reports "not a git repo".
 * - Only metadata leaves this module: names, relative paths, counts,
 *   branch names, and a credential-free GitHub owner/repo + compare URL.
 *   File contents, remote URLs with credentials, headers and env values
 *   are never returned.
 */
import { execFile } from 'node:child_process'
import { lstat, realpath } from 'node:fs/promises'
import path from 'node:path'

export const ENVIRONMENT_VERSION = '0.8.4'

const GIT_TIMEOUT_MS = 3000
const GIT_MAX_BUFFER = 1024 * 1024
const MAX_CHANGED_FILES_LISTED = 0 // counts only; file names stay on the host

const INSTRUCTION_FILES = ['AGENTS.md', 'AGENTS.local.md', '.agents/AGENTS.md', 'instructions.md', 'INSTRUCTIONS.md']
const MEMORY_FILES = ['MEMORY.md', 'memory/INDEX.md', 'memory/MEMORY.md']

const GIT_SAFE_PREFIX = [
  '--no-optional-locks',
  '-c', 'core.hooksPath=/dev/null',
  '-c', 'core.fsmonitor=false',
  '-c', 'core.pager=cat',
]

function git(cwd, args) {
  const env = { ...process.env }
  for (const key of Object.keys(env)) {
    if (/^GIT_(DIR|WORK_TREE|INDEX_FILE|OBJECT_DIRECTORY|ALTERNATE_OBJECT_DIRECTORIES|NAMESPACE|CEILING_DIRECTORIES|DISCOVERY_ACROSS_FILESYSTEM|CONFIG|CONFIG_COUNT|CONFIG_GLOBAL|CONFIG_SYSTEM|CONFIG_PARAMETERS)$/.test(key)
      || /^GIT_CONFIG_(KEY|VALUE)_\d+$/.test(key)) {
      delete env[key]
    }
  }
  Object.assign(env, {
    GIT_TERMINAL_PROMPT: '0',
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_OPTIONAL_LOCKS: '0',
    GIT_NO_LAZY_FETCH: '1',
    LC_ALL: 'C',
  })
  return new Promise((resolve) => {
    execFile('git', [...GIT_SAFE_PREFIX, ...args], {
      cwd,
      timeout: GIT_TIMEOUT_MS,
      maxBuffer: GIT_MAX_BUFFER,
      windowsHide: true,
      env,
    }, (error, stdout) => {
      if (error) resolve({ ok: false, stdout: '' })
      else resolve({ ok: true, stdout: String(stdout ?? '') })
    })
  })
}

/** Parse a GitHub remote URL into { owner, repo } or null. Credentials are dropped. */
export function parseGitHubRemote(rawUrl) {
  if (typeof rawUrl !== 'string') return null
  const url = rawUrl.trim()
  let match = url.match(/^git@github\.com:([^/]+)\/(.+?)(?:\.git)?$/)
  if (!match) {
    match = url.match(/^ssh:\/\/(?:[^@/]+@)?github\.com(?::\d+)?\/([^/]+)\/(.+?)(?:\.git)?$/)
  }
  if (!match) {
    match = url.match(/^https?:\/\/(?:[^@/]+@)?github\.com\/([^/]+)\/(.+?)(?:\.git)?$/)
  }
  if (!match) return null
  const owner = match[1]
  const repo = match[2].replace(/\/+$/, '')
  if (!/^[A-Za-z0-9][A-Za-z0-9-]*$/.test(owner)) return null
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(repo)) return null
  return { owner, repo }
}

/** Count files/untracked from `git status --porcelain=v1 -z` output. */
export function parseStatusPorcelain(output) {
  let files = 0
  let untracked = 0
  const entries = String(output ?? '').split('\0')
  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i]
    if (!entry) continue
    files += 1
    if (entry.startsWith('??')) untracked += 1
    // Rename/copy entries carry a second NUL-separated path.
    if (/^[RC]/.test(entry) || /^.[RC]/.test(entry)) i += 1
  }
  return { files, untracked }
}

/** Sum additions/deletions from `git diff --numstat -z` output (binary = "-"). */
export function parseNumstat(output) {
  let additions = 0
  let deletions = 0
  let binaryFiles = 0
  for (const entry of String(output ?? '').split('\0')) {
    if (!entry) continue
    const match = entry.match(/^(\d+|-)\t(\d+|-)\t/)
    if (!match) continue
    if (match[1] === '-' || match[2] === '-') binaryFiles += 1
    else {
      additions += Number(match[1])
      deletions += Number(match[2])
    }
  }
  return { additions, deletions, binaryFiles }
}

async function existingFiles(root, candidates) {
  const found = []
  for (const candidate of candidates) {
    const absolute = path.join(root, candidate)
    try {
      const stat = await lstat(absolute)
      if (stat.isFile() && !stat.isSymbolicLink()) found.push(candidate)
    } catch {
      // Missing or unreadable: simply not listed.
    }
  }
  return found
}

/**
 * Collect Environment metadata for one registered workspace.
 * @param workspace {{ id: string, title: string, path: string }} registry row.
 * @returns metadata object safe to send to the authenticated client.
 */
export async function collectEnvironment(workspace) {
  const result = {
    version: ENVIRONMENT_VERSION,
    workspace: {
      id: workspace.id,
      title: workspace.title,
      path: workspace.path,
    },
    git: { isRepo: false },
    instructions: [],
    memory: [],
  }

  let root
  try {
    root = await realpath(workspace.path)
  } catch {
    result.workspace.missing = true
    return result
  }
  result.workspace.path = root

  result.instructions = await existingFiles(root, INSTRUCTION_FILES)
  result.memory = await existingFiles(root, MEMORY_FILES)

  const top = await git(root, ['rev-parse', '--show-toplevel'])
  if (!top.ok) return result
  const topLevel = top.stdout.trim()
  let topReal = topLevel
  try { topReal = await realpath(topLevel) } catch { /* keep git's answer */ }
  // The workspace must live inside the repo git found; otherwise the
  // answer belongs to some parent checkout we should not report.
  const relative = path.relative(topReal, root)
  if (relative.startsWith('..') || path.isAbsolute(relative)) return result

  const gitInfo = { isRepo: true, root: topReal }
  result.git = gitInfo

  const branch = await git(root, ['branch', '--show-current'])
  const branchName = branch.ok ? branch.stdout.trim() : ''
  if (branchName) {
    gitInfo.branch = branchName
    gitInfo.detached = false
  } else {
    const head = await git(root, ['rev-parse', '--short', 'HEAD'])
    gitInfo.branch = head.ok && head.stdout.trim() ? `detached @ ${head.stdout.trim()}` : null
    gitInfo.detached = true
  }

  const status = await git(root, ['status', '--porcelain=v1', '-z', '--untracked-files=normal'])
  const counts = status.ok ? parseStatusPorcelain(status.stdout) : { files: 0, untracked: 0 }
  gitInfo.changedFiles = counts.files
  gitInfo.untrackedFiles = counts.untracked

  // Tracked line changes vs HEAD (staged + unstaged). Untracked files
  // have no HEAD baseline, so their lines are not counted here.
  const diff = await git(root, ['diff', '--numstat', '-z', 'HEAD', '--'])
  const lines = diff.ok ? parseNumstat(diff.stdout) : { additions: 0, deletions: 0, binaryFiles: 0 }
  gitInfo.additions = lines.additions
  gitInfo.deletions = lines.deletions
  gitInfo.binaryFiles = lines.binaryFiles

  // GitHub remote + pull-request compare link. Never push, never call
  // the GitHub API: the button only opens the compare page.
  const remote = await git(root, ['remote', 'get-url', 'origin'])
  const github = remote.ok ? parseGitHubRemote(remote.stdout) : null
  if (github) {
    gitInfo.github = github
    let base = null
    const originHead = await git(root, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD'])
    if (originHead.ok) {
      const short = originHead.stdout.trim()
      if (short.startsWith('origin/')) base = short.slice('origin/'.length)
    }
    if (!base) {
      for (const candidate of ['main', 'master']) {
        const exists = await git(root, ['show-ref', '--verify', '--quiet', `refs/remotes/origin/${candidate}`])
        if (exists.ok) { base = candidate; break }
      }
    }
    gitInfo.baseBranch = base

    let upstream = null
    if (branchName) {
      const up = await git(root, ['rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{upstream}'])
      if (up.ok && up.stdout.trim()) upstream = up.stdout.trim()
    }
    gitInfo.upstream = upstream

    if (branchName && base && branchName !== base && upstream) {
      gitInfo.compareUrl = `https://github.com/${github.owner}/${github.repo}/compare/`
        + `${encodeURIComponent(base)}...${encodeURIComponent(branchName)}?expand=1`
      gitInfo.prReasonCode = null
    } else if (!branchName) {
      gitInfo.compareUrl = null
      gitInfo.prReasonCode = 'detached'
    } else if (base && branchName === base) {
      gitInfo.compareUrl = null
      gitInfo.prReasonCode = 'baseBranch'
    } else if (!upstream) {
      gitInfo.compareUrl = null
      gitInfo.prReasonCode = 'notPushed'
    } else {
      gitInfo.compareUrl = null
      gitInfo.prReasonCode = 'unknownBase'
    }
  } else {
    gitInfo.github = null
    gitInfo.compareUrl = null
    gitInfo.prReasonCode = 'notGitHub'
  }

  return result
}

export { MAX_CHANGED_FILES_LISTED }
