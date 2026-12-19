# wxa-skills-generate（DSH 适配入口）

> **加载场景**：把微信小程序（含压缩/混淆源码）改造成小程序 AI 开发模式技能分包 `skills/`、生成 `wx.modelContext` 原子接口/原子组件、从源码派生 MCP 工具、补全/修正已有 AI skill 时。
>
> **来源与边界**：Tencent 官方 [wxa-skills-generate](https://github.com/wechat-miniprogram/ai-mode-skills) v0.3.0（MIT，commit `9bd1f25a7051ff137206f15251f716536f8409e9`）。完整规则/模板/脚本原样放在 `wechat-ai-mode/official/wxa-skills-generate/`；本文件是 DSH 入口与安全适配。**本技能只做生成；独立校验必须交给 `wxa-skills-validate`。**

## 一、开始前

1. 必须具备**可读的完整小程序源码目录**（`app.json`、`app.js`、`project.config.json`）。只给 appid/URL/截图 → 停止并说明无法生成。
2. 先读完整官方规则（至少）：
   - `wechat-ai-mode/official/wxa-skills-generate/SKILL.md`
   - 按阶段读 `references/CODE_TEMPLATES.md`、`AUTH_MIGRATION.md`、`JSAPI_WHITELIST.md`、`ANALYSIS_PATTERNS.md`；组件/探测才读对应 refs。
3. 检查 `app.json` 顶层必须有 `"lazyCodeLoading": "requiredComponents"`。缺失 → 阻断并请用户添加后重来，**不要代为补全**。
4. 检查插件依赖（`app.json.plugins`、`usingComponents` 的 `plugin://`）；目标能力依赖插件 → 阻断（不支持自动生成）。
5. 先澄清再改代码：明确业务场景 + 2-3 个原子能力粒度；不清楚时只读 `app.json` 的 tabBar/pages/subPackages 路径做最小扫描，归纳候选，**一次问完**（场景、能力、登录/支付/位置/云开发、是否要 GUI 原子组件）。默认**不生成原子组件**，只生成原子接口 + handoff 接力页。
6. 未获用户确认前：不生成代码，不改 `app.json`/`project.config.json`，不安装依赖，不提交/推送/发布。

## 二、主流程（官方六阶段）

| 阶段 | 做什么 | 产出/门禁 |
|---|---|---|
| 0 澄清 | 场景/能力/敏感能力/是否组件 | 用户确认的原子能力清单 |
| 1 项目扫描 | app/app.js/project config；鉴权扫描；主包 storage；压缩代码；插件检测 | `.ai-mode-skills/analysis-auth.md`、storage 清单；缺 lazyCodeLoading/插件阻断 |
| 2 业务识别 | 用户只给源码时识别功能；排除内部/工具/鉴权/管理/敏感接口 | 结构化功能 JSON + 用户二次确认 |
| 3 接口/JSAPI 提取 | 追真实入口、每个入参来源、请求封装/鉴权/签名；按需运行时 probe | `.ai-mode-skills/analysis-apis.md`；找不到实现/非白名单且无替代 → 阻断 |
| 4 原子接口设计 | 按业务域拆 skill（推荐 3-8 接口）；name/description/inputSchema/outputSchema；handoff/组件规则 | 接口清单 + API 依赖图 + storage key 清单 |
| 5 代码生成 | `skills/{skill}/`：mcp.json、SKILL.md、index.js、apis/、utils/；组件按需 | 忠实字段自检、鉴权自检；缺文件不进入下阶段 |
| 6 配置集成 | app.json `agent.skills` + skills 独立分包；project.config.json `packOptions.include`；handoff 等按需 | 两份配置完整 → 交棒 validate |

详细阶段要求以官方 `SKILL.md` 为准；不要凭摘要省略其中检查项。

## 三、不可违反的硬约束

- **忠实迁移，不重写**：源码有的逻辑保留，源码没有的不添加（不自行 try/catch、默认值、校验、"优化"）；每个响应字段来自 analysis-apis 或 probe 真实响应，不臆造。
- **独立分包**：skills 分包内不得 `getApp()`、不得 require 主包/兄弟分包/`@/`、不得依赖主包 `app.js`/全局组件/云初始化/登录态；共享工具放 `skills/_shared/`，多 skill 复用才放；每个 skill 私有工具放自己的 `utils/`。
- **唯一请求入口**：`apis/*.js` 必须通过 `utils/request.js` 发请求；保留所有 header/query/token/签名参数，不直接 `wx.request`、不自行拼 URL。
- **白名单**：只使用 `JSAPI_WHITELIST.md` 允许的接口/组件侧 API；接口侧和组件侧能力不同。禁止 `wx.openAgent`/`navigateBackAgent`；禁止用 `if(wx.x)`/try-catch 吞掉非白名单异常。无可行替代 → 阻断。
- **敏感接口默认不收集**：注销/删除/解绑/解散/踢人/退订等不可逆操作不注册为原子能力；用户明确要求才纳入并标记 `destructive`/`destructiveReason`，probe 与 execute 必须拦截/单独授权。
- **默认不生成原子组件**：只有用户明确要求才加 `_meta.ui.componentPath` + `components[]`（`relatedPage` 必填且为真实页面绝对路径）；组件数据只经 `NotificationType.Result`，禁止 properties/observer/dataSource；WXML 不用复杂表达式；CSS/组件白名单以官方 refs 为准。
- **handoff**：执行后停下等用户确认进入小程序的接口，必须配 `_meta.ui.pagePath` + 顶层 `handoff`，并告知/检查主包 `wx.onAgentHandoff` 与接力页消费；`page-link` 只用于文本内详情链接，不与 handoff 混用。
- **不省略源码**：鉴权/登录、storage 初始化、签名逻辑必须按 `AUTH_MIGRATION.md` 迁入；`analysis-auth.md` 是唯一事实源。
- **不自动安装**：probe 需要 `miniprogram-automator` 与微信开发者工具/Nightly；缺少时静态结果照常产出，代码标 `[ai-mode:static]`，交棒时声明未经真机验证。不要擅自 `npm install`/改全局环境。
- **不越权**：不改生产配置/密钥；不提交/推送/发布；不改用户未指定的文件；不隐藏发现。

## 四、DSH 执行提示

- 大项目（页面 >30 / 多分包）：按官方 `SUBAGENT_PROTOCOL.md` 使用 `subagent` 隔离鉴权、接口、probe 分析；主代理保留结论与文件指针，避免上下文爆炸。
- 问题用 `ask_user_question` 或普通对话，一次问清前沿决定。
- 运行时 probe（仅两种触发：动态值静态读不出 / 响应结构无法从消费点确定）：按官方 `RUNTIME_PROBE.md` 写 plan、用 `node <resource>/wechat-ai-mode/official/wxa-skills-generate/scripts/probe.mjs --project <源项目> --plan <plan.json>`；不在未授权/无工具环境强行探测。
- 生成后自检：`skills/{skill}/mcp.json` + `index.js` + `apis/*.js` + `utils/request.js`（或 util）存在；`app.json.agent.skills[]` 和 `subPackages(skills, independent:true)`、`project.config.json.packOptions.include` 含 skills；字段来源自检通过。

## 五、交棒

完成后明确告诉用户，并附：

```text
代码生成与配置集成已完成；下一步必须用 wxa-skills-validate 做静态校验、编译、原子接口 execute 与组件 render 验证。
- skills 路径：<abs>/skills
- project-path：<abs>（appid：<appid>）
```

**只生成代码不算完成。** 不要自行宣称校验通过。

## 六、自检

- [ ] 已读官方 SKILL/相关 refs；场景/能力/敏感能力/是否组件已确认。
- [ ] lazyCodeLoading/插件/压缩源码检查通过；无阻断项。
- [ ] analysis-auth/apis 落盘；字段/鉴权/来源忠实。
- [ ] 独立分包、唯一请求入口、JSAPI 白名单、敏感接口排除、handoff 配置。
- [ ] skills 目录 + app/project 配置完整；未擅自安装/提交/发布。
- [ ] 已交棒 `wxa-skills-validate` 并声明静态/probe 状态。
