/**
 * dsh-theme-soft v0.8.4: light/dark theme + accent picker + Environment
 * column (workspace, MCP connections, context, changes) in one plugin.
 *
 * The theme and the column UI live in the client half (lib/client.js).
 * This host half only serves two authenticated, read-only routes the
 * Environment column uses for facts session projections cannot provide
 * (Git branch/changes, instruction/memory file presence):
 *
 *   GET  /theme-soft/api/bootstrap    -> { ok, csrf, version }
 *   POST /theme-soft/api/environment  -> { ok, environment }
 *        body: { sessionId, workspaceId? } + x-theme-soft-csrf header
 *
 * The workspace is resolved on the host from the session id through the
 * workspace registry; client-supplied paths are never trusted. No agent
 * tools, no prompt sections, no network calls, no file contents.
 *
 * Target: DSH 0.3.0-rc.1.
 */
import { randomBytes, timingSafeEqual } from 'node:crypto'
import { collectEnvironment, ENVIRONMENT_VERSION } from './environment.js'

export const name = 'theme-soft'
export const inject = []

function sendJson(res, status, value) {
  res.writeHead(status, {
    'cache-control': 'no-store',
    'content-type': 'application/json; charset=utf-8',
    'referrer-policy': 'no-referrer',
    'x-content-type-options': 'nosniff',
  }).end(JSON.stringify(value))
}

function readJsonBody(req, limit = 16384) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
      if (body.length > limit) reject(new Error('Request body too large'))
    })
    req.on('end', () => {
      if (!body) return resolve({})
      try {
        const value = JSON.parse(body)
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
          return reject(new Error('JSON body must be an object.'))
        }
        resolve(value)
      } catch (error) {
        reject(error)
      }
    })
    req.on('error', reject)
  })
}

function originOk(req) {
  const origin = req.headers?.origin
  if (!origin) return true
  try {
    return new URL(origin).host === req.headers?.host
  } catch {
    return false
  }
}

export function createEnvironmentHandler(registry) {
  const csrf = randomBytes(24).toString('base64url')
  const checkCsrf = (value) => typeof value === 'string'
    && value.length === csrf.length
    && timingSafeEqual(Buffer.from(value), Buffer.from(csrf))

  return async function handle(req, res) {
    const url = new URL(req.url || '/', 'http://localhost')
    try {
      if (req.method === 'GET' && url.pathname === '/theme-soft/api/bootstrap') {
        return sendJson(res, 200, { ok: true, csrf, version: ENVIRONMENT_VERSION })
      }
      if (req.method !== 'POST' || url.pathname !== '/theme-soft/api/environment') {
        return sendJson(res, 404, { ok: false, error: 'Route not found.' })
      }
      if (!originOk(req)) {
        return sendJson(res, 403, { ok: false, error: 'Origin mismatch.', code: 'origin' })
      }
      if (!checkCsrf(req.headers?.['x-theme-soft-csrf'])) {
        return sendJson(res, 403, { ok: false, error: 'Invalid CSRF token.', code: 'csrf' })
      }
      const body = await readJsonBody(req)
      const sessionId = typeof body.sessionId === 'string' ? body.sessionId.slice(0, 200) : ''
      const workspaceId = typeof body.workspaceId === 'string' ? body.workspaceId.slice(0, 200) : ''

      const workspaces = registry.list().map((workspace) => ({
        id: String(workspace.id),
        title: String(workspace.title),
        path: String(workspace.path),
        sessionIds: [...(workspace.sessionIds || [])].map(String),
      }))
      // Prefer the workspace that owns this session; fall back to an
      // explicitly named registered workspace. Never a raw path.
      const workspace = workspaces.find((w) => sessionId && w.sessionIds.includes(sessionId))
        || workspaces.find((w) => workspaceId && w.id === workspaceId)
      if (!workspace) {
        return sendJson(res, 200, {
          ok: true,
          environment: {
            version: ENVIRONMENT_VERSION,
            workspace: null,
            git: { isRepo: false },
            instructions: [],
            memory: [],
          },
        })
      }
      const environment = await collectEnvironment(workspace)
      return sendJson(res, 200, { ok: true, environment })
    } catch (error) {
      return sendJson(res, 400, { ok: false, error: String(error?.message || error) })
    }
  }
}

export function apply(ctx) {
  // Optional: a headless profile without a web server still loads the
  // theme; the Environment routes register only where they can serve.
  ctx.inject(['webServer', 'workspaceRegistry'], (scope) => {
    const handle = createEnvironmentHandler(scope.workspaceRegistry)
    for (const routePath of ['/theme-soft/api/bootstrap', '/theme-soft/api/environment']) {
      scope.effect(
        () => scope.webServer.register({ kind: 'exact', path: routePath, auth: 'required', handler: handle }),
        `theme-soft:${routePath}`,
      )
    }
  })
}
