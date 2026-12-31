# dsh-agent-prompts

> 面向真实交付的**完整软件开发技能包**：技术栈无关的架构、流程、工程纪律与 AI 辅助工程，加上按需加载的语言/框架专项。

**dsh-agent-prompts 是一套面向真实交付的 DeepSeek Harness 技能包：21 个技能覆盖软件架构、需求澄清与工程纪律、TDD/调试/评审/交付、软件工程流程、AI 辅助工程、安全助手（Trivy）、Ponytail 极简交付/质量审计、Huashu Design 高保真设计交付、前端设计/规范与 Kubai Icons 图标选型、Python、Java/Spring、Vue、微信小程序（含 AI 开发模式生成/校验）等。Spring Boot、Vue 3、微信小程序是内置专项，不是使用前提；Go/Rust/.NET/Kotlin/Swift/Node 等项目使用通用架构/流程/纪律技能 + 项目现有约定。它把长规范拆成按需加载的渐进披露资源，把 P0 红线、设计反模式检查、测试/真机/审核门禁做成可执行或可核对的门禁；技术版本始终跟随项目 POM/BOM/pyproject/package.json/go.mod 等，不硬绑、不强制升级。**

[English](./README.en.md) · 简体中文

[![version](https://img.shields.io/badge/version-0.20.1-4D6BFE)](https://github.com/lw24-1936/dsh-agent-prompts/releases)
[![npm](https://img.shields.io/npm/v/dsh-agent-prompts)](https://www.npmjs.com/package/dsh-agent-prompts)
[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/lw24-1936/dsh-agent-prompts)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![node](https://img.shields.io/badge/node-%3E%3D20-339933)](https://nodejs.org/)
[![DSH Market](https://img.shields.io/badge/DSH%20Market-listed-2EA043)](https://dsh.market/)
[![topic](https://img.shields.io/badge/topic-dsh--plugin-0e7490)](https://github.com/topics/dsh-plugin)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](./CONTRIBUTING.md)

## 30 秒上手

> **版本说明**：当前仓库为 `dsh-agent-prompts@0.20.1`（含 `frontend-design-craft` 默认中高密度间距规范）；npm 最新公开版本为 `0.20.0`（21 个技能）。要获取 0.20.1 的间距规范，请用 GitHub 或本地源码安装；npm 更新后再用 npm 命令。

```bash
# DSH Web profile（npm，公开最新 0.20.0）
dsh plugin --profile web add dsh-agent-prompts

# GitHub（当前仓库 0.20.1，含最新间距规范）
dsh plugin --profile web add git+https://github.com/lw24-1936/dsh-agent-prompts.git

# 本地开发 / 本地发布包
dsh plugin --profile web add file:/path/to/dsh-agent-prompts
```

桌面版：**插件设置 → 安装**，填插件名 `dsh-agent-prompts`（npm 0.20.0）或 GitHub 地址 / 本地目录（0.20.1）；装完刷新页面，技能会出现在技能目录。

> npm 已发布（最新 `0.20.0`）：https://www.npmjs.com/package/dsh-agent-prompts 。当前仓库 `0.20.1` 的间距规范待发布；DSH Plugin Hub 的「插件中心」索引刷新后即可直接搜索 npm 包。

## 为什么

原来的规范是几份长文档：单体 1978 行 + 微服务 2719 行 + Java 手册约 2500 行 + 前端规范。直接贴进对话会挤占上下文、把不同技术栈混在一起、让大部分条文变成噪音。

本插件把「完整软件开发」拆成 **21 个按场景触发的技能**，并做四件事：

1. **技术栈无关的通用层**：软件架构、流程选择、需求澄清/领域模型/spec/TDD/调试/评审/交接、AI 辅助工程，任何语言/框架都能用。
2. **按需加载的专项层**：Java/Spring、Python、JS/TS、Vue 3、微信小程序、前端视觉与设计系统；通过 `pom.xml`、`pyproject.toml`、`package.json` 等自动判断，不把某一栈强加给所有项目。
3. **渐进披露**：技能正文只放触发、决策表、核心规则、资源索引；长文在 `resources/`，命中哪节读哪节。
4. **可执行化**：P0 红线、两个零依赖检查器、测试/真机/审核/设计验收门禁；技术版本跟随项目，不硬绑。

## 适用范围（先看这里）

| 场景 | 使用方式 |
|---|---|
| 任意语言/框架的新项目/新模块 | `software-architecture` + `engineering-discipline`（+ `software-engineering-process` 选流程） |
| Go / Rust / .NET / Kotlin / Swift / Node / 其他 | 通用架构/流程/纪律技能 + 项目现有规范；没有对应专项技能时不强行套 Java/Spring/Vue |
| Python 项目/CLI/Web/数据/自动化 | `python-engineering` |
| Java/Spring Boot（单体/微服务） | `alibaba-java-standards` + `spring-boot-engineering` + 对应 fullstack 技能 |
| 前端（React/Next/原生/Django 模板等） | `f2e-spec` + `frontend-design-craft`；Vue 3 额外加载 `vue3-engineering` |
| 前端功能图标/图标库选型（去 emoji、统一风格） | `kubai-icons`（Kubai Icons MIT 图标/包；由 `frontend-design-craft` 优先联动；已有体系沿用） |
| 高保真跨媒介设计交付（三方向初稿、PPT/PPTX、信息图、小红书、App Store 图、动画视频） | `huashu-design`（高保真设计生产；日常网页/设计系统仍联 `frontend-design-craft`） |
| 微信小程序/移动端 | `wechat-miniprogram-engineering`（+ `frontend-design-craft`） |
| 小程序 AI 开发模式：原子接口/技能分包/真机校验 | `wxa-skills-generate` → `wxa-skills-validate`（官方 MIT 引擎，需源码/开发者工具/AI 开发模式） |
| 配置 AGENTS.md/技能/子代理/MCP/长会话 | `agentic-engineering` |
| 依赖/镜像/IaC/密钥/许可证安全扫描、SBOM、漏洞分诊 | `security-assistant`（Trivy，需本机/CI 安装；不自动下载） |
| 需要澄清需求、写 spec、TDD、排难 bug、评审/PR/交接 | `engineering-discipline` |
| 要求最简方案/YAGNI/去臃肿，或按 Ponytail 做量评审/审计/债务/任务到 PR | `ponytail` |

**Spring Boot + Vue 是内置的深度专项，不是插件的前提或默认架构。**

## 技能矩阵

### 通用工程层（技术栈无关）

| 技能 | 何时加载 | 覆盖 |
|---|---|---|
| `software-architecture` | 新系统/模块、接口/数据/一致性/可靠性/安全/部署设计、架构评审 | 质量属性、模块边界、单体/服务取舍、API/事件契约、数据所有权、可靠性/可观测性、安全、CI/CD |
| `software-engineering-process` | 新项目/新模块/大改动、排期、问“用什么流程” | 自动选择算法、流程库、DoR/DoD、证据/审查/交付纪律 |
| `engineering-discipline` | 需求/术语不清、拆 spec/tickets、TDD、难 bug、review/PR、交接 | grill/领域模型、垂直切片、红绿循环、紧反馈回路、双轴评审、PR/研究/交接 |
| `agentic-engineering` | 配置 AGENTS.md/技能/子代理/MCP、长会话、跨模型/多代理 | 上下文/记忆、技能设计、子代理/编排、工具最小权限、计划→执行→验证 |
| `security-assistant` | 依赖/镜像/IaC/K8s/密钥/许可证扫描、SBOM、CI 安全门禁、漏洞分诊 | Trivy 目标/扫描器、SARIF/JSON、分诊/修复/重扫、VEX/ignore、离线/供应链 |
| `ponytail` | 最简方案/YAGNI/去臃肿；关联代码的 review/whole-repo audit；shortcut 债务；显式授权 task-to-pr | 六级最小改动阶梯、lite/full/ultra、错误/风险/规模优先、具体案例 finding、只读审计/账本、fresh reviewer 循环 |

### 技术栈专项（按项目加载）

| 技能 | 何时加载 | 覆盖 |
|---|---|---|
| `alibaba-java-standards` | 写/改/review Java 或 SQL | P0 红线、三级管控、章节路由、API 速查 |
| `spring-boot-engineering` | Spring Boot 包结构/API/事务/JPA/测试/Modulith | 业务域分包、REST/ProblemDetail、Service 事务、Testcontainers/ArchUnit、Security |
| `python-engineering` | Python 项目/包结构/类型/测试/CLI/Web/数据/打包/安全 | pyproject/src、Ruff/mypy、pytest、asyncio、FastAPI/Django 条件化、P0 安全红线 |
| `f2e-spec` | 写/改/review JS/TS/React/Vue | 格式、Hooks、Vue 示例、SFC 块顺序、安全、a11y、ESLint/Prettier |
| `vue3-engineering` | Vue 3 组件/响应式/composables/Router/Pinia/测试 | 响应式/组件模式、SFC 顺序、生态、Vitest/Playwright、调试索引、反模式 |
| `wechat-miniprogram-engineering` | 微信小程序/WXML/WXSS/页面组件/登录支付/移动适配/提审发布 | 注册→工具→结构→页面/组件→网络/登录/支付→分包/性能→隐私/审核/发布 |
| `wxa-skills-generate` | 把小程序页面能力做成 AI 原子接口/技能分包 | Tencent 官方：澄清→源码/鉴权/JSAPI→原子接口设计→skills/ 生成→配置；敏感接口默认不暴露；只生成，交棒 validate |
| `wxa-skills-validate` | 校验/修复小程序 AI skills 产物 | Tencent 官方：V001–V021 静态+preview、真机 execute、组件 render 5 项核对、report/DELIVERY；敏感接口默认不执行 |
| `frontend-design-craft` | 做/改/评审页面、落地页、后台、设计系统 | brief/视觉方向、设计智能、默认中高密度间距、评审/Finish、多视口浏览器验收、反 AI 味、前端资源工具箱、设计检查器；功能图标联动 `kubai-icons` |
| `kubai-icons` | 前端功能图标选型/接入、统一图标库、去 emoji 图标；用户提到 Kubai Icons | layered/duotone/line、React/Vue/Svelte/Solid/核心/静态 SVG、`catalog.json` 3168+822+1463 名称表、props/trigger/a11y/许可边界；不编造导出、不擅自装依赖、已有体系沿用 |
| `huashu-design` | 高保真视觉交付：落地页/原型、PPT/PPTX、信息图/长图、小红书、App/小程序界面原型、App Store 图、动画视频、设计评审；花叔/huashu/三方向 | 七窄桥（事实/真实资产/三方向/画面先行/诚实可读/逐屏打磨/验证）、六候选三方向、原生 PPTX 与媒介规格、八问打磨/六维评审、DSH gate/子代理；不随包上游脚本/样张、不自动安装/发布 |
| `fullstack-monolith-dev` | 单体全栈开发 | Vue + TS + Vite + Pinia / Spring Boot + JDK + MyBatis-Plus + Sa-Token、四套环境、RBAC、双文档、门禁 |
| `fullstack-monolith-debug` | 单体故障 | 500/401/403/404、数据不一致、慢查询、中间件 |
| `fullstack-microservice-dev` | 微服务开发 | Nacos / Gateway / OpenFeign / Sentinel / Seata、Maven 多模块、拆分/网关/事务 |
| `fullstack-microservice-debug` | 微服务链路故障 | 注册失败、网关 404、Feign 超时、熔断、Seata、MQ 堆积 |

**组合方式**：先加载 `software-architecture`（怎么设计）与 `software-engineering-process`（怎么组织流程）；执行中用 `engineering-discipline`（澄清/spec/TDD/调试/评审）；Agent 配置与长任务用 `agentic-engineering`；要求最简/YAGNI/审计/债务/任务到 PR 时用 `ponytail`。语言/框架专项按项目叠加：Java/Spring 用 `alibaba-java-standards` / `spring-boot-engineering`；Python 用 `python-engineering`；前端用 `f2e-spec` / `frontend-design-craft`，Vue 3 再叠加 `vue3-engineering`；微信小程序用 `wechat-miniprogram-engineering`。没有对应专项技能时，不强行套用某一栈，按项目现有规范和构建/测试命令执行。

## 它如何工作

### 架构总览

![dsh-agent-prompts 插件架构：DSH 宿主技能服务、插件入口、21 个技能、资源层与可执行门禁五层结构](./docs/images/dsh-architecture.png)

*图 1｜插件架构。自上而下依次是：DSH 宿主 `skills` 服务 → 插件入口 `lib/index.js` → 21 个技能正文与 18 个资源目录 → 30 条红线规则/7 条设计规则 → 交付。实线箭头表示激活/注册、按资源索引读取、执行自检与提交前扫描。*

**读图要点：**

1. 插件通过 `inject: ['skills']` 依赖 DSH 技能服务，在 `apply(ctx, config)` 中注册技能；没有 `skills` 服务则不激活。
2. 技能正文只保留触发条件、决策表、核心规则、资源索引与自检；细节在 `resources/`，由模型按需读取，避免一次塞满上下文。
3. `lib/index.js` 用 `ctx.skills.register` 注册；每个技能声明 `resourceBase`，DSH 加载时给出资源基准目录。
4. 运行时零依赖、不访问网络；扫描器/设计检查器只读本地文件。可选 `only` / `disabled` 控制注册哪些技能，见 [架构文档](./docs/ARCHITECTURE.md)。

从目录视角看，技能与资源的对应关系如下：

```text
skills/<name>.md         触发条件 + 决策表 + 核心规则 + 资源索引 + 自检
        │
        ├── resources/alibaba-java/        Java 手册拆分章节
        ├── resources/f2e-spec/            F2E 原文 + 工具链
        ├── resources/spring-boot/         架构/API/JPA/测试/Modulith/Security
        ├── resources/python/              pyproject/类型/测试/CLI/Web/数据/安全
        ├── resources/vue3/                响应式/组件/生态/调试
        ├── resources/wechat-miniprogram/  流程/框架/WXML/WXSS/移动规范/审核发布
        ├── resources/frontend-design/     brief/评审/浏览器验收/设计检查器
        ├── resources/architecture/        质量属性/边界/API/数据/可靠性/安全/交付
        ├── resources/agentic-engineering/ 上下文/技能/子代理/MCP/验证/跨模型
        ├── resources/security-assistant/  Trivy 扫描/分诊/CI 供应链/反模式
        ├── resources/wechat-ai-mode/     官方 wxa-skills-generate/validate 完整规则/refs/scripts
        ├── resources/ponytail/           最小改动/评审审计/债务/task-to-pr/反模式
        ├── resources/kubai-icons/        Kubai Icons catalog/用法/许可（MIT 图标元数据）
        ├── resources/huashu-design/     高保真设计流程/媒介规格/打磨评审/反模式/许可
        ├── resources/engineering/         证据/审查/交付/简化 + 澄清/领域/TDD/评审/交接
        ├── resources/templates/           PROCESS/REQUIREMENTS/DESIGN/REVIEW/DELIVERY
        └── resources/scan-redlines.mjs    P0 红线扫描器
```

- `lib/index.js` 用 `ctx.skills.register` 注册；每个技能声明 `resourceBase`，DSH 加载时给出资源基准目录。
- 技能正文不复制长文；模型按索引读取需要的文件，避免一次塞满上下文。
- 运行时零依赖、不访问网络；扫描器/设计检查器只读本地文件。
- 可选 `only` / `disabled` 控制注册哪些技能，见 [架构文档](./docs/ARCHITECTURE.md)。

## 一次请求如何加载技能

![一次请求的技能加载流程：用户 prompt、扫描 21 个技能描述、判断命中、按需加载技能正文和资源、执行、自检与交付](./docs/images/dsh-skill-load-flow.png)

*图 2｜一次请求的技能加载流程。未命中时按项目现有约定执行；命中后只加载对应技能正文，需要细节再按资源索引读取，最后经过自检/门禁再交付。*

- **先匹配，再加载**：模型先扫描 21 个技能的 `description` / `whenToUse`（触发词与场景），判断是否命中；未命中就按项目现有约定执行，不加载技能。
- **渐进披露**：命中后读取 `skills/<name>.md`（触发条件、决策表、核心规则）；需要细节时再读取 `resources/<domain>/` 下对应文件，不是一次性把所有长文塞进上下文。
- **执行后验证**：写代码、评审、排障或设计后，先做技能自检，再按需运行可执行门禁；静态检查不替代实际测试、浏览器验收或真机验证。

## 流程自动选择

`software-engineering-process` 开工前读项目约束（需求稳定性、合规/安全、合同/交付节奏、团队规模、存量占比、反馈通道），按**硬约束优先**自动选择：

![开发流程自动选择：合规、合同、不确定性、需求变化、运维与兜底条件依次判断 V-Model、增量、Spiral、Scrum、Kanban、轻量迭代](./docs/images/dsh-process-select.png)

*图 3｜开发流程自动选择（`software-engineering-process`）。按硬约束自上而下判断，命中第一个「是」即选定；全部不命中才落到 1–3 人一次性/内部工具的轻量迭代。*

| 条件 | 主流程 |
|---|---|
| 高合规/安全/审计 | V-Model / 阶段门禁瀑布（阶段内可迭代） |
| 固定总价/固定范围 | 增量交付 + 基线 + 变更控制 |
| 高不确定性/未验证技术 | Spiral / 迭代式发现 |
| 持续产品、需求常变 | Scrum |
| 运维/存量维护/持续流入 | Kanban + DevOps |
| 1–3 人一次性/内部工具 | 轻量迭代 |

输出「流程选择 + 依据 + 节奏 + 产物 + 门禁 + 何时重选」，然后直接执行；缺少关键事实才问，最多 3 个问题，且问事实不问“想用 Scrum 还是瀑布”。用 [PROCESS.md](./resources/templates/PROCESS.md) 记录。

## 微信小程序与移动端

新增 `wechat-miniprogram-engineering`，覆盖原生微信小程序从开发到上线的完整流程：

```text
注册/AppID → 类目/资质/隐私 → 开发者工具 → 工程结构
→ 页面/组件 → 网络/登录/支付 → 分包/性能
→ 真机/隐私/审核 → 发布/灰度/监控
```

- **框架**：WXML/WXSS/JS/TS、`app.json`、App/Page/Component 生命周期、`setData`、路由、请求、登录、支付；不把 Web/Vue 写法套到 WXML。
- **移动规范**：375/390 设计基准、`rpx`、安全区、热区约 7–9mm（实现常用 ≥44px）、导航/tabBar、四态、字体缩放/适老化、无障碍、PC/平板/折叠屏。
- **质量与发布**：主包/分包、按需注入、真机调试 2.0、弱网、隐私/授权、常见拒绝情形、灰度/回滚/监控。
- **跨端**：Taro/uni-app 框架层按框架文档；真机、隐私、审核仍按小程序规范；普通 H5/PC 页面用 `f2e-spec`/`vue3-engineering`。

资源：[流程](./resources/wechat-miniprogram/workflow.md) · [框架](./resources/wechat-miniprogram/framework.md) · [移动规范](./resources/wechat-miniprogram/mobile-standards.md) · [质量/审核/发布](./resources/wechat-miniprogram/quality-and-release.md) · [官方来源](./resources/wechat-miniprogram/SOURCES.md)

官方文档：[开发指南](https://developers.weixin.qq.com/miniprogram/dev/framework/) · [设计指南](https://developers.weixin.qq.com/miniprogram/design/) · [开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools.html) · [运营规范](https://developers.weixin.qq.com/miniprogram/product/) · [常见拒绝情形](https://developers.weixin.qq.com/miniprogram/product/reject.html)

## 两个可执行门禁

### 1. Java / 前端 P0 红线扫描器

```bash
# Java（默认 P0 失败）
node "<资源目录>/scan-redlines.mjs" --profile java --root .

# 只扫 git 改动
node "<资源目录>/scan-redlines.mjs" --profile java --changed-only --root .

# 存量仓库：先建基线，只拦新增
node "<资源目录>/scan-redlines.mjs" --profile java --write-baseline .dsh/redlines-baseline.json --root .
node "<资源目录>/scan-redlines.mjs" --profile java --baseline .dsh/redlines-baseline.json --root .

# 前端 / SARIF / GitHub 注解
node "<资源目录>/scan-redlines.mjs" --profile frontend --root .
node "<资源目录>/scan-redlines.mjs" --profile java --root . --format sarif
```

安装到项目 devDependencies 后也可用 bin：

```bash
npx dsh-agent-prompts-scan --profile java --changed-only --root .
```

![扫描器终端演示](./docs/assets/scan-demo.svg)

覆盖：Java 线程池/日期/SQL 拼接/空 catch/资源/ThreadLocal 等；前端 eval、v-html、外链 noopener、v-for key、Vue SFC 块顺序（`template → script → style`）等。它是正则级启发式，正式门禁仍用 P3C / PMD / ESLint 与人工 review；完整规则见 [SCANNER.md](./docs/SCANNER.md)。

### 2. 设计反模式检查器

```bash
node "<资源目录>/frontend-design/check-design.mjs" --root . --fail-on P1
```

只查低误报项：紫色渐变、`transition: all`、lorem ipsum、图片缺 alt、可点击 div、`outline: none`、`z-index: 9999`。**不判断好看**，不能替代多视口浏览器验收；规则与限制见 [DESIGN-CHECK.md](./docs/DESIGN-CHECK.md)。

安装到 devDependencies 后也可用 bin：

```bash
npx dsh-agent-prompts-design --root . --fail-on P1
```

## 快速示例

```text
用 software-architecture 设计这个 Go 服务的模块边界、API 和数据一致性
用 engineering-discipline 先澄清这个需求，写 spec 并拆成 tickets
用 agentic-engineering 优化这个项目的 AGENTS.md 和子代理审查流程
用 security-assistant 扫描依赖、密钥和容器镜像，输出修复优先级
用 wxa-skills-generate 把商品检索和订单管理做成小程序 AI 的 SKILL
用 wxa-skills-validate 校验 ./skills 目录并跑通原子接口/组件
用 ponytail 按最简方案修这个 bug，并指出可以删掉的代码
用 ponytail audit 审这个仓库，只报有具体触发案例的问题
用 kubai-icons 给这个 React 页面挑一套导航和工具栏功能图标并接入
用 huashu-design 给这个产品做一个高保真落地页：先给三个方向初稿我再选
用 software-engineering-process 判断这个项目该用什么流程
用 technology-specific 技能前先检测项目技术栈
用 spring-boot-engineering 设计这个模块的 API 和测试
用 python-engineering 重构这个包的配置和测试
用 alibaba-java-standards 检查这个 Service
用 vue3-engineering 重构这个 composable
用 wechat-miniprogram-engineering 搭一个带登录/支付的小程序
用 f2e-spec 审查这个 Vue 页面
用 frontend-design-craft 评审这个落地页
用 fullstack-microservice-dev 规范帮我搭骨架
用 fullstack-monolith-debug 流程排查这个 500
```

> 没有专门的 Go/Rust/.NET/Kotlin/Swift/Node 技能时，用 `software-architecture` + `engineering-discipline` + `agentic-engineering`，代码风格/构建/测试命令跟随项目；不要为了用插件强行改成 Spring Boot + Vue。

更完整的触发样例（含“哪个技能优先”）见 [TRIGGER-MATRIX.md](./docs/TRIGGER-MATRIX.md)。

## 配置

```yaml
# profile 的 cordis 配置（按实际位置调整）
dsh-agent-prompts:
  only: [spring-boot-engineering, vue3-engineering]
  # 或
  disabled: [fullstack-microservice-debug]
```

- 必须是字符串数组；非法类型忽略并 warn；重复名去重；未知名 warn。
- `only` 优先于 `disabled`；不传时注册全部。
- 详见 [ARCHITECTURE.md](./docs/ARCHITECTURE.md)。

## 版本策略：不锁技术版本

- Spring Boot / Spring Cloud / JDK / Vue / MySQL / ESLint / TypeScript 等，以项目 `pom.xml` / `build.gradle` / `package.json` / 父 POM / BOM 为准。
- 示例中的版本只说明兼容关系，不是升级指令；没有版本信息时先问用户。
- Vue 2 / Boot 2 / JDK 8/11/17 等项目不因加载技能而被要求迁移；技能给等价写法。
- 本包自身 Node 下限见 `package.json`；DSH 宿主可能要求更高。

## 项目接入

把 [resources/AGENTS.snippet.md](./resources/AGENTS.snippet.md) 追加到项目根 `AGENTS.md`，让 agent 进入项目就知道加载哪些技能、提交前跑什么检查。片段包含：

- Java/Spring/前端/Vue/设计/流程的加载规则；
- “被触碰代码”的 git 判定；
- 扫描器/设计检查器命令；
- 交付证据与不假报要求。

流程选择用 [PROCESS.md](./resources/templates/PROCESS.md) 记录；需求/设计/审查/交付分别用 [REQUIREMENTS](./resources/templates/REQUIREMENTS.md)、[DESIGN](./resources/templates/DESIGN.md)、[REVIEW](./resources/templates/REVIEW.md)、[DELIVERY](./resources/templates/DELIVERY.md)。

## 文档

| 文档 | 内容 |
|---|---|
| [AGENTS.md](./AGENTS.md) | 本仓库的 agent 维护指南（命令、技能编写、发布） |
| [icon.svg](./icon.svg) | DSH 插件图标（36×36 透明 SVG：蓝/青渐变叠层提示卡 + 折角 + `>_`） |
| [ARCHITECTURE.md](./docs/ARCHITECTURE.md) | 插件注册、渐进披露、配置、兼容性 |
| [图示与可编辑源文件](./docs/images/) | 三张架构/加载/流程图的 PNG 与 `.drawio` / `.excalidraw` 源文件 |
| [SCANNER.md](./docs/SCANNER.md) | 红线扫描器完整规则/配置/baseline |
| [DESIGN-CHECK.md](./docs/DESIGN-CHECK.md) | 设计检查器用法/规则/限制 |
| [TRIGGER-MATRIX.md](./docs/TRIGGER-MATRIX.md) | 33 条触发样例与重叠处理 |
| [前端资源工具箱](./resources/frontend-design/toolbox.md) | 布局/配色/字体/图标/头像/组件/动效/Shader 工具与选型 |
| [设计智能](./resources/frontend-design/design-intelligence.md) | 产品类型→设计系统/风格/色板/字体/反模式 |
| [评审与 Finish](./resources/frontend-design/polish-and-review.md) | 变更范围评审/视口审计/Floor-Reflex-Finish/fresh-context |
| [设计 Skill 比对](./docs/DESIGN-SKILL-CALIBRATION.md) | 5 个来源逐文件比对、缺失/过度概括/不照搬清单 |
| [mattpocock/skills 审查](./docs/MATTPOCOCK-SKILLS-REVIEW.md) | 工程纪律来源、吸收映射、风险与不复制清单 |
| [claude-code-best-practice 审查](./docs/CLAUDE-CODE-BEST-PRACTICE-REVIEW.md) | Agentic engineering 来源、84 条技巧筛选、DSH 适配与不复制清单 |
| [Trivy 安全助手审查](./docs/TRIVY-SECURITY-REVIEW.md) | 安全扫描来源、能力/风险/边界、许可证与不复制清单 |
| [微信小程序 AI Skills 审查](./docs/WXA-AI-MODE-SKILLS-REVIEW.md) | 官方 generate/validate 来源、版本不一致、DSH 适配、安全边界与未执行项 |
| [Ponytail 审查](./docs/PONYTAIL-REVIEW.md) | 极简交付/评审/审计/债务/task-to-pr 来源、基准局限、风险与适配 |
| [Ponytail 资源](./resources/ponytail/README.md) | 最小改动/评审审计/债务/task-to-pr/反模式 |
| [Kubai Icons 审查](./docs/KUBAI-ICONS-REVIEW.md) | 图标/包 MIT 与 skill/engine 自定义许可边界、版本/元数据、风险与未测试项 |
| [Kubai Icons 资源](./resources/kubai-icons/README.md) | 常用图标速查、全量名称索引、各栈接入/a11y/许可 |
| [Huashu Design 审查](./docs/HUASHU-DESIGN-REVIEW.md) | 高保真设计来源/许可/安全边界、依赖与未打包内容、未测试项 |
| [Huashu Design 资源](./resources/huashu-design/README.md) | 工作流/Gate、媒介规格、打磨与六维评审、反模式 |
| [微信 AI 开发模式资源](./resources/wechat-ai-mode/README.md) | 官方完整规则/refs/scripts、前置条件、流程与安全边界 |
| [软件架构资源](./resources/architecture/README.md) | 需求/边界/API/数据/可靠性/安全/交付 |
| [Agentic engineering 资源](./resources/agentic-engineering/README.md) | 上下文/记忆/技能/子代理/MCP/验证 |
| [安全助手资源](./resources/security-assistant/README.md) | Trivy 工作流/SBOM/分诊/CI 供应链/离线 |
| [前端资源工作流](./resources/frontend-design/workflow.md) | 从 brief 到验收的资源使用顺序 |
| [资源来源与许可](./resources/frontend-design/SOURCES.md) | 第三方资源许可清单与记录模板 |
| [微信小程序资源](./resources/wechat-miniprogram/README.md) | 开发流程/框架/移动规范/隐私审核发布/官方来源 |
| [Python 工程资源](./resources/python/README.md) | 项目结构/类型/测试/CLI/Web/数据/安全/官方来源 |
| [REFERENCE-SKILL-ANALYSIS.md](./docs/REFERENCE-SKILL-ANALYSIS.md) | 早期 8 个参考 + 后续设计/工程来源的吸收映射与“未照搬”清单 |
| [SKILL-AUTHORING.md](./docs/SKILL-AUTHORING.md) | 技能编写实践 |
| [CHANGELOG.md](./CHANGELOG.md) | 版本变更 |
| [PUBLISH.md](./PUBLISH.md) | 发布/市场提交记录 |
| [CONTRIBUTING.md](./CONTRIBUTING.md) / [SECURITY.md](./SECURITY.md) | 贡献与漏洞报告 |

## 开发与验证

```bash
npm run check        # 语法检查
npm test             # node:test：注册/内容/扫描器/设计检查/tarball
npm run verify       # check + test（提交前必须）
npm pack --dry-run   # 检查打包内容
npm run check:design # 对本仓库跑设计检查器
```

新增/修改技能时同步更新：`lib/index.js`、`test/content.test.mjs`、`test/plugin.test.mjs`、`test/tarball.test.mjs`、README、AGENTS、CHANGELOG。详见 [AGENTS.md](./AGENTS.md)。

## 兼容性

- DSH 需要支持 `ctx.skills.register` 与 `resourceBase`。
- Node.js >= 20（本包自身；DSH 宿主可能要求更高）。
- Windows / macOS / Linux；`--changed-only` 需要 git。

## FAQ

<details>
<summary><b>为什么在 DSH Plugin Hub 的“插件市场”搜不到？</b></summary>

npm 已发布 `dsh-agent-prompts@0.20.0`，但 DSH Plugin Hub / DSH Market 的索引可能尚未刷新。可以直接用：

```bash
dsh plugin --profile web add dsh-agent-prompts
```

若索引仍未更新，用 GitHub 方式安装。详见 [PUBLISH.md](./PUBLISH.md)。
</details>

<details>
<summary><b>npm 包怎么装？</b></summary>

npm 已发布最新版 `0.20.0`（21 个技能）；当前仓库 `0.20.1` 的默认中高密度间距规范待发布。

```bash
# DSH 插件（npm 0.20.0）
dsh plugin --profile web add dsh-agent-prompts

# 只作为项目开发依赖（扫描器/设计检查器）
npm install -D dsh-agent-prompts
npx dsh-agent-prompts-scan --profile java --changed-only --root .
npx dsh-agent-prompts-design --root . --fail-on P1
```

桌面版在「插件设置 → 安装」填 `dsh-agent-prompts`。
</details>

<details>
<summary><b>扫描器/设计检查器会改代码吗？</b></summary>

不会。它们只读本地文件，不执行目标代码，不访问网络；修复需要结合上下文人工完成。
</details>

<details>
<summary><b>它和普通 linter 有什么区别？</b></summary>

P3C/PMD/ESLint 是完整规则引擎；本包是**上下文加载 + 启发式门禁**，负责让 agent 在正确时机加载正确规范，并用少量高价值检查提醒。两者互补，不替代。
</details>

## 许可与致谢

- 插件代码与执行层改写：MIT，见 [LICENSE](./LICENSE)。
- Java 规约：《Java 开发手册（黄山版）》v1.7.1，版权归阿里巴巴集团；封装参考 [Sxuan-Coder/alibaba-java-development-guide](https://github.com/Sxuan-Coder/alibaba-java-development-guide)（MIT）。
- 前端规约：[alibaba/f2e-spec](https://github.com/alibaba/f2e-spec)（MIT）。
- 0.6.0 起参考的早期 8 个公开 Skill/仓库 + 后续设计/工程来源的吸收映射与“未照搬”清单：[REFERENCE-SKILL-ANALYSIS.md](./docs/REFERENCE-SKILL-ANALYSIS.md)（工程纪律与 Agentic engineering 另见各自审查记录）。
- 完整第三方声明：[NOTICE.md](./NOTICE.md)。

---

如果这个插件帮你少贴了几次长提示词，欢迎 star、提 issue 或按 [CONTRIBUTING.md](./CONTRIBUTING.md) 贡献。
