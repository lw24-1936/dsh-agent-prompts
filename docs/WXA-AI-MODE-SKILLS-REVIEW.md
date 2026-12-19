# 微信小程序 AI 开发模式 Skills 审查与吸收

> 审查日期：2026-12-19。来源：[wechat-miniprogram/ai-mode-skills](https://github.com/wechat-miniprogram/ai-mode-skills)（MIT，Copyright (c) 2026 wechat-miniprogram），commit `9bd1f25a7051ff137206f15251f716536f8409e9`（2026-09-10）；以及 SkillHub 的安装说明与两个技能页面。

## 1. 获取方式与版本核对

- 按 [SkillHub 安装说明](https://skillhub.cn/install/skillhub.md) 检查了 CLI：本机未安装 `skillhub`，没有执行远程 `curl | sh` 安装脚本，也没有改动代理的优先源配置（本次只学习/集成指定技能，不涉及更换安装源）。
- 通过 SkillHub 技能页的公开下载 API 获取两个 ZIP 到临时目录并解压审查：
  - `@tencent-adm/wxa-skills-generate`：SkillHub 页面/`_meta.json` 标 **0.2.3**，但 SKILL.md metadata 标 **0.3.0**；
  - `@tencent-adm/wxa-skills-validate`：同上（0.2.3 vs 0.3.0）。
- 为消除版本不一致，clone 官方仓库 `master` 并核对：
  - README 与 `SKILL.md` metadata 均为 **0.3.0**；
  - 官方 MIT `LICENSE` 存在（Copyright (c) 2026 wechat-miniprogram）；
  - 最终 vendored 官方仓库 0.3.0 的 generate/validate 两套 SKILL、references、scripts（23 个文件含 LICENSE），不包含 `wxa-skills-eval`。
- 已完整阅读两个官方 SKILL.md，并检查 refs/scripts 的用途与依赖（validate 主要用 Node 内置模块；generate 的 probe 依赖 `miniprogram-automator`）。

## 2. 吸收的能力

- 新增 DSH 原生入口技能：`wxa-skills-generate`、`wxa-skills-validate`（不改变官方技能名）。
- 在 `wechat-miniprogram-engineering` 增加小程序 AI 开发模式路由，与普通小程序开发/登录/支付/WXML/WXSS 分开。
- 官方完整规则/模板/脚本原样放在 `resources/wechat-ai-mode/official/`，按需加载，保留 MIT 归属。
- 保留官方闭环：
  - 生成：澄清→扫描/鉴权/storage→接口/JSAPI 提取→原子接口设计→生成 `skills/`→配置集成→交棒 validate。
  - 校验：V001–V021 静态 + preview→敏感接口 V019 manifest→execute（数据池/入参顺序）→render（5 项核对）→report/DELIVERY。
- 安全与质量约束保留：源码忠实迁移不增不减；独立分包不引用主包/getApp；request.js 唯一入口；白名单 JSAPI；敏感/不可逆接口默认不暴露、默认不执行；缺 `lazyCodeLoading` 阻断；仅通过实际校验才可交付。

## 3. 发现的问题与处理

| # | 发现 | 风险/影响 | 处理 |
|---|---|---|---|
| 1 | SkillHub ZIP 的 `_meta` 0.2.3 与 SKILL metadata 0.3.0 不一致 | 可能使用旧版规则/脚本 | 以官方仓库 0.3.0 为准；在 SOURCES/审查记录注明；不基于 ZIP 版本号声称 0.2.3 |
| 2 | 官方 SKILL 合计约 100 KB 且含很多模板/阶段 | 一次性加载会挤占上下文 | DSH 入口只保留关键流程/约束；官方全文放 refs 供按需读，保留 stop/go 门禁 |
| 3 | Node ≥18 + 微信开发者工具 **Nightly** + 已登录 + 服务端口 + 基础库 ≥3.16.2 + AppID AI 权限 | 环境不满足无法真机校验 | 技能强制先检查；缺失时停止/询问路径；不伪造通过、不绕过 |
| 4 | generate probe 需要 `miniprogram-automator`（未随官方 ZIP/本插件安装） | 自动 import 失败 | 不自动 npm install/不附带 node_modules；仅按需/用户同意后安装；probe 不可用时用静态结果并标 `[ai-mode:static]` |
| 5 | 脚本会改用户项目：generate 写 `skills/`、`app.json`、`project.config.json`；validate 追加 ignore | 误改/不可回滚/配置污染 | 技能要求先确认/备份/审 diff；只做必要改动；不自动提交/推送/发布 |
| 6 | 官方文档含 macOS/Windows 路径差异、CLI `agent`/preview 需服务端口 | 照搬路径会失败 | DSH 适配说明 Windows 默认路径与 `--cli-path`/环境变量；保留官方脚本自动探测 |
| 7 | 文档中的绝对/重试规则（3~5 轮、禁止 curl 验证接口、禁止并发 CLI）非常严格 | 省步骤会导致假阳性/漏测 | 保留原验收目标与禁止动作；不把静态/编译通过当通过 |
| 8 | 敏感接口 `execute`/probe 可能产生真实业务副作用 | 误删/误改/真实数据 | 默认不收集/不执行；V019 manifest 逐项判断；只有用户明确要求具体接口才 `--confirm-destructive` |
| 9 | 官方 ZIP 无 `wxa-skills-eval`（暂不开放）与完整依赖 | 误以为插件包含评测/一键运行 | 不纳入 eval；不安装依赖；README/SOURCES 明确边界 |
| 10 | SkillHub 安装说明推荐 `curl | sh` | 供应链/权限风险 | 未执行；只通过公开下载 API 取 ZIP、用官方 Git 仓库核对；未来安装仍建议锁定版本/校验 |

## 4. DSH 适配

- 插件以 `ctx.skills.register` 注册两个新技能；`resourceBase` 指向 `resources/`，DSH 入口写 `wechat-ai-mode/...` 资源路径。
- 生成大项目用 DSH `subagent`（按官方 SUBAGENT_PROTOCOL）；交互用普通对话/`ask_user_question`；不依赖 Claude Code 的 `Skill tool` 名称。
- 官方 `/scripts/*.mjs` 作为资源中的可选脚本，要求 Node；不随 plugin 加载器自动执行。
- 保留 `wxa-skills-validate` 通过 `app.json` 自动发现分包的行为；不要求 DSH 自己实现校验规则。

## 5. 未做/限制

- 未执行 `wxa-skills-eval`（官方 README 当前不开放）。
- 未安装 `miniprogram-automator`；本机存在开发者工具 CLI（`C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat`），但没有一个已开通 AI 开发模式、可安全执行的真实小程序项目做端到端验证，因此本次**没有运行官方 execute/render 真机闭环**。
- 因此本次验证覆盖：插件注册、资源/脚本随包、文档链接/测试、DSH 加载；6 个 vendored `.mjs` 已通过 `node --check` 语法校验；不宣称生成/校验已在真实小程序项目通过。
- 未调用/登录微信账号、未修改开发者工具设置、未上传/发布。

## 6. 归属

- wechat-miniprogram/ai-mode-skills：MIT，Copyright (c) 2026 wechat-miniprogram；完整 LICENSE 在 `resources/wechat-ai-mode/official/LICENSE`。
- 本插件入口/适配文字为改写；官方 SKILL/references/scripts 原样保留，未改其规则或脚本。
- 来源/版本记录：`resources/wechat-ai-mode/SOURCES.md`；许可证也在 `NOTICE.md` 标明。
