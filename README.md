# dsh-agent-prompts

**dsh-agent-prompts 是一套面向真实交付的 DeepSeek Harness 技能包：13 个技能覆盖全栈单体/微服务开发与排障、阿里 Java/F2E 规约、Spring Boot、Python 工程、Vue 3、微信小程序与移动端、前端视觉设计与资源选型、软件工程流程自动选择，以及从澄清到评审的工程纪律。它把长规范拆成按需加载的渐进披露资源，把 P0 红线、设计反模式检查、测试/真机/审核门禁做成可执行或可核对的门禁；技术版本始终跟随项目 POM/BOM/pyproject/package.json，不硬绑、不强制升级。**

[English](./README.en.md) · 简体中文

[![version](https://img.shields.io/badge/version-0.14.0-4D6BFE)](https://github.com/lw24-1936/dsh-agent-prompts/releases)
[![npm](https://img.shields.io/npm/v/dsh-agent-prompts)](https://www.npmjs.com/package/dsh-agent-prompts)
[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/lw24-1936/dsh-agent-prompts)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![node](https://img.shields.io/badge/node-%3E%3D20-339933)](https://nodejs.org/)
[![DSH Market](https://img.shields.io/badge/DSH%20Market-listed-2EA043)](https://dsh.market/)
[![topic](https://img.shields.io/badge/topic-dsh--plugin-0e7490)](https://github.com/topics/dsh-plugin)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](./CONTRIBUTING.md)

## 30 秒上手

```bash
# DSH Web profile（npm，推荐）
dsh plugin --profile web add dsh-agent-prompts

# GitHub（备用）
dsh plugin --profile web add git+https://github.com/lw24-1936/dsh-agent-prompts.git

# 本地开发
dsh plugin --profile web add file:/path/to/dsh-agent-prompts
```

桌面版：**插件设置 → 安装**，填 `dsh-agent-prompts`（npm）或 GitHub 地址/本地目录；装完刷新页面，技能会出现在技能目录。

> npm 已发布：https://www.npmjs.com/package/dsh-agent-prompts 。DSH Plugin Hub 的「插件中心」索引刷新后即可直接搜索。

## 为什么

原来的规范是几份长文档：单体 1978 行 + 微服务 2719 行 + Java 手册约 2500 行 + 前端规范。直接贴进对话会：

- 挤占上下文，且每次新会话都要重来；
- 开发/排查、单体/微服务、Java/前端混在一起，靠人记该用哪份；
- 大量条文不可判定，真正执行时反而变成噪音。

本插件把它们拆成 **13 个按场景触发的技能**，并做三件事：

1. **渐进披露**：技能正文只放触发、决策表、核心规则、资源索引；长文在 `resources/`，命中哪节读哪节。
2. **可执行化**：P0 红线 + 两个零依赖检查器 + 提交前门禁，把“注意质量”变成能跑的命令。
3. **工程纵深**：不只代码风格，还覆盖 Spring Boot 结构/事务/测试、Vue 3 组件/状态/测试、微信小程序移动端流程与审核、视觉设计评审与交付证据。

## 技能矩阵

| 技能 | 何时加载 | 覆盖 |
|---|---|---|
| `alibaba-java-standards` | 写/改/review Java 或 SQL | P0 红线、三级管控、章节路由、API 速查 |
| `spring-boot-engineering` | Spring Boot 包结构/API/事务/JPA/测试/Modulith | 业务域分包、REST/ProblemDetail、Service 事务、Testcontainers/ArchUnit、Security |
| `python-engineering` | Python 项目/包结构/类型/测试/CLI/Web/数据/打包/安全 | pyproject/src、Ruff/mypy、pytest、asyncio、FastAPI/Django 条件化、P0 安全红线 |
| `f2e-spec` | 写/改/review JS/TS/React/Vue | 格式、Hooks、Vue 示例、SFC 块顺序、安全、a11y、ESLint/Prettier |
| `vue3-engineering` | Vue 3 组件/响应式/composables/Router/Pinia/测试 | 响应式/组件模式、SFC 顺序、生态、Vitest/Playwright、调试索引、反模式 |
| `wechat-miniprogram-engineering` | 微信小程序/WXML/WXSS/页面组件/登录支付/移动适配/提审发布 | 注册→工具→结构→页面/组件→网络/登录/支付→分包/性能→隐私/审核/发布 |
| `frontend-design-craft` | 做/改/评审页面、落地页、后台、设计系统 | brief/视觉方向、设计智能、评审/Finish、多视口浏览器验收、反 AI 味、前端资源工具箱、设计检查器 |
| `software-engineering-process` | 新项目/新模块/大改动、排期、问“用什么流程” | 自动选择算法、流程库、DoR/DoD、证据/审查/交付纪律 |
| `engineering-discipline` | 需求/术语不清、拆 spec/tickets、TDD、难 bug、review/PR、交接 | grill/领域模型、垂直切片、红绿循环、紧反馈回路、双轴评审、PR/研究/交接 |
| `fullstack-monolith-dev` | 单体全栈开发 | Vue + TS + Vite + Pinia / Spring Boot + JDK + MyBatis-Plus + Sa-Token、四套环境、RBAC、双文档、门禁 |
| `fullstack-monolith-debug` | 单体故障 | 500/401/403/404、数据不一致、慢查询、中间件 |
| `fullstack-microservice-dev` | 微服务开发 | Nacos / Gateway / OpenFeign / Sentinel / Seata、Maven 多模块、拆分/网关/事务 |
| `fullstack-microservice-debug` | 微服务链路故障 | 注册失败、网关 404、Feign 超时、熔断、Seata、MQ 堆积 |

**组合方式**：全栈技能管架构/技术栈/门禁；Java/Spring 写法交给 `alibaba-java-standards` / `spring-boot-engineering`；Python 工程交给 `python-engineering`；前端/Vue 写法交给 `f2e-spec` / `vue3-engineering`；微信小程序交给 `wechat-miniprogram-engineering`（移动端设计与资源可联动 `frontend-design-craft`）；页面视觉与设计评审交给 `frontend-design-craft`；流程选择交给 `software-engineering-process`；流程内的澄清、spec、TDD、调试、评审交给 `engineering-discipline`。

## 它如何工作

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
        ├── resources/engineering/         证据/审查/交付/简化
        ├── resources/templates/           PROCESS/REQUIREMENTS/DESIGN/REVIEW/DELIVERY
        └── resources/scan-redlines.mjs    P0 红线扫描器
```

- `lib/index.js` 用 `ctx.skills.register` 注册；每个技能声明 `resourceBase`，DSH 加载时给出资源基准目录。
- 技能正文不复制长文；模型按索引读取需要的文件，避免一次塞满上下文。
- 运行时零依赖、不访问网络；扫描器/设计检查器只读本地文件。
- 可选 `only` / `disabled` 控制注册哪些技能，见 [架构文档](./docs/ARCHITECTURE.md)。

## 流程自动选择

`software-engineering-process` 开工前读项目约束（需求稳定性、合规/安全、合同/交付节奏、团队规模、存量占比、反馈通道），按**硬约束优先**自动选择：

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
用 software-engineering-process 判断这个项目该用什么流程
用 engineering-discipline 先澄清这个需求，写 spec 并拆成 tickets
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
| [ARCHITECTURE.md](./docs/ARCHITECTURE.md) | 插件注册、渐进披露、配置、兼容性 |
| [SCANNER.md](./docs/SCANNER.md) | 红线扫描器完整规则/配置/baseline |
| [DESIGN-CHECK.md](./docs/DESIGN-CHECK.md) | 设计检查器用法/规则/限制 |
| [TRIGGER-MATRIX.md](./docs/TRIGGER-MATRIX.md) | 25 条触发样例与重叠处理 |
| [前端资源工具箱](./resources/frontend-design/toolbox.md) | 布局/配色/字体/图标/头像/组件/动效/Shader 工具与选型 |
| [设计智能](./resources/frontend-design/design-intelligence.md) | 产品类型→设计系统/风格/色板/字体/反模式 |
| [评审与 Finish](./resources/frontend-design/polish-and-review.md) | 变更范围评审/视口审计/Floor-Reflex-Finish/fresh-context |
| [设计 Skill 比对](./docs/DESIGN-SKILL-CALIBRATION.md) | 5 个来源逐文件比对、缺失/过度概括/不照搬清单 |
| [mattpocock/skills 审查](./docs/MATTPOCOCK-SKILLS-REVIEW.md) | 工程纪律来源、吸收映射、风险与不复制清单 |
| [前端资源工作流](./resources/frontend-design/workflow.md) | 从 brief 到验收的资源使用顺序 |
| [资源来源与许可](./resources/frontend-design/SOURCES.md) | 第三方资源许可清单与记录模板 |
| [微信小程序资源](./resources/wechat-miniprogram/README.md) | 开发流程/框架/移动规范/隐私审核发布/官方来源 |
| [Python 工程资源](./resources/python/README.md) | 项目结构/类型/测试/CLI/Web/数据/安全/官方来源 |
| [REFERENCE-SKILL-ANALYSIS.md](./docs/REFERENCE-SKILL-ANALYSIS.md) | 8 个参考 Skill 的吸收映射与“未照搬”清单 |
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

npm 已发布 `dsh-agent-prompts`，但 DSH Plugin Hub / DSH Market 的索引可能尚未刷新。可以直接用：

```bash
dsh plugin --profile web add dsh-agent-prompts
```

若索引仍未更新，用 GitHub 方式安装。详见 [PUBLISH.md](./PUBLISH.md)。
</details>

<details>
<summary><b>npm 包怎么装？</b></summary>

```bash
# DSH 插件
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
- 0.6.0 起参考的 8 个公开 Skill/仓库及“未照搬”清单：[REFERENCE-SKILL-ANALYSIS.md](./docs/REFERENCE-SKILL-ANALYSIS.md)。
- 完整第三方声明：[NOTICE.md](./NOTICE.md)。

---

如果这个插件帮你少贴了几次长提示词，欢迎 star、提 issue 或按 [CONTRIBUTING.md](./CONTRIBUTING.md) 贡献。
