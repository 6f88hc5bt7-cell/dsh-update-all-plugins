window.__ModuleLoader__.load({
  id: 'dsh-update-all-plugins',
  factory(require) {
    var module = { exports: {} }
    var exports = module.exports
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useMemo, useRef, useState } = React

    const NS = 'updateAllPlugins'
    const ROUTE = '/api/update-all-plugins/state'

    const dictionaries = {
      en: {
        tab: 'One-click update',
        heading: 'One-click plugin updates',
        intro: 'Checks every installed third-party plugin for newer versions compatible with this DSH, then updates them one by one.',
        check: 'Check for updates',
        checkAgain: 'Check again',
        updateAll: 'Update all',
        updating: 'Updating…',
        checking: 'Checking for updates…',
        checkedAt: 'Last checked: {time}',
        available: '{count} update(s) available',
        allLatest: 'All installed plugins are up to date.',
        none: 'No third-party registry plugins were found in this profile.',
        firstRun: 'Check for updates to see which installed plugins can be updated.',
        latest: 'Latest',
        statusLatest: 'Up to date',
        statusAvailable: 'Update available',
        statusBlocked: 'Newer versions are not compatible with this DSH',
        statusFailed: 'Check failed',
        statusPending: 'Waiting',
        statusRunning: 'Updating',
        statusUpdated: 'Updated',
        statusCancelled: 'Cancelled',
        statusError: 'Update failed',
        restartRequired: 'Restart required to apply this update.',
        failureBuildBlocked: 'Install scripts need approval. Review and approve them in the Plugins page.',
        failureIncompatible: 'The target version is not compatible with this DSH.',
        failureNetwork: 'The package registry could not be reached.',
        failureRestore: 'The update and restoration both failed. Check the plugin manager before retrying.',
        buildApprovalNext: 'Approve the requested install scripts in the Plugins page, then run Update all again. This can include all remaining eligible plugins.',
        noPackagesSummary: 'No eligible third-party registry plugins were found.',
        noCompatibleSummary: 'No compatible updates are available.',
        checkIssues: '{failed} check(s) failed; {blocked} plugin(s) have no compatible release.',
        checkedCount: 'Checked {count} installed plugin(s).',
        refreshAfterUpdateFailed: 'Updates finished, but the final version check failed. Check again to verify the installed versions.',
        summary: 'Updated {updated} of {total}.',
        summaryFailed: 'Updated {updated} of {total}; {failed} failed.',
        summaryCancelled: 'Updated {updated} of {total}; {cancelled} cancelled.',
        reason: 'Reason',
        network: 'The registry could not be reached.',
        noUpdates: 'Nothing to update.',
        checkingCount: 'Checking {current} of {total}…',
        updatingProgress: 'Updating {done} of {total}…',
        starting: 'Starting update…',
        checkAgainHint: 'Check again to see the latest versions.',
        close: 'Dismiss',
        errorTitle: 'Something went wrong',
        resultTitle: 'Update result',
      },
      zh: {
        tab: '一键更新',
        heading: '插件一键更新',
        intro: '检查所有已安装的第三方插件是否有兼容当前 DSH 的新版本，然后逐个更新。',
        check: '检查更新',
        checkAgain: '重新检查',
        updateAll: '全部更新',
        updating: '正在更新…',
        checking: '正在检查更新…',
        checkedAt: '上次检查：{time}',
        available: '有 {count} 个更新可用',
        allLatest: '所有已安装插件都是最新版本。',
        none: '当前配置中没有找到第三方仓库插件。',
        firstRun: '点击「检查更新」查看哪些已安装插件有新版本。',
        latest: '最新',
        statusLatest: '已是最新',
        statusAvailable: '有可用更新',
        statusBlocked: '新版本与当前 DSH 不兼容',
        statusFailed: '检查失败',
        statusPending: '等待中',
        statusRunning: '更新中',
        statusUpdated: '已更新',
        statusCancelled: '已取消',
        statusError: '更新失败',
        restartRequired: '需要重启才能应用此更新。',
        failureBuildBlocked: '安装脚本需要授权。请在插件页查看并批准。',
        failureIncompatible: '目标版本与当前 DSH 不兼容。',
        failureNetwork: '无法访问插件仓库。',
        failureRestore: '更新和恢复旧版本都失败了。请先检查插件管理器状态，再重试。',
        buildApprovalNext: '请在插件页批准所需的安装脚本，再运行「全部更新」；这会继续处理其余符合条件的插件。',
        noPackagesSummary: '没有找到可检查的第三方仓库插件。',
        noCompatibleSummary: '没有兼容当前 DSH 的可用更新。',
        checkIssues: '{failed} 个检查失败；{blocked} 个插件没有兼容的新版本。',
        checkedCount: '已检查 {count} 个已安装插件。',
        refreshAfterUpdateFailed: '更新已结束，但最终版本检查失败。请重新检查以确认已安装版本。',
        summary: '已更新 {updated} 个，共 {total} 个。',
        summaryFailed: '已更新 {updated} 个，共 {total} 个；{failed} 个失败。',
        summaryCancelled: '已更新 {updated} 个，共 {total} 个；{cancelled} 个取消。',
        reason: '原因',
        network: '无法访问仓库。',
        noUpdates: '没有需要更新的插件。',
        checkingCount: '正在检查第 {current} 个，共 {total} 个…',
        updatingProgress: '正在更新第 {done} 个，共 {total} 个…',
        starting: '正在开始更新…',
        checkAgainHint: '重新检查以查看最新版本。',
        close: '关闭',
        errorTitle: '出错了',
        resultTitle: '更新结果',
      },
      ja: {
        tab: 'ワンクリック更新',
        heading: 'プラグインの一括更新',
        intro: 'インストール済みのサードパーティ製プラグインに、この DSH と互換性のある新しいバージョンがあるか確認し、順番に更新します。',
        check: '更新を確認',
        checkAgain: '再確認',
        updateAll: 'すべて更新',
        updating: '更新中…',
        checking: '更新を確認中…',
        checkedAt: '最終確認：{time}',
        available: '{count} 件の更新が利用可能',
        allLatest: 'インストール済みのプラグインはすべて最新です。',
        none: 'このプロファイルにはサードパーティ製のレジストリプラグインが見つかりません。',
        firstRun: '更新を確認すると、更新可能なプラグインが一覧表示されます。',
        latest: '最新',
        statusLatest: '最新です',
        statusAvailable: '更新が利用可能',
        statusBlocked: '新しいバージョンはこの DSH と互換性がありません',
        statusFailed: '確認に失敗しました',
        statusPending: '待機中',
        statusRunning: '更新中',
        statusUpdated: '更新済み',
        statusCancelled: 'キャンセル済み',
        statusError: '更新に失敗しました',
        restartRequired: '適用するには再起動が必要です。',
        failureBuildBlocked: 'インストールスクリプトの承認が必要です。Plugins ページで確認・承認してください。',
        failureIncompatible: '対象バージョンはこの DSH と互換性がありません。',
        failureNetwork: 'パッケージレジストリに接続できませんでした。',
        failureRestore: '更新と旧バージョンへの復元の両方に失敗しました。再試行前にプラグインマネージャーを確認してください。',
        buildApprovalNext: 'Plugins ページで必要なインストールスクリプトを承認し、Update all を再実行してください。残りの対象プラグインも更新されます。',
        noPackagesSummary: '対象となるサードパーティ製レジストリプラグインが見つかりません。',
        noCompatibleSummary: 'この DSH と互換性のある更新はありません。',
        checkIssues: '{failed} 件の確認に失敗し、{blocked} 件に互換性のある新バージョンがありません。',
        checkedCount: 'インストール済みプラグインを {count} 件確認しました。',
        refreshAfterUpdateFailed: '更新は完了しましたが、最終バージョン確認に失敗しました。再確認してインストール済みのバージョンを確認してください。',
        summary: '{total} 件中 {updated} 件を更新しました。',
        summaryFailed: '{total} 件中 {updated} 件を更新、{failed} 件が失敗しました。',
        summaryCancelled: '{total} 件中 {updated} 件を更新、{cancelled} 件がキャンセルされました。',
        reason: '理由',
        network: 'レジストリに接続できませんでした。',
        noUpdates: '更新するものはありません。',
        checkingCount: '{total} 件中 {current} 件を確認中…',
        updatingProgress: '{total} 件中 {done} 件を更新中…',
        starting: '更新を開始しています…',
        checkAgainHint: '再確認して最新バージョンを確認してください。',
        close: '閉じる',
        errorTitle: '問題が発生しました',
        resultTitle: '更新結果',
      },
    }

    const styles = [
      '.uap-root{display:flex;flex-direction:column;gap:24px;box-sizing:border-box;width:100%;padding:20px var(--plugin-market-inset,20px) 48px;color:var(--dsw-alias-label-primary)}',
      '.uap-header{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:16px}',
      '.uap-heading{margin:0;font-size:16px;line-height:24px;font-weight:500}',
      '.uap-intro{margin:6px 0 0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary);max-width:640px}',
      '.uap-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
      '.uap-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:none;border-radius:var(--dsw-radius-sm);cursor:pointer;font-family:inherit;font-size:12px;line-height:18px;height:28px;padding:0 10px;color:var(--dsw-alias-label-primary);background:transparent}',
      '.uap-btn:disabled{cursor:not-allowed;opacity:.4}',
      '.uap-btn-primary{background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground)}',
      '.uap-btn-outline{border:0.5px solid transparent;box-shadow:inset 0 0 0 var(--dsh-hairline-width,.5px) var(--dsw-alias-border-l3)}',
      '.uap-btn:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}',
      '.uap-btn-icon{display:inline-flex;width:14px;height:14px;align-items:center;justify-content:center;flex:none}',
      '@media(hover:hover){.uap-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover)}.uap-btn-outline:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}',
      '.uap-btn:active:not(:disabled){background:var(--dsw-alias-interactive-bg-active)}',
      '.uap-spin{animation:uap-rotate 1.5s linear infinite}',
      '@keyframes uap-rotate{to{transform:rotate(360deg)}}',
      '.uap-panel{display:flex;flex-direction:column;overflow:hidden;border:0.5px solid var(--dsw-alias-settings-card-stroke);border-radius:var(--dsw-radius-xl);background:var(--dsw-alias-settings-card-fill)}',
      '.uap-summary{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 16px;border-bottom:0.5px solid var(--dsw-alias-border-l2)}',
      '.uap-summary:last-child{border-bottom:0}',
      '.uap-summary-title{margin:0;font-size:14px;line-height:20px;font-weight:500}',
      '.uap-summary-note{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.uap-list{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}',
      '.uap-row{display:grid;grid-template-columns:minmax(0,1fr) max-content max-content;align-items:center;gap:16px;padding:12px 16px;border-bottom:0.5px solid var(--dsw-alias-border-l2)}',
      '.uap-row:last-child{border-bottom:0}',
      '.uap-row-main{display:flex;flex-direction:column;gap:2px;min-width:0}',
      '.uap-row-title{font-size:13px;line-height:20px;font-weight:500;overflow-wrap:anywhere}',
      '.uap-row-sub{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}',
      '.uap-row-versions{font-family:var(--ds-font-family-code,var(--dsw-font-mono,monospace));font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);white-space:nowrap}',
      '.uap-tag{display:inline-flex;align-items:center;border-radius:999px;padding:1px 8px;font-size:11px;line-height:17px;font-weight:500;white-space:nowrap}',
      '.uap-tag[data-tone="success"]{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);color:var(--dsw-alias-state-success-primary)}',
      '.uap-tag[data-tone="info"]{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent);color:var(--dsw-alias-state-business-primary)}',
      '.uap-tag[data-tone="warning"]{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 12%,transparent);color:var(--dsw-alias-state-warn-primary)}',
      '.uap-tag[data-tone="danger"]{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent);color:var(--dsw-alias-state-error-primary)}',
      '.uap-tag[data-tone="neutral"]{background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-secondary)}',
      '.uap-progress{display:flex;flex-direction:column;gap:8px;padding:12px 16px;border-bottom:0.5px solid var(--dsw-alias-border-l2)}',
      '.uap-progress:last-child{border-bottom:0}',
      '.uap-progress-label{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.uap-track{position:relative;height:4px;overflow:hidden;border-radius:999px;background:var(--dsw-alias-bg-skeleton,var(--dsw-alias-border-l2))}',
      '.uap-fill{height:100%;border-radius:999px;background:var(--dsw-alias-brand-primary);transition:width .2s ease}',
      '.uap-fill-indeterminate{width:40%;animation:uap-slide 1.4s ease-in-out infinite}',
      '@keyframes uap-slide{0%{transform:translateX(-120%)}100%{transform:translateX(320%)}}',
      '@media(prefers-reduced-motion:reduce){.uap-spin,.uap-fill-indeterminate{animation:none}.uap-fill-indeterminate{width:100%}}',
      '.uap-empty{margin:0;padding:20px 16px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-tertiary)}',
      '.uap-alert{display:flex;align-items:flex-start;gap:8px;padding:12px 14px;border:0.5px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-interactive-bg-hover-danger,color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent));font-size:13px;line-height:20px}',
      '.uap-alert button{margin-inline-start:auto;flex:none}',
      '.uap-reason{font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary);overflow-wrap:anywhere}',
      '@media(max-width:767px){.uap-root{padding:20px var(--plugin-market-inset,20px) 48px}.uap-row{grid-template-columns:minmax(0,1fr) max-content}.uap-row-versions{display:block;grid-column:1/-1;order:3}}',
    ].join('\n')

    function IconRefresh({ spinning }) {
      return h('svg', {
        viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round',
        className: spinning ? 'uap-spin' : undefined, 'aria-hidden': true,
      },
        h('path', { d: 'M13.5 8A5.5 5.5 0 1 1 11.9 4.1' }),
        h('path', { d: 'M13.5 1.8v2.9h-2.9' }),
      )
    }

    function IconUpdate({ spinning }) {
      return h('svg', {
        viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round',
        className: spinning ? 'uap-spin' : undefined, 'aria-hidden': true,
      },
        h('path', { d: 'M8 2.5v8.2' }),
        h('path', { d: 'M4.7 7.4 8 10.7l3.3-3.3' }),
        h('path', { d: 'M2.5 13.5h11' }),
      )
    }

    function formatTime(iso) {
      if (typeof iso !== 'string' || iso === '') return ''
      const date = new Date(iso)
      if (Number.isNaN(date.getTime())) return ''
      const pad = value => String(value).padStart(2, '0')
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
    }

    function checkTagTone(entry) {
      switch (entry.status) {
        case 'latest': return 'success'
        case 'available': return 'info'
        case 'blocked': return 'warning'
        case 'failed': return 'danger'
        default: return 'neutral'
      }
    }

    function resultTagTone(result) {
      switch (result.status) {
        case 'updated': return 'success'
        case 'failed': return 'danger'
        case 'cancelled': return 'warning'
        default: return 'neutral'
      }
    }

    function statusText(entry, t) {
      switch (entry.status) {
        case 'latest': return t('statusLatest')
        case 'available': return t('statusAvailable')
        case 'blocked': return t('statusBlocked')
        case 'failed': return entry.problem === 'network' ? t('network') : t('statusFailed')
        default: return String(entry.status)
      }
    }

    function resultStatusText(result, t) {
      switch (result.status) {
        case 'pending': return t('statusPending')
        case 'running': return t('statusRunning')
        case 'updated': return t('statusUpdated')
        case 'cancelled': return t('statusCancelled')
        case 'failed': return t('statusError')
        default: return String(result.status)
      }
    }

    /** Resolve the Host URL under the UI's mount prefix; dshmarket uses the same rule. */
    function apiPath(path) {
      if (typeof document === 'undefined') return path
      const relative = path.replace(/^\/+/, '')
      const url = new URL(relative, document.baseURI)
      return `${url.pathname}${url.search}`
    }

    /** Fetch one operation from the authenticated Host route. */
    async function requestState(path, init) {
      const response = await fetch(apiPath(path), {
        credentials: 'same-origin',
        cache: 'no-store',
        ...(init?.body === undefined ? {} : { headers: { 'content-type': 'application/json' } }),
        ...init,
      })
      const body = await response.json().catch(() => null)
      if (!response.ok || body === null || body.ok !== true) {
        const reason = body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`
        throw new Error(reason)
      }
      return body
    }

    function UpdateAllTab({ t, locale }) {
      const [state, setState] = useState({ phase: 'idle' })

      const [check, setCheck] = useState(null)
      const [busy, setBusy] = useState(false)
      const [error, setError] = useState(null)
      const [dismissedFailure, setDismissedFailure] = useState(null)
      const alive = useRef(true)
      const pollTimer = useRef(null)
      const pollInFlight = useRef(false)

      const language = useCallback(() => {
        try {
          const snapshot = locale?.getSnapshot?.()
          if (snapshot !== null && typeof snapshot === 'object' && typeof snapshot.active === 'string') return snapshot.active
        } catch {}
        return typeof document !== 'undefined' && document.documentElement.lang !== '' ? document.documentElement.lang : 'en'
      }, [locale])

      const stopPolling = useCallback(() => {
        if (pollTimer.current !== null) {
          clearTimeout(pollTimer.current)
          pollTimer.current = null
        }
      }, [])

      const applyState = useCallback((next) => {
        if (!alive.current || next === null || typeof next !== 'object') return
        setState(next)
        if (next.check !== null && typeof next.check === 'object' && Array.isArray(next.check.entries)) setCheck(next.check)
        else if (next.phase === 'checked' && next.check !== null && typeof next.check === 'object') setCheck(next.check)
        if (next.phase === 'checking' || next.phase === 'updating') setBusy(true)
        else setBusy(false)
      }, [])

      const poll = useCallback(async function pollOnce() {
        if (!alive.current) return
        if (pollInFlight.current) return
        pollInFlight.current = true
        pollTimer.current = null
        try {
          const body = await requestState(ROUTE, { method: 'GET' })
          applyState(body.state)
          if (alive.current && body.state !== null && (body.state.phase === 'updating' || body.state.phase === 'checking')) {
            pollTimer.current = setTimeout(() => { void pollOnce() }, 700)
          } else if (alive.current) {
            // Agent-tool and slash-command runs can start after this tab mounts.
            // A low-frequency watcher discovers them without a noisy idle poll.
            pollTimer.current = setTimeout(() => { void pollOnce() }, 2500)
          }
        } catch (reason) {
          if (alive.current) {
            setError(String(reason?.message ?? reason))
            pollTimer.current = setTimeout(() => { void pollOnce() }, 5000)
          }
        } finally {
          pollInFlight.current = false
        }
      }, [applyState])

      useEffect(() => {
        alive.current = true
        void poll()
        return () => {
          alive.current = false
          stopPolling()
        }
      }, [poll, stopPolling])

      // Once a run finishes, fold its results into the checked list so the
      // page shows what actually installed rather than the pre-run versions.
      useEffect(() => {
        if (state.phase !== 'done' || !Array.isArray(state.results)) return
        setCheck(prev => {
          if (prev === null || !Array.isArray(prev.entries)) return prev
          const byName = new Map(state.results.map(result => [result.name, result]))
          let changed = false
          const entries = prev.entries.map(entry => {
            const result = byName.get(entry.name)
            if (result === undefined || result.status !== 'updated') return entry
            changed = true
            return { ...entry, installed: result.to, status: 'latest' }
          })
          if (!changed) return prev
          return { ...prev, entries, available: entries.filter(entry => entry.status === 'available').length }
        })
      }, [state])

      const onCheck = useCallback(async () => {
        if (busy) return
        stopPolling()
        setError(null)
        setDismissedFailure(null)
        setBusy(true)
        setState({ phase: 'checking', current: 0, total: 0 })
        void poll()
        try {
          const query = `?language=${encodeURIComponent(language())}`
          const body = await requestState(ROUTE + query, {
            method: 'POST',
            body: JSON.stringify({ action: 'check' }),
          })
          if (!alive.current) return
          setCheck(body.check)
          setState({ phase: 'checked', check: body.check })
          setBusy(false)
        } catch (reason) {
          if (!alive.current) return
          const message = String(reason?.message ?? reason)
          setBusy(false)
          setError(message)
          setState({ phase: 'failed', reason: message })
        }
      }, [busy, poll, language, stopPolling])

      const onUpdateAll = useCallback(async () => {
        if (busy || check === null) return
        stopPolling()
        setError(null)
        setDismissedFailure(null)
        setBusy(true)
        setState({ phase: 'updating', total: 0, done: 0, results: [] })
        try {
          await requestState(ROUTE, {
            method: 'POST',
            // Host re-checks under its exclusive lock; do not trust a stale or
            // client-edited version list as an update target.
            body: JSON.stringify({ action: 'update' }),
          })
          void poll()
        } catch (reason) {
          if (!alive.current) return
          const message = String(reason?.message ?? reason)
          setBusy(false)
          setError(message)
          setState({ phase: 'failed', reason: message })
        }
      }, [busy, check, poll, stopPolling])

      const entries = useMemo(() => Array.isArray(check?.entries) ? check.entries : [], [check])
      const results = useMemo(() => Array.isArray(state?.results) ? state.results : [], [state])
      const availableCount = check?.available ?? 0
      const isChecking = state.phase === 'checking'
      const isUpdating = state.phase === 'updating'
      const hasCheck = check !== null
      const checkedAt = formatTime(check?.checkedAt)
      const alertText = error
        ?? (state.phase === 'failed' && state.reason !== dismissedFailure && typeof state.reason === 'string' ? state.reason : null)
        ?? (state.phase === 'done' && typeof state.checkRefreshError === 'string'
          && dismissedFailure !== `refresh:${state.checkRefreshError}` ? t('refreshAfterUpdateFailed') : null)

      const dismissAlert = useCallback(() => {
        setError(null)
        if (state.phase === 'failed') setDismissedFailure(state.reason ?? null)
        else if (state.phase === 'done' && typeof state.checkRefreshError === 'string') {
          setDismissedFailure(`refresh:${state.checkRefreshError}`)
        }
      }, [state.phase, state.reason, state.checkRefreshError])

      const resultReasonText = useCallback((result) => {
        if (result.restoreFailed) return t('failureRestore')
        if (result.failureKind === 'build-blocked') return `${t('failureBuildBlocked')} ${t('buildApprovalNext')}`
        if (result.reason === 'incompatible-version') return t('failureIncompatible')
        if (result.failureKind === 'network' || result.failureKind === 'timeout') return t('failureNetwork')
        return typeof result.reason === 'string' && result.reason !== '' ? result.reason : undefined
      }, [t])

      const progress = useMemo(() => {
        if (state.phase === 'checking') {
          const total = state.total ?? 0
          if (total === 0) return { label: t('checking'), percent: null }
          return {
            label: t('checkingCount', { current: String(state.current ?? 0), total: String(total) }),
            percent: Math.round(((state.current ?? 0) / total) * 100),
          }
        }
        if (state.phase === 'updating') {
          const total = state.total ?? 0
          if (total === 0) return { label: t('starting'), percent: null }
          const done = state.done ?? 0
          return {
            label: t('updatingProgress', { done: String(done), total: String(total) }),
            percent: Math.round((done / total) * 100),
          }
        }
        return null
      }, [state, t])

      const summaryLine = useMemo(() => {
        if (state.phase === 'checked' && check !== null) {
          const entries = Array.isArray(check.entries) ? check.entries : []
          if (entries.length === 0) return t('noPackagesSummary')
          const failed = entries.filter(entry => entry.status === 'failed').length
          const blocked = entries.filter(entry => entry.status === 'blocked').length
          if (failed > 0 || blocked > 0) return t('checkIssues', { failed: String(failed), blocked: String(blocked) })
          if (check.available === 0 && entries.every(entry => entry.status === 'latest')) return t('allLatest')
          if (check.available === 0) return t('noCompatibleSummary')
          return t('checkedCount', { count: String(entries.length) })
        }
        if (state.phase !== 'done') return undefined
        const failed = state.failed ?? 0
        const cancelled = state.cancelled ?? 0
        if (failed > 0 && cancelled > 0) {
          return t('summaryFailed', { updated: String(state.updated ?? 0), total: String(state.total ?? 0), failed: String(failed) })
            + ' ' + t('summaryCancelled', { updated: String(state.updated ?? 0), total: String(state.total ?? 0), cancelled: String(cancelled) })
        }
        if (failed > 0) return t('summaryFailed', { updated: String(state.updated ?? 0), total: String(state.total ?? 0), failed: String(failed) })
        if (cancelled > 0) return t('summaryCancelled', { updated: String(state.updated ?? 0), total: String(state.total ?? 0), cancelled: String(cancelled) })
        return t('summary', { updated: String(state.updated ?? 0), total: String(state.total ?? 0) })
      }, [state, t])

      const checkHeading = useMemo(() => {
        if (!hasCheck) return t('firstRun')
        const checkedEntries = Array.isArray(check.entries) ? check.entries : []
        if (checkedEntries.length === 0) return t('noPackagesSummary')
        const failed = checkedEntries.filter(entry => entry.status === 'failed').length
        const blocked = checkedEntries.filter(entry => entry.status === 'blocked').length
        if (failed > 0 || blocked > 0) return t('checkIssues', { failed: String(failed), blocked: String(blocked) })
        if (availableCount > 0) return t('available', { count: String(availableCount) })
        if (checkedEntries.every(entry => entry.status === 'latest')) return t('allLatest')
        return t('noCompatibleSummary')
      }, [hasCheck, check, availableCount, t])

      const emptyCheckText = hasCheck
        ? (check?.entries?.length === 0 ? t('none') : t('noUpdates'))
        : isChecking
          ? t('checking')
          : state.phase === 'done' || state.phase === 'updating'
            ? t('checkAgainHint')
            : t('firstRun')

      return h('section', { className: 'uap-root', 'aria-busy': isChecking || isUpdating || undefined },
        h('style', null, styles),
        h('div', { className: 'uap-header' },
          h('div', null,
            h('h2', { className: 'uap-heading' }, t('heading')),
            h('p', { className: 'uap-intro' }, t('intro')),
          ),
          h('div', { className: 'uap-actions' },
            h('button', {
              type: 'button', className: 'uap-btn uap-btn-outline', disabled: busy,
              onClick: () => { void onCheck() },
            },
              h('span', { className: 'uap-btn-icon' }, h(IconRefresh, { spinning: isChecking })),
              h('span', null, hasCheck ? t('checkAgain') : t('check')),
            ),
            h('button', {
              type: 'button', className: 'uap-btn uap-btn-primary',
              disabled: busy || !hasCheck || availableCount === 0,
              onClick: () => { void onUpdateAll() },
            },
              h('span', { className: 'uap-btn-icon' }, h(IconUpdate, { spinning: isUpdating })),
              h('span', null, isUpdating ? t('updating') : t('updateAll')),
            ),
          ),
        ),
        alertText !== null && h('div', { className: 'uap-alert', role: 'alert' },
          h('span', null, `${t('errorTitle')}: ${alertText}`),
          h('button', { type: 'button', className: 'uap-btn uap-btn-outline', onClick: dismissAlert }, t('close')),
        ),
        progress !== null && h('div', { className: 'uap-panel' },
          h('div', { className: 'uap-progress' },
            h('div', { className: 'uap-progress-label', role: 'status', 'aria-live': 'polite' },
              h('span', null, progress.label),
              progress.percent !== null && h('span', null, `${String(progress.percent)}%`),
            ),
            h('div', { className: 'uap-track', role: 'progressbar', 'aria-label': progress.label,
              ...(progress.percent === null ? {} : { 'aria-valuenow': progress.percent, 'aria-valuemin': 0, 'aria-valuemax': 100 }) },
              progress.percent === null
                ? h('div', { className: 'uap-fill uap-fill-indeterminate' })
                : h('div', { className: 'uap-fill', style: { width: `${String(progress.percent)}%` } }),
            ),
          ),
        ),
        results.length > 0 && h('div', { className: 'uap-panel' },
          h('div', { className: 'uap-summary' },
            h('h3', { className: 'uap-summary-title' }, t('resultTitle')),
            summaryLine !== undefined && h('p', { className: 'uap-summary-note', role: 'status', 'aria-live': 'polite' }, summaryLine),
          ),
          h('ul', { className: 'uap-list' },
            results.map(result => h('li', { key: result.name, className: 'uap-row' },
              h('div', { className: 'uap-row-main' },
                h('span', { className: 'uap-row-title' }, result.title || result.name),
                h('span', { className: 'uap-row-sub' }, result.name),
                result.restartRequired && h('span', { className: 'uap-row-sub' }, t('restartRequired')),
                resultReasonText(result) !== undefined && h('span', { className: 'uap-reason' }, `${t('reason')}: ${resultReasonText(result)}`),
                Array.isArray(result.pendingBuilds) && result.pendingBuilds.length > 0 && h('span', { className: 'uap-row-sub' }, result.pendingBuilds.join(', ')),
              ),
              h('span', { className: 'uap-row-versions' }, `${result.from ?? ''} → ${result.to ?? ''}`),
              h('span', { className: 'uap-tag', 'data-tone': resultTagTone(result) }, resultStatusText(result, t)),
            )),
          ),
        ),
        h('div', { className: 'uap-panel' },
          hasCheck
            ? h(React.Fragment, null,
                h('div', { className: 'uap-summary' },
                  h('h3', { className: 'uap-summary-title' },
                    checkHeading,
                  ),
                  checkedAt !== '' && h('p', { className: 'uap-summary-note' }, t('checkedAt', { time: checkedAt })),
                ),
                entries.length === 0
                  ? h('p', { className: 'uap-empty' }, t('none'))
                  : h('ul', { className: 'uap-list' },
                      entries.map(entry => h('li', { key: entry.name, className: 'uap-row' },
                        h('div', { className: 'uap-row-main' },
                          h('span', { className: 'uap-row-title' }, entry.title || entry.name),
                          h('span', { className: 'uap-row-sub' }, entry.name),
                          entry.status === 'failed' && typeof entry.reason === 'string' && entry.reason !== '' && entry.problem !== 'network' && h('span', { className: 'uap-reason' }, `${t('reason')}: ${entry.reason}`),
                          entry.status === 'blocked' && entry.newest !== undefined && h('span', { className: 'uap-row-sub' }, `${t('latest')}: ${entry.newest}`),
                        ),
                        h('span', { className: 'uap-row-versions' }, entry.status === 'available' ? `${entry.installed ?? ''} → ${entry.latest ?? ''}` : (entry.installed ?? '')),
                        h('span', { className: 'uap-tag', 'data-tone': checkTagTone(entry) }, statusText(entry, t)),
                      )),
                    ),
              )
            : h('p', { className: 'uap-empty' }, emptyCheckText),
        ),
      )
    }

    function apply(ctx) {
      const t = ctx.locale.bind(NS)
      ctx.effect(() => ctx.locale.register(NS, dictionaries), 'update-all-plugins: dictionaries')
      ctx.slots.inject('plugins.tab', () => ctx.slots.register({
        name: 'plugins.tab',
        id: 'update-all-plugins',
        order: 0,
        label: () => t('tab'),
        locale: NS,
        inject: () => ({ locale: ctx.locale }),
      }, UpdateAllTab))
    }

    module.exports.apply = apply
    module.exports.inject = ['slots', 'locale']
    return module.exports
  },
})
