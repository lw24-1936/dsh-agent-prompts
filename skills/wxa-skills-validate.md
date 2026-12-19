# wxa-skills-validate（DSH 适配入口）

> **加载场景**：校验/修复微信小程序 AI 开发模式的 `skills/` 产物；跑静态规则 V001–V021、编译校验、原子接口真机 execute、原子组件 render、输出交付文档。用户说「校验 skills」「跑通小程序 AI」「验证原子组件」「修复校验报错」「交付验证」时。
>
> **来源与边界**：Tencent 官方 [wxa-skills-validate](https://github.com/wechat-miniprogram/ai-mode-skills) v0.3.0（MIT，commit `9bd1f25a7051ff137206f15251f716536f8409e9`）。完整规则/脚本原样放在 `wechat-ai-mode/official/wxa-skills-validate/`；本文件是 DSH 入口与安全适配。**必须执行官方校验与修复闭环，不能只给建议。**

## 一、依赖与环境（缺一不可）

- Node.js ≥ 18（脚本用 `node:fs/promises` / 原生 fetch）。
- 微信开发者工具（Nightly Electron Build 最新版）已安装、已登录；服务端口「设置 → 安全设置 → 服务端口」已开启。
- 调试基础库 ≥ 3.16.2；项目 `appid` 已申请通过「AI 能力 → 开发模式」。
- 项目 `project.config.json` 含 appid；`app.json` 含 `agent.skills`；每个 skill 含 `mcp.json` + `SKILL.md`。
- 系统：Windows/macOS/Linux 以官方脚本支持为准；Windows CLI 默认通常在 `C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat`，可用 `--cli-path` 或 `WECHAT_DEVTOOLS_CLI`/`WXA_CLI` 指定。
- **不要自动安装/下载/登录/修改开发者工具权限**；缺失时请用户准备或提供路径。不要使用真实生产敏感数据做测试。

开始前先读完整官方规则：
- `wechat-ai-mode/official/wxa-skills-validate/SKILL.md`
- 进入真机闭环前读 `references/CLI_AGENT_REFERENCE.md`；报错定位读 `references/VALIDATE_RULES.md`；交付读 `references/DELIVERY_TEMPLATE.md`。

## 二、强制验收目标（不可降级）

1. 阶段 1：`summary.errors === 0` 且 `summary.buildStatus === "pass"`（静态 0 error 后自动 preview；静态未过时 build=skipped）。
2. 所有声明的原子接口 execute：`status === "ok"` 且 `invokeResult.isError !== true`；有 `outputSchema` 时字段对齐。**敏感/破坏性接口默认不执行**，报告标 `skipped_destructive`；只有用户明确要求某具体接口时才可单独 `--confirm-destructive`，且要告知后果。
3. 所有带 `_meta.ui.componentPath` 的接口：execute 成功 + render 5 项核对通过（日志生命周期、`overflow monitor=on` 基线、无 `overflowed=true`、字段/样式/空态等；截图仅在具备图像能力时辅助）。
4. 单接口连续修复 3 轮仍未通过才允许挂起（官方总上限 5 轮）；静态/编译通过 ≠ 验收通过；execute 未跑成不得判通过、不得产出 `DELIVERY.md`。
5. 不可修复环境/权限问题（`_meta.diagnosis` 非 null）→ 停止改代码，转述 hint；不判通过、不产 DELIVERY。
6. 最终必须输出 `cli-agent-run/report.md`；仅全部通过才写 `DELIVERY.md` 并在对话贴出完整内容。

## 三、执行流程

### 1. 静态 + 编译

```bash
node <resource>/wechat-ai-mode/official/wxa-skills-validate/scripts/validate.mjs <project-path>
```

- 只传项目根目录；脚本自动发现 `app.json.agent.skills[].path`（回退 `metaServicePkg/`/`skills/`）并只在 skill 分包内跑 V001–V021。
- 自动把 `cli-agent-run/` 写入 `project.config.json` 的 `packOptions.ignore` + `watchOptions.ignore`；不要手改/删除这些忽略项。
- 报告 `cli-agent-run/validate-report.json`；退出码 0 通过 / 1 error 或 build 失败 / 2 运行异常。
- CLI 找不到：不要伪造 build 成功；请用户提供 `--cli-path` 或设置环境变量。

### 2. 准备 CLI

确认微信开发者工具 CLI 可执行；可先 `cli open --project <path>` 预热，再 `cli auto --project <path> --auto-port 9420 --trust-project`。失败按环境问题处理，不绕过、不并发调用 CLI。

### 3. 构建执行计划

- 先处理 V019 `destructive-manifest.json`：逐个判断敏感接口；真敏感 `true`+原因，误判 `false`+原因；`null` 保持拦截。禁止批量放行。
- 解析 `mcp.json` 的 apis，按无参→有参/上游依赖拓扑排序；维护已知数据池（成功接口的 `structuredContent`），有上游数据时不得直接用默认值。
- 优先用户参数 → 上游数据池 → 空/默认值；记录来源。

### 4. execute / render

```bash
node <resource>/wechat-ai-mode/official/wxa-skills-validate/scripts/execute.mjs \
  --project <PROJECT_PATH> --name <api> [--args '<json>'] \
  [--auto-port 9420] [--skill <skill-path>] [--timeout <ms>] \
  --output <project>/cli-agent-run/execute-result.<api>.json

node <resource>/wechat-ai-mode/official/wxa-skills-validate/scripts/render.mjs \
  --project <PROJECT_PATH> --from-execute <project>/cli-agent-run/execute-result.<api>.json \
  --timeout 90000 --output <project>/cli-agent-run/render-result.<api>.json
```

- 每次 execute/render 产物存 `cli-agent-run/`；同接口复用 output 覆盖；不同接口不同文件名；**同一时刻只跑一个 CLI 调用**。
- render 仅当接口有 `_meta.ui.componentPath`；render 不重新执行接口，不能把旧 execute 数据用于已改接口；只改 UI 时可复用 execute 结果。
- 必须读 `render-result` 的 `consoleMessages.snapshotCard`（主判据）和可用时的 `elementTree`/截图；不能只看退出码 0。
- 空结果（success 但 structuredContent 空）不能直接通过：查 `[ai-mode]` 日志、主包真实请求、鉴权/URL/参数/拆包；按官方 E 类排查；确认环境无数据时在 trace 说明后才可带声明通过。

### 5. 修复

按官方错误分类就地修复（先读主包真实逻辑，再改分包，最小改动）：

- T1 命名/拼写类 → 单行改
- T2 outputSchema/structuredContent 不一致 → api + mcp.json 对齐
- T3 组件 WXML/setData 绑定不一致 → 对齐
- T4 组件取值路径错 → 组件 JS
- T5 白名单违规 → 按白名单替换；`transition`/`animation`/`overflow`/`-webkit-line-clamp` 删除或改 `-wx-line-clamp`；非 tap 事件删除
- T6 注册缺失 → index.js 同步
- T7 storage 跨接口依赖 → 接口 + util
- T8 接口粒度错 → mcp.json/index/apis 重划
- T-auth → 还原主包登录/鉴权；T-wx-jsapi → 白名单替换/网络请求替代，无替代则 T9
- T-handoff → pagePath 真实、无 query、返回 handoff，query 名与接力页 onLoad 对齐
- T-relatedPage/T-dynamic/T-limits → 按官方规则修
- B 类 storage / C 类代码网络 / D 类 render 裁剪/样式 → 按官方失败路径；不得把 A/B/C/E 类业务错误伪装成工具不稳定。

**禁止**：用 curl/fetch 直接验证业务接口（小程序沙箱鉴权无法复现）；绕过 execute；未读主包猜改；并发 CLI；改动 skill 总体目录结构；用注释/删除代码绕过集成；自动确认敏感接口。修复可能涉及主包/配置时最小改动并保留用户原有逻辑。

## 四、产物与交接

```text
<project>/cli-agent-run/
  validate-report.json
  execute-result.<api>.json
  render-result.<api>.json / .snapshot.png
  execute-trace.json
  report.md
<project>/DELIVERY.md   # 仅全部通过
```

- `report.md`：执行时间、project-path、skill 分包、devtools（按官方模板）；接口结果表（execute/render 5 项/产物）、未通过原因、修复摘要。
- 全部通过：严格套 `DELIVERY_TEMPLATE.md`，所有占位符换实际值；引用已知限制/execute-trace；在对话中贴完整 MD；失败不产 DELIVERY。
- 不自动提交/推送/发布；不改开发者工具/AppID 权限；不删除/覆盖用户源码；产物路径/内部信息按用户要求脱敏。

## 五、自检

- [ ] 官方 SKILL/CLI reference 已读；环境/CLI/基础库/AppID/服务端口确认。
- [ ] 静态 0 error + build pass；V019 manifest 已逐项判断。
- [ ] execute 顺序/入参来源正确；敏感接口跳过；无并发 CLI。
- [ ] 每个组件接口 render 5 项通过；看过 `consoleMessages` 日志，不只退出码。
- [ ] 修复已回到主包核对、最小改动、未目录重构；无 curl 验证。
- [ ] report.md 已写；全部通过才产 DELIVERY 并贴出；未越权安装/提交/发布。
