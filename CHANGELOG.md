# Changelog

## 0.20.1 — 2026-12-30

### Added

- 新增 DSH 插件图标 `icon.svg`：36×36 透明 SVG，蓝/青渐变叠层提示卡 + 折角 + 白色 `>_`；`package.json` 增加 `icon`、`./icon` export 与 `files` 条目，测试覆盖 SVG 约束与 tarball 打包。

### Changed

- `frontend-design-craft` 增加默认间距与密度规范：内容/工具/后台默认中高密度（4px 基数；卡片内边距 14–18px、卡片间距 10–14px、区块间距 20–28px），营销/品牌/展示页才放宽；明确「卡片间距 < 卡片内边距 < 区块间距」、同屏 ≤4 档、>48px 常规间距需展示型 brief 依据。
- `frontend-design/design-intelligence.md` 增加默认间距表并重写 density 旋钮；`anti-slop.md` 增加「间距与密度」AI 套路与替代；`visual-review.md` / `brief-and-direction.md` / `polish-and-review.md` / `workflow.md` 同步检查项。
- `AGENTS.snippet`、`frontend-design-craft` 注册描述、README/README.en 技能表与测试同步；`SCANNER_VERSION`、`check-design.mjs` 与 DESIGN-CHECK 版本号同步到 0.20.1。

### Release status

- npm 公共最新仍为 `0.20.0`；`0.20.1` 为待发布 patch，未自动发布。

## 0.20.0 — 2026-12-28

### Added

- 新技能 **`huashu-design`**：吸收 alchaincyf/huashu-design v4.1.0（MIT）的高保真设计交付能力：七窄桥、六候选三方向门、真实资产/画面先行、逐屏截图打磨、六维评审与 gate 文件。
- 新增 `resources/huashu-design/`：README、workflow、modules（web/PPT/信息图/小红书/App+小程序/App Store/动画视频）、polish-and-review、anti-patterns、SOURCES、MIT LICENSE。
- 新增 `docs/HUASHU-DESIGN-REVIEW.md`：来源/许可/236MB 未打包边界、脚本依赖/联网/隐私风险、平台规格时效与未执行项。
- `frontend-design-craft` + 其 toolbox/workflow 增加高保真跨媒介交付联动；不重复维护上游样张/字体/音效/脚本，不新增运行时依赖。
- 同步 21 技能到 README/README.en、AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX、NOTICE 与测试。

### Published

- npm 公共发布 `dsh-agent-prompts@0.20.0`（2026-12-29 通过 2FA 批准上线；213 files，约 2.2 MB）。

## 0.19.0 — 2026-12-24

### Added

- 新技能 **`kubai-icons`**：Kubai Icons 前端功能图标选型与接入（layered/duotone/line；React/Vue/Svelte/Solid/核心/静态 SVG）。
- 新增 `resources/kubai-icons/`：`catalog.md` 常用速查、`catalog.json` 名称索引（3168 layered + 822 duotone + 1463 line，来自 MIT 元数据）、`usage.md`、`README.md`、`SOURCES.md`、MIT `LICENSE-ICONS`。
- 新增 `docs/KUBAI-ICONS-REVIEW.md`：MIT 图标/包 vs 自定义 source-available 绘制 skill/风格引擎/网站许可边界、版本/数据/风险/未测试项。
- `frontend-design-craft`（含 asset-sources/workflow/brief/toolbox/SOURCES）与 `f2e-spec` 联动：前端功能图标优先 Kubai Icons；已有图标体系沿用、不混用/不擅自整站替换。
- 同步 20 技能到 README/README.en、AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX、NOTICE 与测试。

## 0.18.0 — 2026-12-20

### Added

- 新技能 **`ponytail`**：吸收 DietrichGebert/ponytail（MIT）的极简交付模式、质量评审、全仓审计、shortcut 债务账本与显式授权的 task-to-pr 流程。
- 新增 `resources/ponytail/`（7 篇：README、minimal-change、review-and-audit、debt、task-to-pr、anti-patterns、SOURCES）。
- 新增 `docs/PONYTAIL-REVIEW.md`：来源/基准局限/风险/DSH 适配/未执行项。
- `engineering-discipline` 增加极简交付模式联动与安全/测试不可削减自检。
- 同步 19 技能到 README/README.en、AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX 与测试。

## 0.17.0 — 2026-12-19

### Added

- 新技能 **`wxa-skills-generate`**、**`wxa-skills-validate`**：将 Tencent 官方 `wechat-miniprogram/ai-mode-skills` v0.3.0（MIT）接入 DSH，分别负责小程序 AI 开发模式的 `skills/` 技能分包生成与真机 execute/render 校验闭环。
- 新增 `resources/wechat-ai-mode/`：官方 generate/validate 完整 SKILL、references、scripts 原样保留；MIT LICENSE、来源/版本/边界说明；DSH 入口做渐进披露与安全适配。
- `wechat-miniprogram-engineering` 增加「小程序 AI 开发模式」路由与自检。
- 新增 `docs/WXA-AI-MODE-SKILLS-REVIEW.md`：SkillHub 0.2.3 与官方 0.3.0 不一致核对、MIT 归属、依赖/修改风险、未执行项。
- 同步 18 技能到 README/README.en、AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX 与测试。

## 0.16.0 — 2026-12-19

### Added

- 新技能 **`security-assistant`**：以 Trivy 为扫描引擎的项目安全助手，覆盖依赖/容器镜像/IaC/K8s 漏洞、泄露密钥、错误配置、许可证、SBOM、CI 安全门禁、分诊/修复/重扫/豁免与离线/供应链边界。
- 新增 `resources/security-assistant/`（6 篇：README、trivy-workflows、triage-and-remediation、ci-and-supply-chain、anti-patterns、SOURCES）。
- 新增 `docs/TRIVY-SECURITY-REVIEW.md`：来源 commit、Apache-2.0、能力/风险/边界、不复制清单、未安装 Trivy 的验证说明。
- 同步 16 技能到 README/README.en、AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX 与测试。
- 不新增运行时依赖；不自动下载/安装/运行 Trivy；不自动修复/升级/提交。

## 0.15.0 — 2026-12-19

### Added

- 新技能 **`software-architecture`**：技术栈无关的质量属性、模块边界、单体/服务取舍、API/事件契约、数据一致性、可靠性/可观测性、安全、CI/CD 与演进。
- 新技能 **`agentic-engineering`**：AGENTS.md/上下文/记忆、技能与命令设计、子代理/编排、MCP/工具最小权限、计划→执行→验证、跨模型审查；适配 DSH。
- 新增 `resources/architecture/`（5 篇）与 `resources/agentic-engineering/`（7 篇）。
- 新增 `docs/CLAUDE-CODE-BEST-PRACTICE-REVIEW.md`：来源 commit、84 条技巧筛选、DSH 适配、安全/不复制清单。
- README/README.en 重构定位为**完整软件开发技能包**：明确通用层 vs 技术栈专项；Spring Boot/Vue/微信小程序是内置专项而非前提；Go/Rust/.NET/Kotlin/Swift/Node 使用通用技能 + 项目规范。
- 同步 15 技能到 AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX 与测试。

## 0.14.0 — 2026-12-19

### Added

- 新技能 **`engineering-discipline`**：设计树澄清、GLOSSARY/ADR、spec、tracer-bullet 切片、TDD、难 bug 诊断、双轴代码评审、PR/研究/原型/交接。
- 新增 `resources/engineering/` 的 8 个工程纪律资源（`grilling-and-domain.md`、`spec-and-tickets.md`、`tdd-and-debugging.md`、`code-review-and-pr.md`、`implementation-handoff-research.md`、`writing-for-agents.md`、`anti-patterns.md`、`SOURCES.md`）。
- 新增 `docs/MATTPOCOCK-SKILLS-REVIEW.md`：来源 commit、19 个 SKILL 审查、风险/适配/不复制清单。
- README/README.en、AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX、测试同步第 13 个技能。
- 版本 0.14.0。

## 0.13.2 — 2026-12-14

### Changed

- npm 已发布 `dsh-agent-prompts@0.13.1` 后，README / README.en 的安装说明改为 **npm 优先**：
  `dsh plugin --profile web add dsh-agent-prompts`，GitHub 保留为备用。
- FAQ 更新：npm 包已可用，插件中心索引刷新后可直接搜索；增加项目 devDependencies/扫描器安装方式。
- README 增加 npm 版本徽章；PUBLISH.md 更新 npm 发布状态、0.13.2 文档版本与安全密钥/token 排查。
- 版本 0.13.2（文档/发布说明更新；技能逻辑不变）。

## 0.13.1 — 2026-12-14

### Added

- README / README.en 加入 **dsh-plugin.org 收录徽章**：`[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/lw24-1936/dsh-agent-prompts)`。
- 测试校验两个 README 都带收录声明。
- 版本 0.13.1（文档/徽章更新；技能逻辑不变）。

## 0.13.0 — 2026-12-13

### Added

- **新技能 `python-engineering`**：Python 项目结构、pyproject/依赖/打包、Ruff/mypy/typing、pytest、异常/日志、asyncio/并发、CLI/Web/数据任务、安全/CI/发布。
- 新增 `resources/python/`：`project-layout.md`、`typing-and-style.md`、`testing-and-quality.md`、`web-cli-data.md`、`security-and-ops.md`、`anti-patterns.md`、`SOURCES.md`。
- 版本按 `requires-python`/锁文件条件化；P0 红线覆盖 eval/exec、不可信 pickle/yaml.load、shell=True、verify=False、硬编码密钥、裸 except pass。
- README/README.en、AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX、测试同步第 12 个技能。
- 版本 0.13.0；扫描器/设计检查器版本同步。

## 0.12.0 — 2026-12-12

### Changed

- **重新拉取并逐文件校准** 5 个设计来源：Taste 2.5.1、Impeccable 4.13.8、Hallmark 2.0.0、UI UX Pro Max、Interfaces.dev 19 个公开 skill。
- 新增 `docs/DESIGN-SKILL-CALIBRATION.md`：拉取结果、逐源比对、准确/过度概括/缺失/不照搬清单。
- 重写 `design-intelligence.md`：补 10 优先级、三旋钮、RTL、栈检测、DTCG/CSS token、MASTER+页面覆盖、agent-first 设计系统、精确数据口径。
- 重写 `polish-and-review.md`：补 Taste house rules/gate、Hallmark 16 条 Floor/Reflex/Finish/6 轴/fresh-context、Impeccable 24 命令/craft floor/audit 5 维/refinement vs redesign、Interfaces 19-skill 路由/state-machine/break/variant/better-interface/build-design/setup-design-system。
- 更新 `frontend-design-craft`、workflow、visual-review、browser-check、anti-slop、DESIGN 模板、AGENTS 片段与 README/README.en。
- 修正 UI UX Pro Max 数据口径（80 可检索风格、194 产品/色板、74 字体、141 UX、20 动效、25 图表、23 栈）与 Hallmark 51 主题 md、Impeccable 44 references。
- 版本 0.12.0；扫描器/设计检查器版本同步。

## 0.11.0 — 2026-12-11

### Added

- 新增 `resources/frontend-design/design-intelligence.md`：产品类型→pattern/style/palette/type/effects/anti-patterns；PRODUCT/DESIGN；设计系统 MASTER + 页面覆盖；组件索引/token/lint。
- 新增 `resources/frontend-design/polish-and-review.md`：Taste 艺术方向、Hallmark Floor/Reflex/Finish、Impeccable 设计操作词、Interfaces.dev 变更范围评审/视口审计/UI 细节、fresh-context reviewer。
- `frontend-design-craft`、workflow、visual-review、browser-check、anti-slop、DESIGN 模板、AGENTS 片段接入新流程。
- 吸收 5 个来源：Taste、Impeccable、Hallmark、UI UX Pro Max、Interfaces.dev Skills；来源/许可/未照搬项记录在 `docs/REFERENCE-SKILL-ANALYSIS.md`、`NOTICE.md`、`SOURCES.md`。
- 版本 0.11.0；扫描器/设计检查器版本同步。

## 0.10.2 — 2026-12-10

### Changed

- 重写 README / README.en 开篇介绍：用一段话说明 11 技能范围、渐进披露、可执行/可核对门禁、版本跟随项目不硬绑。
- 版本 0.10.2（仅介绍文案更新，技能与工具逻辑不变）。

## 0.10.1 — 2026-12-10

### Changed

- README / README.en 增加「微信小程序与移动端」完整章节：开发流程、WXML/WXSS/移动规范、真机/隐私/审核/发布、官方文档入口。
- AGENTS/触发矩阵/架构文档/打包说明同步 0.10.0 的 11 技能与微信小程序资源；文档链接改为仓库相对路径。
- 版本 0.10.1（文档更新；扫描器/设计检查器逻辑不变）。

## 0.10.0 — 2026-12-10

### Added

- **新技能 `wechat-miniprogram-engineering`**：微信小程序开发流程、WXML/WXSS/JS/TS、页面/组件、网络/登录/支付、分包/性能、移动端设计规范、隐私/审核/发布。
- 新增 `resources/wechat-miniprogram/`：`workflow.md`、`framework.md`、`mobile-standards.md`、`quality-and-release.md`、`anti-patterns.md`、`SOURCES.md`。
- 官方依据覆盖开发指南、设计指南、开发者工具、性能/分包、真机调试、安全、运营规范、常见拒绝情形、登录/支付。
- `AGENTS.snippet`、触发矩阵、README/README.en、架构文档同步第 11 个技能。
- 测试覆盖小程序技能/资源/官方链接与 11 技能注册/打包。
- 版本 0.10.0；扫描器/设计检查器版本同步。

## 0.9.0 — 2026-12-10

### Added

- **前端资源工具箱**：把 Anime.js、shadcn/ui、Magic UI、Shaders、LeiBox、Uiverse、IconPark、DiceBear、freefonts.space、CSS Grid Generator、CSS Layout Generator、uiGradients/SexyBlue 纳入前端项目工作流。
- 新增 `resources/frontend-design/workflow.md`：布局 → 颜色 → 字体 → 图标/头像 → 组件 → 动效/Shader → 验收。
- 新增 `toolbox.md`、`layout-recipes.md`、`color-and-type.md`、`asset-sources.md`、`component-sources.md`、`motion-and-effects.md`、`SOURCES.md`。
- `frontend-design-craft` 增加资源路由；`AGENTS.snippet`、`vue3-engineering`、`brief-and-direction`、`patterns` 同步引用。
- 测试覆盖 12 个资源 URL、资源文件可达性与打包内容。
- 版本 0.9.0；扫描器/设计检查器版本同步。

## 0.8.0 — 2026-11-21

### Added

- **Vue SFC 块顺序规范**：页面/组件必须 `<template>` → `<script setup lang="ts">` → `<style scoped>`；Vue 2 / Options API 同样适用；无模板的 render-function 组件例外。
- 新增 `F2E_SFC_ORDER` 扫描规则：检测 script-first、style 在 template/script 前、多个 `<style>` 块（P2）。
- 新增示例 `resources/examples/vue-sfc-order.md`；`resources/vue3/core.md`、`f2e-spec`、`vue3-engineering`、`fullstack-monolith-dev`、`AGENTS.snippet` 同步。
- 版本 0.8.0；扫描器/设计检查器版本同步。

## 0.7.1 — 2026-11-20

### Changed

- **删除 `agent.md`**：只保留标准入口 `AGENTS.md`，避免两份维护指南漂移。
- 同步更新 `package.json` `files`、tarball 测试、文档一致性测试与 CHANGELOG；`AGENTS.md` 仍是唯一的 agent 指令入口。
- 版本 0.7.1；扫描器/设计检查器版本同步。

## 0.7.0 — 2026-11-20

### Added

- **`AGENTS.md`**：本仓库的 agent 维护指南（命令、技能编写、版本/发布、审查清单）。
- **`resources/spring-boot/security.md`**：认证/授权、FilterChain、方法级鉴权、密码/会话/JWT、CSRF/CORS、安全测试。
- **`resources/frontend-design/check-design.mjs`**：零依赖、保守的静态设计反模式检查器（紫色渐变、`transition: all`、lorem ipsum、缺 alt、可点击 div、`outline: none`、`z-index: 9999`）。
- **`docs/TRIGGER-MATRIX.md`**：22 条触发样例、主/次技能判定与重叠处理。
- **`docs/ARCHITECTURE.md`**：注册契约、渐进披露、配置、兼容性。
- **`docs/DESIGN-CHECK.md`**：设计检查器用法/规则/限制。
- **`CONTRIBUTING.md` / `SECURITY.md`**：贡献流程与漏洞报告。
- **`.gitattributes`**：统一 LF，减少跨平台行尾差异。

### Changed

- **README / README.en 重写**：按优秀开源项目结构组织（badges、30 秒上手、技能矩阵、工作原理、门禁、示例、配置、版本策略、文档、开发、FAQ、许可）。
- `apply` 配置校验：非数组忽略并 warn、重复名去重、`only`/`disabled` 冲突提示、未知技能名 warn。
- 设计技能增加可执行检查器入口；Spring 技能增加 Security 资源路由。
- 版本 0.7.0；扫描器/设计检查器版本同步；tarball bin 增加 `dsh-agent-prompts-design`。

### Fixed

- 配置 `null` / 非数组 / 重复项不再静默异常或产生歧义。
- 新增文档/资源纳入内容、tarball 与链接一致性测试。

### Credits

延续 0.6.0 对 SivaLabs、AI Java Workflow、Vuejs AI、Anthony Fu、VueUse、Anthropic Frontend Design、Taste Skill、Impeccable 的学习；本轮补上 Spring Security、设计静态检查、触发矩阵与仓库协作文档。

## 0.6.0 — 2026-11-20

### Added

- **三个新技能**：`spring-boot-engineering`、`vue3-engineering`、`frontend-design-craft`；技能数 7 → 10。
- **Spring Boot 资源包** `resources/spring-boot/`：domain 分包/模块 API、REST/ProblemDetail、Service 事务、JPA、测试切片/Testcontainers/ArchUnit、Spring Modulith、反模式。
- **Vue 3 资源包** `resources/vue3/`：响应式/组件/composables、Router/Pinia/VueUse、Vitest/Playwright、调试索引、反模式。
- **前端设计资源包** `resources/frontend-design/`：brief/视觉方向、评审 rubric、四视口浏览器验收、反 AI 味、页面模式。
- **交付纪律资源包** `resources/engineering/`：候选/证据/行为保持/风险验证/审查关闭/有界收敛/反证、交付状态/PR/提交、ablation 简化。
- **模板** `resources/templates/`：REQUIREMENTS / DESIGN / REVIEW / DELIVERY（原有 PROCESS）。
- **文档**：`docs/REFERENCE-SKILL-ANALYSIS.md`（8 个参考 Skill 的完整吸收映射与“未照搬”清单）、`docs/SKILL-AUTHORING.md`（技能编写实践）。
- **测试**：新技能/资源/模板/参考分析/描述长度/打包内容覆盖；`npm run verify` 用例 33 → 36，全部通过。

### Changed

- `AGENTS.snippet.md` 补齐 10 个技能名，并增加 Spring/Vue/设计/交付门禁。
- 全栈技能描述与正文联动 Spring/Vue/设计/证据技能；单体门禁 10 → 11 条，微服务 12 → 13 条。
- 版本 0.6.0；扫描器版本同步；README / README.en / PUBLISH / NOTICE 更新。

### Credits

学习并吸收以下公开资料的方法（重写，不复制原文/代码）：

- [SivaLabs Spring Boot Skill](https://github.com/sivaprasadreddy/sivalabs-agent-skills)（MIT）
- [AI Java Workflow](https://github.com/Lanqiao-Luca/ai-java-workflow)（MIT）
- [Vuejs AI Skills](https://github.com/vuejs-ai/skills)（MIT）
- [Anthony Fu Skills](https://github.com/antfu/skills)（MIT）
- [VueUse Skills](https://github.com/vueuse/skills)（MIT）
- [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design)
- [Taste Skill](https://github.com/Leonxlnx/taste-skill)（MIT）
- [Impeccable](https://github.com/pbakaus/impeccable)（Apache-2.0）

## 0.5.1 — 2026-11-08

### Added

- **`resources/templates/PROCESS.md`**：项目流程记录模板（画像、选择、节奏、产物/门禁、风险、度量、重选条件、变更记录）。

### Fixed

- `AGENTS.snippet.md` 的「技能名必须一致」列表补齐 7 个技能，避免项目接入时只认两个标准技能。
- 单体/微服务技能描述与正文补上「开工前联动 `software-engineering-process`」，提升自动加载命中率。
- 内容测试覆盖模板存在性、模板章节与 `templates/PROCESS.md` 引用。

### Changed

- 版本 0.5.1；扫描器版本同步。

## 0.5.0 — 2026-11-03

### Added

- **`software-engineering-process` 技能**：软件工程开发流程自动选择与执行。
  - 读项目约束（需求稳定性、合规/安全、合同/交付节奏、团队规模、存量占比、反馈通道），自动选 Waterfall / V-Model / 增量 / 迭代 / Spiral / Scrum / Kanban / XP / DevOps / 混合门禁。
  - 提供流程库、0→1/持续产品/固定范围/存量/合规/事故/AI Agent 场景模板、DoR/DoD、度量与反模式。
  - 输出「流程选择 + 依据 + 节奏 + 产物 + 门禁 + 何时重选」，不先让用户选方法论。
- 四个全栈技能与 `AGENTS.snippet.md` 接入流程选择；README/README.en 增加流程说明。

### Changed

- 技能数从 6 个增加到 7 个；CI/tarball 测试同步更新。
- 版本 0.5.0；扫描器版本同步。

## 0.4.0 — 2026-11-03

### Changed

- **移除技术版本硬绑定**：单体/微服务技能不再锁定 Spring Boot、Spring Cloud、Spring Cloud Alibaba、JDK、Vue、MySQL、ESLint 等版本；改为从项目 POM/BOM/package.json/父 POM 读取，缺版本时先问用户。
- **版本相关写法改为条件化**：Spring Boot 2/3 的 `javax`/`jakarta`、Vue 2/3 的 Options API/`<script setup>`、JDK 8–21 的语言特性、ESLint 8/9 配置均按项目版本选择，不强制升级。
- **现代 Java 文档**：`09-modern-java.md` 改为「按项目 JDK 版本选择」，新增特性最低 JDK 表；虚拟线程明确标注 JDK 21+。
- **F2E 工具链**：ESLint 9 / `eslint-config-ali` 16.x 示例改为参考，不再要求升级；Vue 2 给出等价配置说明。
- **Node 引擎**：`engines.node` 从 `>=22.6` 放宽到 `>=20`；CI 矩阵增加 Node 20。
- **文档**：README/README.en 增加「不锁版本」策略；`resources/reference/README.md` 说明历史原文中的版本锁定不生效。

## 0.3.0 — 2026-11-03

### Added

- **扫描器 CLI**：`dsh-agent-prompts-scan` bin + `exports["./scan"]`，可直接 `npx dsh-agent-prompts-scan`。
- **存量友好扫描**：`--changed-only`（git 工作区/暂存/未跟踪）、`--write-baseline` / `--baseline`、`--fail-on P0|P1|P2|none`、`--ignore`、`.dsh/redlines.json`（忽略规则/路径/级别覆盖）。
- **CI 输出**：`--format sarif` 与 `--format github`；保留 `--json`。
- **误报抑制**：扫描前去掉注释并遮罩字符串；`v-html` / `dangerouslySetInnerHTML` 检测到 DOMPurify 等消毒调用时降为 P2；新增 `JAVA_BIGDECIMAL_DOUBLE`、`F2E_INNER_HTML`。
- **Java 章节拆分**：原 1036 行 `01-coding-standards.md` 拆成 `01a-naming` … `01h-comments-frontend-other`，单文件 3–13 KB。
- **`09-modern-java.md`**：JDK 17/21 records、`var`、pattern matching、虚拟线程、Optional、CompletableFuture 与手册冲突裁决。
- **示例**：`resources/examples/` 6 组 before/after；`resources/AGENTS.snippet.md` 项目接入片段。
- **测试与 CI**：内容一致性、tarball 集成测试；`.github/workflows/ci.yml` Node 22/24 矩阵。
- **文档**：README FAQ（两个市场的区别、npm 门槛、误报、自动修复）、安全边界、英文 `README.en.md`。

### Changed

- Java 技能增加 Review 输出模板、`git diff` 改动范围判定、扫描器 CLI 用法。
- F2E 工具链更新到 `eslint-config-ali` 16.x flat config（`base`/`react`），补 Vue 3 + `vue-tsc` 组合与 F2ELint。
- `engines.node` 对齐到 `>=22.6`；扫描器版本 0.3.0。

### Fixed

- 配置/baseline JSON 支持 BOM；`BigDecimal` 规则不再误报整数字面量。
- `--changed-only` 在非 git 目录回退全量并提示；`--fail-on` 的 CLI 显式值优先于配置。

## 0.2.0 — 2026-10-31

### Added

- **`alibaba-java-standards`**：阿里巴巴 Java 开发手册（黄山版 v1.7.1）执行层技能。
  - 三级管控（P0 红线 / P1 新代码强制 / P2 建议）与执行矩阵；
  - P0 红线清单、推荐 API 速查、章节路由、触发词映射、冲突裁决与豁免协议；
  - 资源目录 `resources/alibaba-java/`：8 章条文、章节索引、项目规约模板。
- **`f2e-spec`**：阿里巴巴前端代码规范执行层技能。
  - 现代化为 Hooks / TypeScript / Vue 3，补齐 P0 安全分级、a11y、性能；
  - 资源目录 `resources/f2e-spec/`：原始 Skill 快照 + ESLint / Prettier / tsconfig 配置参考。
- **`resources/scan-redlines.mjs`**：零依赖、启发式 P0 红线扫描器，支持 `java` / `frontend` 两个 profile 与 `--json` 输出。
- **测试**：`node:test` 覆盖技能注册契约、资源存在性与扫描器正反用例。
- **`NOTICE.md`**：来源、版权与许可声明。

### Changed

- 四个全栈技能接入标准技能：Java / 前端编码细节交给 `alibaba-java-standards` / `f2e-spec`，本文件专注架构、流程、环境与门禁。
- 单体开发门禁 8 条 → 10 条；微服务开发门禁 10 条 → 12 条；新增 P0 扫描与前端 lint/typecheck。
- 四个全栈技能与两个标准技能全部声明 `resourceBase`，原始文档与章节条文可按需读取。
- `apply` 返回组合 disposer，插件卸载时注销全部技能。
- 技能目录重排：原始全栈文档移入 `resources/reference/`，`resources/` 统一承载标准条文、原始文档与扫描器。
- README 重写：6 技能目录、渐进披露、扫描器、安装方式、兼容性与来源声明。

### Fixed

- 修正原 README 声称「`reference/` 可随时对照」但技能未暴露资源路径的问题。
- 补充 npm 未发布时的可用安装方式（GitHub / 本地路径），避免市场命令解析失败。
- 统一技能 description 到 500 字符以内，避免会话技能目录截断关键触发词。

## 0.1.0 — 2026-10-17

### Added

- 首个版本：四个按场景加载的全栈技能（单体 / 微服务 × 开发 / 排查）。
- 四个技能的技术栈硬绑定、四套环境、RBAC、双文档同步与提交前门禁。
- 原始全栈文档完整保留在 `reference/`（0.2.0 起移入 `resources/reference/`）。
