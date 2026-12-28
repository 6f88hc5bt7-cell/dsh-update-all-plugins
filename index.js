/**
 * Host half of dsh-update-all-plugins.
 *
 * One operation — check for newer versions of every installed third-party
 * profile bundle, then update each eligible one in turn — serves three callers:
 * the "One-click update" tab on the Plugins page (through an exact `/api`
 * Fetch route), the `update_all_plugins` agent tool, and the
 * `/update-all-plugins` slash command. All three call the same functions.
 */

/** Exact Fetch route the Plugins-page tab calls. */
const ROUTE_PATH = '/api/update-all-plugins/state'

/** How long a finished state snapshot is kept for the page to read. */
const SNAPSHOT_TTL_MS = 30 * 60 * 1000

/** A registry version that can replace the installed one. */
function installable(version) {
  return version !== null && typeof version === 'object'
    && version.bundle === true && version.incompatible === undefined
}

/** The newest listed version the Host may install: a non-deprecated, non-prerelease bundle that accepts this DSH. */
function updateCandidate(list) {
  if (list === null || typeof list !== 'object' || list.status !== 'listed') return undefined
  return list.versions.find(version => installable(version) && version.deprecated === undefined && !version.prerelease)
}

/** Whether a change result failed or was cancelled. */
function failedChange(change) {
  return change !== null && typeof change === 'object'
    && (change.application === 'failed' || change.application === 'cancelled')
}

/** Whether a bundle can be updated by this plugin. */
function updatable(bundle) {
  return bundle !== null && typeof bundle === 'object'
    && bundle.update === 'registry' && bundle.removable === true
    && bundle.availability === 'profile' && bundle.official !== true
    && bundle.readOnlyReason === undefined && typeof bundle.name === 'string'
}

/** The parts of a management error worth showing to a person. */
function summarizeError(error) {
  if (error === null || typeof error !== 'object') return undefined
  const code = typeof error.code === 'string' ? error.code : undefined
  const diagnostic = typeof error.diagnostic === 'string' ? error.diagnostic : undefined
  const kind = typeof error.kind === 'string' ? error.kind : undefined
  return { code, diagnostic, kind }
}

/** The title to show for a bundle, preferring the user's locale from its localized metadata. */
function bundleTitle(bundle, language) {
  const title = bundle?.meta?.title
  if (typeof title === 'string' && title !== '') return title
  if (title !== null && typeof title === 'object') {
    const lowered = typeof language === 'string' ? language.toLowerCase() : 'en'
    const exact = title[lowered]
    if (typeof exact === 'string' && exact !== '') return exact
    const prefix = lowered.split('-')[0]
    const byPrefix = prefix === undefined ? undefined : title[prefix]
    if (typeof byPrefix === 'string' && byPrefix !== '') return byPrefix
    if (typeof title.en === 'string' && title.en !== '') return title.en
  }
  return bundle.name
}

/** A single-line failure message from an unknown thrown value. */
function messageOf(error) {
  if (error instanceof Error) return error.message
  if (error !== null && typeof error === 'object' && typeof error.message === 'string') return error.message
  return String(error)
}

/**
 * Check every installed third-party registry bundle for a newer version.
 * Only read-only Host operations run here; nothing is changed.
 * @param {object} manager - the running `pluginManager` Host service.
 * @param {string} language - active UI language, for bundle titles.
 * @param {AbortSignal} [signal] - caller cancellation.
 * @param {(progress: { current: number, total: number }) => void} [onProgress] - check progress.
 */
async function checkForUpdates(manager, language, signal, onProgress) {
  const bundles = await manager.listBundles()
  const candidates = bundles.filter(updatable)
  const checked = []
  for (let index = 0; index < candidates.length; index += 1) {
    const bundle = candidates[index]
    onProgress?.({ current: index + 1, total: candidates.length })
    const entry = {
      name: bundle.name,
      title: bundleTitle(bundle, language),
      installed: bundle.version,
      status: 'checking',
    }
    checked.push(entry)
    if (signal?.aborted === true) {
      entry.status = 'failed'
      entry.reason = 'cancelled'
      continue
    }
    try {
      const list = await manager.listVersions(bundle.name, undefined, signal)
      if (list.status !== 'listed') {
        entry.status = 'failed'
        entry.problem = list.problem
        entry.reason = list.reason
        continue
      }
      entry.installed = list.installed
      const candidate = updateCandidate(list)
      if (candidate === undefined) {
        if (list.versions.length === 0) {
          entry.status = 'latest'
        } else {
          entry.status = 'blocked'
          entry.reason = 'no-installable-version'
          entry.newest = list.versions[0]?.version
        }
        continue
      }
      entry.status = 'available'
      entry.latest = candidate.version
      entry.publishedAt = candidate.publishedAt
      entry.registry = list.registry
    } catch (error) {
      entry.status = 'failed'
      entry.reason = messageOf(error)
    }
  }
  return {
    checkedAt: new Date().toISOString(),
    entries: checked,
    total: checked.length,
    available: checked.filter(entry => entry.status === 'available').length,
  }
}

/**
 * Update every eligible package from a completed check, one at a time.
 * A failed package never stops the remaining ones.
 * @param {object} manager - the running `pluginManager` Host service.
 * @param {object} check - result of `checkForUpdates`.
 * @param {(state: object) => void} [onProgress] - called with each progress snapshot.
 * @param {AbortSignal} [signal] - caller cancellation; stops before the next package.
 */
async function runUpdates(manager, check, onProgress, signal) {
  const candidates = check.entries.filter(entry => entry.status === 'available' && typeof entry.latest === 'string')
  const results = candidates.map(entry => ({
    name: entry.name,
    title: entry.title,
    from: entry.installed,
    to: entry.latest,
    registry: entry.registry,
    status: 'pending',
  }))
  const report = () => {
    onProgress?.({
      total: results.length,
      done: results.filter(result => result.status !== 'pending' && result.status !== 'running').length,
      results: results.map(result => ({ ...result })),
    })
  }
  report()
  for (const result of results) {
    if (signal?.aborted === true) {
      result.status = 'cancelled'
      report()
      continue
    }
    result.status = 'running'
    report()
    try {
      const options = result.registry === undefined ? undefined : { registry: result.registry }
      const outcome = await manager.updateBundle(result.name, result.to, options)
      const change = outcome?.result
      const succeeded = outcome?.step === 'install' && !failedChange(change)
      if (succeeded) {
        result.status = 'updated'
        result.restartRequired = change?.application === 'restart-required'
        if (change?.restartReason !== undefined) result.restartReason = change.restartReason
      } else {
        result.status = 'failed'
        const failure = summarizeError(change?.error)
        result.reason = failure?.code
          ?? change?.packageResult?.kind
          ?? (outcome?.restore !== undefined && failedChange(outcome.restore) ? 'restore-failed' : 'update-failed')
        result.failureKind = change?.packageResult?.kind
        if (Array.isArray(change?.pendingBuilds) && change.pendingBuilds.length > 0) {
          result.pendingBuilds = change.pendingBuilds.filter(name => typeof name === 'string').slice(0, 20)
        }
        if (outcome?.restore !== undefined && failedChange(outcome.restore)) {
          result.restoreFailed = true
          result.restoreError = summarizeError(outcome.restore.error)?.code ?? outcome.restore.packageResult?.kind ?? 'restore-failed'
        }
      }
    } catch (error) {
      result.status = 'failed'
      result.reason = messageOf(error)
    }
    report()
  }
  return {
    total: results.length,
    results,
    updated: results.filter(result => result.status === 'updated').length,
    failed: results.filter(result => result.status === 'failed').length,
    cancelled: results.filter(result => result.status === 'cancelled').length,
  }
}

/** A compact human-readable summary of a check or update run. */
function formatSummary(value) {
  if (value === null || typeof value !== 'object') return ''
  if (Array.isArray(value.results)) {
    const lines = value.results.map(result => `${result.name}: ${result.from} -> ${result.to} — ${result.status}${result.restartRequired ? ' (restart required)' : ''}${result.reason === undefined ? '' : ` (${result.reason})`}${Array.isArray(result.pendingBuilds) ? ` (build approval: ${result.pendingBuilds.join(', ')})` : ''}${result.restoreFailed ? ` (restore failed: ${result.restoreError})` : ''}`)
    return `Updated ${value.updated ?? 0} of ${value.total} package(s).${value.failed > 0 ? ` ${value.failed} failed.` : ''}${value.cancelled > 0 ? ` ${value.cancelled} cancelled.` : ''}${lines.length === 0 ? '' : `\n${lines.join('\n')}`}`
  }
  if (Array.isArray(value.entries)) {
    const lines = value.entries.map(entry => `${entry.name}: ${entry.installed}${entry.status === 'available' ? ` -> ${entry.latest}` : ` (${entry.status}${entry.reason === undefined ? '' : `: ${entry.reason}`})`}`)
    return `${value.available} update(s) available among ${value.total} installed package(s).${lines.length === 0 ? '' : `\n${lines.join('\n')}`}`
  }
  return ''
}

/**
 * Host plugin entry: provides the shared operations, HTTP route, agent tool and slash command.
 * @param {object} ctx - Cordis Host context.
 */
export function apply(ctx) {
  /** Last published state, read by the page and by the tool/command. */
  let snapshot = null
  let snapshotAt = 0
  /** Whether a check or update run currently holds the lock. */
  let busy = false

  /** Store one state snapshot for the page to poll, expiring old snapshots. */
  function publish(next) {
    snapshot = next
    snapshotAt = Date.now()
  }

  /** The current state the page reads, without changing anything. */
  function currentState() {
    if (snapshot !== null && Date.now() - snapshotAt > SNAPSHOT_TTL_MS) snapshot = null
    return snapshot ?? { phase: 'idle' }
  }

  /** Run a check under the busy lock, publishing progress snapshots. */
  async function runCheck(manager, language, signal) {
    publish({ phase: 'checking', current: 0, total: 0 })
    try {
      const check = await checkForUpdates(manager, language, signal, ({ current, total }) => {
        publish({ phase: 'checking', current, total })
      })
      publish({ phase: 'checked', check })
      return check
    } catch (error) {
      publish({ phase: 'failed', reason: messageOf(error) })
      throw error
    }
  }

  /** Run updates under the busy lock, publishing progress snapshots. */
  async function runUpdate(manager, check, signal, language = 'en') {
    publish({ phase: 'updating', total: 0, done: 0, results: [] })
    try {
      const result = await runUpdates(manager, check, (progress) => {
        publish({ phase: 'updating', ...progress })
      }, signal)
      let finalCheck = check
      let checkRefreshError
      try {
        finalCheck = await checkForUpdates(manager, language)
      } catch (error) {
        checkRefreshError = messageOf(error)
      }
      const completed = {
        ...result,
        check: finalCheck,
        ...(checkRefreshError === undefined ? {} : { checkRefreshError }),
      }
      publish({ phase: 'done', ...completed })
      return completed
    } catch (error) {
      publish({ phase: 'failed', reason: messageOf(error) })
      throw error
    }
  }

  /** Run one operation exclusively; returns undefined when another run holds the lock. */
  function exclusive(task) {
    if (busy) return undefined
    busy = true
    return task().finally(() => { busy = false })
  }

  const manager = () => ctx.get('pluginManager')

  /**
   * Ask for the same one-call dangerous-operation approval used by DSH tools.
   * The plugin manager runs outside workspace file confinement and package
   * installation can execute package scripts, so a restricted session must
   * not be allowed to update silently.
   */
  async function authorizeUpdate(scope, exec) {
    const session = exec.agent?.session
    const policy = scope.sandboxPolicy.resolve(session === undefined ? {} : { session })
    if (policy.mode === 'danger-full-access') return
    const approver = scope.get('approval')
    if (approver === undefined || exec.agent === undefined) {
      throw new Error('Updating plugins requires danger-full-access or an available approval channel.')
    }
    const justification = 'Update every eligible third-party plugin in the current DSH profile. This may execute package install scripts and reload or restart plugins.'
    const outcome = await approver.request({
      agent: exec.agent,
      toolName: 'update_all_plugins',
      callId: exec.callId,
      reason: `escalate sandbox to danger-full-access: ${justification}`,
      signal: exec.signal,
    })
    if (outcome !== 'allowed-once') {
      exec.signal.throwIfAborted()
      throw new Error(`Plugin update was not approved (${outcome}); no update was started.`)
    }
  }

  // The exact route is authenticated by Connection's /api bridge and only
  // answers the owner. It serves the shared operations to the Plugins-page tab.
  ctx.inject(['connection'], (scope) => {
    scope.effect(() => scope.connection.fetch.register({
      path: ROUTE_PATH,
      methods: ['GET', 'POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        const pm = manager()
        if (pm === undefined) return Response.json({ ok: false, error: 'plugin-manager-unavailable' }, { status: 503 })
        const url = new URL(request.url)
        const language = url.searchParams.get('language') ?? 'en'
        try {
          if (request.method === 'GET') {
            return Response.json({ ok: true, state: currentState() })
          }
          const body = await request.json().catch(() => null)
          const action = body !== null && typeof body === 'object' ? body.action : undefined
          if (action === 'check') {
            const task = exclusive(() => runCheck(pm, language, request.signal))
            if (task === undefined) return Response.json({ ok: false, error: 'already-running' }, { status: 409 })
            const check = await task
            return Response.json({ ok: true, check })
          }
          if (action === 'update') {
            // Never trust a client-supplied check/version list. Recheck under the
            // same exclusive lock, then update only the fresh compatible targets.
            const task = exclusive(async () => {
              const check = await runCheck(pm, language)
              return runUpdate(pm, check, undefined, language)
            })
            if (task === undefined) {
              return Response.json({ ok: false, error: 'already-running' }, { status: 409 })
            }
            // The run continues after this reply; its state is polled through GET.
            void task.catch(() => {})
            return Response.json({ ok: true, started: true })
          }
          return Response.json({ ok: false, error: 'unknown-action' }, { status: 400 })
        } catch (error) {
          return Response.json({ ok: false, error: messageOf(error) }, { status: 500 })
        }
      },
    }), 'update-all-plugins: state route')
  })

  // The agent tool calls the same operations, so the model and the page agree.
  ctx.inject(['tools', 'sandboxPolicy'], (scope) => {
    scope.effect(() => scope.tools.register({
      name: 'update_all_plugins',
      description: 'Check every installed third-party DSH plugin for newer compatible versions, or update them all. Updating changes the current profile and may restart or reload plugins, so it requires danger-full-access permission or approval for this call. Only registry-installed, removable, non-official bundles are considered; DSH itself, shipped bundles, local path links and git-pinned copies are never touched. Use action "check" to list available updates without changing anything, or "update" to install each available update in turn. The result reports each package with its old and new version and whether it succeeded.',
      parameters: {
        type: 'object',
        properties: {
          action: {
            type: 'string',
            enum: ['check', 'update'],
            description: 'check reads available updates; update installs every available update, one package at a time.',
          },
        },
        required: ['action'],
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          additionalProperties: true,
        },
        render(_args, value) {
          return [{ type: 'text', text: formatSummary(value) || JSON.stringify(value) }]
        },
      },
      async execute(args, exec) {
        const pm = manager()
        if (pm === undefined) return { ok: false, error: 'plugin-manager-unavailable' }
        if (args?.action === 'check') {
          const task = exclusive(() => runCheck(pm, 'en', exec?.signal))
          if (task === undefined) return { ok: false, error: 'already-running' }
          const check = await task
          return { ok: true, ...check }
        }
        if (args?.action === 'update') {
          const task = exclusive(async () => {
            await authorizeUpdate(scope, exec)
            exec.signal.throwIfAborted()
            const check = await runCheck(pm, 'en', exec?.signal)
            return runUpdate(pm, check, exec?.signal)
          })
          if (task === undefined) return { ok: false, error: 'already-running' }
          const result = await task
          return { ok: true, ...result }
        }
        return { ok: false, error: 'unknown-action' }
      },
    }), 'update-all-plugins: tool')
  })

  // A slash command for people who prefer typing it.
  ctx.inject(['commands'], (scope) => {
    scope.effect(() => scope.commands.register({
      name: 'update-all-plugins',
      description: 'Check installed third-party DSH plugins for updates, or update them all with the word "update".',
      input: { hint: 'update (optional; omit to only check)' },
      async handler(invocation) {
        const pm = manager()
        if (pm === undefined) return { kind: 'error', text: 'plugin-manager-unavailable' }
        if (invocation?.rawInput?.trim().toLowerCase() === 'update') {
          const task = exclusive(async () => {
            const check = await runCheck(pm, 'en', invocation?.signal)
            return runUpdate(pm, check, invocation?.signal)
          })
          if (task === undefined) return { kind: 'error', text: 'already-running' }
          try {
            const result = await task
            return { kind: result.failed > 0 || result.cancelled > 0 ? 'error' : 'success', text: formatSummary(result) }
          } catch (error) {
            return { kind: 'error', text: messageOf(error) }
          }
        }
        const task = exclusive(() => runCheck(pm, 'en', invocation?.signal))
        if (task === undefined) return { kind: 'error', text: 'already-running' }
        try {
          return { kind: 'success', text: formatSummary(await task) }
        } catch (error) {
          return { kind: 'error', text: messageOf(error) }
        }
      },
    }), 'update-all-plugins: command')
  })
}
