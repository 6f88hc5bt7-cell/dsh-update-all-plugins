# One-click plugin updates for DeepSeek Harness

[中文](#中文) | [English](#english)

## 中文

一个给 DeepSeek Harness 用的「一键更新所有插件」插件。

### 功能

- **插件页 →「一键更新」页签**：检查所有已安装的第三方插件是否有兼容当前 DSH 的新版本，然后逐个更新，显示进度与逐项结果。
- **Agent 工具 `update_all_plugins`**：`action: "check"` 只检查更新；`action: "update"` 执行全部更新。
- **斜杠命令**：`/update-all-plugins` 检查更新；`/update-all-plugins update` 执行全部更新。

三个入口共用同一套 Host 实现，结果与规则一致。

### 兼容性

适配 DSH `0.4.0-rc.2`（`engines.dsh` 为 `^0.4.0-rc.2`）。已在运行中的 DSH `0.4.0-rc.2` 上验证 Host 工具与 Web 页签能正常加载。

### 安装

在 DeepSeek Harness 的 **插件 → 添加插件** 中选择本仓库目录，或用插件管理器以本地路径安装：

```text
dsh plugin add <本仓库绝对路径>
```

安装后刷新 Web 界面，打开 **插件 → 一键更新** 即可使用。

### 更新范围

只处理满足以下条件的插件包：

- 从 npm 仓库以包名安装（非 `file:` / `link:` 本地路径，非 Git 固定提交）
- 可卸载、非官方/随 DSH 附带的 bundle
- 有兼容当前 DSH 版本、非预发布、未废弃的更新版本

DSH 本身、官方内置插件、本地路径链接和 Git 副本不会被改动。单个插件更新失败不会中断其余插件。

### 安全边界

- 浏览器提交的版本清单不会被信任：Host 在互斥锁内重新向仓库检查，只安装刚刚确认的兼容版本。
- Agent 触发的 `update` 动作需要 DSH `danger-full-access` 权限或本次调用的批准；插件安装脚本可能还需要单独批准。
- 更新会改变当前 profile，可能重载或重启插件；页面会显示进度，并在结束后保留结果。

### 本项目结构

| 文件 | 说明 |
| --- | --- |
| `index.js` | Host 半：检查/更新逻辑、认证 `/api` 路由、Agent 工具、斜杠命令 |
| `client.js` | Client 半：`plugins.tab` 页签 UI |
| `cordis.patch.yml` | bundle 插件行声明 |
| `locale/` | 插件商店展示用的标题与描述 |
| `icon.svg` | 插件图标 |

## English

One-click updates for every installed third-party DeepSeek Harness plugin.

### Features

- **Plugins page → "One-click update" tab**: checks installed third-party plugins for newer versions compatible with the running DSH, updates them one by one, and shows progress and per-package results.
- **Agent tool `update_all_plugins`**: `action: "check"` lists available updates; `action: "update"` installs all of them.
- **Slash command**: `/update-all-plugins` checks; `/update-all-plugins update` updates.

All three callers share one Host implementation.

### Compatibility

Adapted for DSH `0.4.0-rc.2` (`engines.dsh` is `^0.4.0-rc.2`). Verified to load on a running DSH `0.4.0-rc.2` for both the Host tool and the Web tab.

### Install

In DeepSeek Harness, open **Plugins → Add plugin** and select this repository directory, or install it as a local path bundle:

```text
dsh plugin add <absolute path to this repository>
```

Then refresh the Web UI and open **Plugins → One-click update**.

### Scope

Only profile dependencies installed from a registry under their own name that are removable, non-official, and have a compatible, non-deprecated, non-prerelease newer version are updated. DSH itself, shipped bundles, local path links, and git-pinned copies are never touched. A failed package does not stop the remaining ones.

### Safety

- The browser never picks package versions: the Host rechecks the registry inside its exclusive update operation and only installs freshly confirmed compatible versions.
- Agent-triggered `update` requires DSH `danger-full-access` or per-call approval. Package install scripts may need their own approval.
- Updates change the current profile and may reload or restart plugins; the page shows progress and keeps the result when the run finishes.

### License

MIT
