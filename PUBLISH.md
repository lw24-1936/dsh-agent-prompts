# 发布与市场提交记录

## 当前状态（2026-12-29）

| 项 | 状态 | 说明 |
|---|---|---|
| 插件代码 / 文档 | ✅ 0.20.0 | 21 技能（通用架构/流程/工程纪律/agentic engineering/Trivy 安全助手/Ponytail 极简交付 + 微信小程序 AI 生成/校验 + 全栈/Spring/Python/Vue/小程序/前端设计/Kubai Icons 图标选型/Huashu Design 高保真设计交付） |
| GitHub 仓库 | ✅ 已上线 | https://github.com/lw24-1936/dsh-agent-prompts |
| GitHub topics | ✅ 已设置 | `dsh-plugin`、`deepseek-harness`、`cordis-plugin`、`skill`、`prompt`、`fullstack`、`spring-boot`、`spring-cloud`、`vue3`、`alibaba-java`、`f2e-spec`、`coding-standards`、`eslint`、`p0-redlines` |
| DSH Market 收录 | ✅ 已收录 | 条目 `lw24-1936/dsh-agent-prompts`，类型 `cordis-plugin` |
| 市场安装命令 | ⏳ 待刷新 | npm 公共 latest 为 `0.13.2`；0.20.0 批准上线后再更新为 npm 包名 |
| DSH Plugin Hub 收录 | ⏳ 待刷新 | issue [#581](https://github.com/dshplugin/dsh-plugin-hub/issues/581) 已源码收录；npm 0.20.0 上线后需更新安装命令才能进插件中心 |
| npm 发布 | ⏳ 0.20.0 已暂存（staged），待维护者批准 | npm 公共 latest 仍为 `0.13.2`；2026-12-29 交互式 `npm publish` 返回 202 并进入暂存区，需在 npmjs.com「Staged Packages」用 2FA 批准；再次发布同版本会报 `E409 Cannot publish over previously staged version` |
| DSH Market 数据修正 | ⏳ 需再修正 | issue [#313](https://github.com/2BingLing/dsh-market/issues/313) 原改为 GitHub；现在应改回 npm 包名 |

**结论**：npm 公共当前可用版本为 `0.13.2`；`0.20.0` 已进入 npm 暂存区，等待维护者用安全密钥/2FA 批准后才会成为 latest。批准前要使用 21 技能版本请用 GitHub 或本地源码安装；批准后优先用 npm 包名安装。

## 一、安装方式（与 README 一致）

```bash
# GitHub（当前 0.20.0，暂存批准前推荐）
dsh plugin --profile web add git+https://github.com/lw24-1936/dsh-agent-prompts.git

# 本地开发
dsh plugin --profile web add file:/path/to/dsh-agent-prompts

# npm（0.20.0 批准上线后推荐；当前 npm 为 0.13.2）
dsh plugin --profile web add dsh-agent-prompts
```

桌面版通过「插件设置 → 安装」填 GitHub 地址或本地目录（当前获取 0.20.0）；npm 0.20.0 上线后可填 `dsh-agent-prompts`。

## 二、市场收录机制

DSH Market（[dsh.market](https://dsh.market/)）的收录规则：

1. 仓库打 `dsh-plugin` topic → 每日 06:00 自动扫描；
2. 或提交 [`[提交插件]` issue](https://github.com/2BingLing/dsh-market/issues/new?template=submit_plugin.md)；
3. 收录条件：非 fork / 非归档 / 非官方本体，且有 `cordis.patch.yml`、`dsh.profile` 等 cordis 标记（本插件满足）。

已用市场索引确认条目存在：

```powershell
$plugins = Invoke-RestMethod "https://2bingling.github.io/dsh-market/plugins.json"
$plugins.plugins | Where-Object id -eq "lw24-1936/dsh-agent-prompts" | ConvertTo-Json -Depth 5
```

> 索引约 47 MB，首次拉取较慢；上面的 PowerShell 片段会完整解析，按需使用。

## 三、刷新市场安装命令（数据修正）

市场条目的 `install.commands` 由 README 安装段解析得到。0.20.0 的 README 已把 npm 命令放在最前，下一次采集会更新；为立即生效，另提交数据修正 issue：

- issue 模板：`[数据修正] 插件全名`
- 仓库地址：`https://github.com/lw24-1936/dsh-agent-prompts`
- 修正内容：安装命令改为 `dsh plugin --profile web add git+https://github.com/lw24-1936/dsh-agent-prompts.git`
- 简介同步为 0.20.0 的「21 技能 + 通用软件架构/流程/工程纪律/AI 辅助工程/Trivy 安全助手/Ponytail 极简交付/微信小程序 AI 生成校验/前端设计/Kubai Icons 图标选型/Huashu Design 高保真设计交付 + 全栈/Spring/Python/Vue/小程序 + 安全/设计检查 + 不锁技术版本」表述

提交记录：[#313](https://github.com/2BingLing/dsh-market/issues/313)（`[数据修正] lw24-1936/dsh-agent-prompts`，open）。该仓库的采集器按 issue 标题前缀 `[数据修正]` 识别，不依赖 label；每日 06:00 自动应用。

## 三之二、DSH Plugin Hub（dsh-plugin.org）

这是另一个市场（截图里的「DSH Plugin Hub」，数据源 `https://api.dsh-plugin.org/plugins.zh.json`），与 DSH Market 独立：

- 提交入口：<https://dsh-plugin.org/zh/submit>；issue 标题 `[插件提交] <owner>/<repo> — <一句话价值>`。
- 收录条件：公开仓库、`dsh-plugin` topic、README 安装命令、导出 `apply(ctx)`、根目录 `package.json`。
- **「插件中心」只展示能用 npm 一键安装的包**；没有 npm 包的仓库只做网页收录（源码安装），不会出现在插件中心的搜索里。

已提交：[#581](https://github.com/dshplugin/dsh-plugin-hub/issues/581)（源码安装）。npm 发布后需要再更新安装命令为 npm 包名，才能进入插件中心。

## 四、npm 发布（0.20.0 已暂存，待批准）

- registry：`https://registry.npmjs.org/`
- 账号：`lw9599`
- 包名：`dsh-agent-prompts`
- 已公开：`0.13.1`（118 files）、`0.13.2`（当前 npm latest）
- 已暂存待批准：`0.20.0`（213 files，约 2.2 MB；2026-12-29 提交）
- npm 页面：https://www.npmjs.com/package/dsh-agent-prompts

后续版本发布：

```powershell
cd E:\projectWorkspace\ai-work\deepseek-harness\skill-work\dsh-agent-prompts
npm run verify
npm pack --dry-run
npm publish --access public
```

若遇到 `E403 ... Two-factor authentication or granular access token`：

- 安全密钥账号不能用 `--otp` 代替 TOTP；
- 在 npm 网站生成 **Granular Access Token**，选 `Read and write` + **Bypass 2FA**；
- 写入用户级 `.npmrc` 后发布，发布完撤销 token。

若发布返回 `202`、提示 `Your package is being processed and may take a few minutes to become available`，或后续再发同版本返回 `E409 Cannot publish over previously staged version "0.20.0"`：

- 这不是重复冲突或失败，而是 `0.20.0` 已进入 npm **staged publishing** 暂存区，等待维护者批准；
- 登录 npmjs.com → 左侧 **Staged Packages**（或包页面 Staged 标签）→ 找到 `dsh-agent-prompts@0.20.0` → **Approve**，按提示用安全密钥/2FA 确认；
- 不要在批准前重复执行 `npm publish`；批准后版本才会出现在 registry 的 `versions` 并成为 `latest`；
- 新版 npm CLI（v12+）也可用 `npm stage list` 查看、`npm stage approve <stage-id>` 批准。

发布后验证：

```powershell
npm view dsh-agent-prompts version
npm view dsh-agent-prompts dist.tarball
npm pack dsh-agent-prompts@<version> --pack-destination <临时目录>
```

预期：批准前 latest 为 `0.13.2`，`0.20.0` 在暂存区；批准后 latest 变为 `0.20.0`，且 `npm view dsh-agent-prompts@0.20.0 dist.tarball` 可下载。

## 五、发布后自检

### 1. 本地包导入

```powershell
cd $env:TEMP
Remove-Item -Recurse -Force verify-agent-prompts -ErrorAction SilentlyContinue
mkdir verify-agent-prompts; cd verify-agent-prompts
npm init -y | Out-Null
npm i "E:\projectWorkspace\ai-work\deepseek-harness\skill-work\dsh-agent-prompts"
node -e "import('dsh-agent-prompts').then(m=>console.log(Object.keys(m), m.name, m.inject, m.SKILLS.length))"
```

期望：`[ 'SKILLS', 'apply', 'inject', 'name' ] dsh-agent-prompts [ 'skills' ] 21`。

### 2. GitHub 安装

```powershell
cd $env:TEMP
Remove-Item -Recurse -Force verify-agent-prompts-git -ErrorAction SilentlyContinue
mkdir verify-agent-prompts-git; cd verify-agent-prompts-git
npm init -y | Out-Null
npm i "git+https://github.com/lw24-1936/dsh-agent-prompts.git"
node -e "import('dsh-agent-prompts').then(m=>console.log(m.name, m.SKILLS.map(s=>s.name)))"
```

期望输出二十一个技能名。

### 3. 市场条目

- 打开 https://dsh.market/ 搜索 `dsh-agent-prompts`；
- 检查类型 `cordis-plugin`、简介、安装命令是否为 GitHub 地址；
- 数据修正 issue 由每日 06:00 管道应用，次日再看。

## 六、版本升级清单

1. `package.json` 的 `version` 按语义化递增（改文案 patch；加技能/资源 minor；改结构 major）。
2. `CHANGELOG.md` 增加条目；README 的技能表、目录、兼容性同步。
3. 跑 `npm run verify` 与 `npm pack --dry-run`。
4. `git add -A && git commit && git push`；打 tag：`git tag v<version> && git push --tags`。`release.yml` 会自动跑 `npm run verify` 并创建 GitHub Release（不发布 npm）。
5. npm 发布（若已登录）：`npm publish --access public`；若进入暂存区，在 npmjs.com「Staged Packages」用 2FA 批准 `0.20.0` 后才算上线。
6. 市场：README 安装段保持 GitHub 命令在首位；必要时提交 `[数据修正]` issue。npm 发布后同步更新 DSH Plugin Hub 的安装命令。

## 七、踩坑记录

- **npm 镜像**：npmmirror 不支持 publish；项目级 `.npmrc` 必须指向 `https://registry.npmjs.org`。
- **npm staged publishing**：发布返回 202 仅表示已暂存；再次发布同版本报 `E409 Cannot publish over previously staged version`。需维护者在 npmjs.com「Staged Packages」批准，批准后才会出现在 `npm view` 的 versions/latest 中。
- **desktop profile**：命令行 `dsh plugin --profile web` 只对 web profile 有效；桌面版走插件设置。
- **市场解析**：安装命令来自 README 安装段。GitHub 命令要放在 npm 命令之前，且写明完整 `git+https://…` 地址。
- **资源路径**：技能注册的 `resourceBase` 用绝对路径（由 `import.meta.url` 解析），npm / git 安装都能定位到 `resources/`。
- **扫描器**：只做启发式提示，误报需人工确认；正式门禁仍用 P3C / PMD / ESLint。
