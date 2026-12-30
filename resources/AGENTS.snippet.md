# 项目 AGENTS.md 片段：编码规约与流程自动加载

> 把下面这段追加到项目根 `AGENTS.md`（或 `CLAUDE.md` 等 agent 指令文件），让 agent 在进入项目时就知道该加载哪些技能、提交前跑什么检查。按项目实际情况改路径与命令。

```md
## 编码规约（dsh-agent-prompts）

- 写、改或 review Java/SQL 前，先加载技能 `alibaba-java-standards`，按其「P0 红线」执行；条文按需读 `alibaba-java/01a…09`。Spring Boot 结构/API/事务/JPA/测试同时加载 `spring-boot-engineering`，按需读 `spring-boot/`。
- 写、改或 review Python、新建包/CLI/Web/数据任务前，加载 `python-engineering`；按 `python/` 的 pyproject/类型/测试/安全清单执行，P0 红线（eval/exec、不可信 pickle、shell=True、verify=False、硬编码密钥、裸 except pass）发现即修。
- 写、改或 review 前端（JS/TS/React/Vue，框架版本按项目）前，先加载技能 `f2e-spec`；Vue 3 组件/响应式/Router/Pinia/测试同时加载 `vue3-engineering`，按需读 `vue3/`。Vue SFC 块顺序必须 `template → script setup → style scoped`；违规由 `F2E_SFC_ORDER` 扫描提示。
- 做/改微信小程序、WXML/WXSS、页面/组件、登录/支付、移动端适配或提审发布前，加载 `wechat-miniprogram-engineering`；不要把小程序的 DOM/Vue 写法混用，按 `wechat-miniprogram/` 的流程/框架/移动规范/审核清单执行，真机 iOS+Android 验证。
- 做/改/评审页面、落地页、后台或设计系统前，加载 `frontend-design-craft`；先按 `frontend-design/design-intelligence.md` 定产品/设计系统与默认中高密度间距（内容/工具：卡片内边距 14–18px、卡片间距 10–14px、区块 20–28px；营销/品牌才放宽；卡片间距 < 卡片内边距 < 区块间距），再用 `frontend-design/polish-and-review.md` 做变更范围评审、视口审计、状态工作台/压力测试与 Floor/Reflex/Finish 收尾；UI 改动按 1280/1440/1024/820/768/390/320、八态、键盘/对比度/reduced-motion 验收。
- 前端项目按 `frontend-design/workflow.md` 的顺序选资源：布局（CSS Grid/Layout Generator）→ 颜色（uiGradients/SexyBlue）→ 字体（freefonts.space）→ 图标/头像（IconPark/DiceBear）→ 组件（shadcn/Magic UI/Uiverse/LeiBox）→ 动效/Shader（Anime.js/Shaders）；来源与许可见 `frontend-design/SOURCES.md`，不确认不装依赖。
- 开始新项目/新模块/大改动前，先加载 `software-engineering-process`，由它按项目约束自动选择开发流程；不要先问用户选 Scrum 还是瀑布。
- 需求/术语不清、要写 spec/拆 tickets、做 TDD、诊断难 bug、review 分支/PR 或交接时，加载 `engineering-discipline`；按 `engineering/` 的澄清、领域模型、垂直切片、双轴评审清单执行。
- 新建系统/模块、设计接口/数据/一致性/可靠性/安全/部署，或做架构评审时，加载 `software-architecture`；先用通用架构方法，再按项目技术栈加载专项（Java/Spring/Python/前端/小程序等），不要强行套 Spring Boot + Vue。
- 配置本文件的 AGENTS.md、技能/子代理/MCP、管理长会话或设计 AI 开发流程时，加载 `agentic-engineering`；保持本文件简短、命令可执行、规则可强制。
- 依赖/容器镜像/IaC/K8s/密钥/许可证安全扫描、SBOM、CI 安全门禁或漏洞分诊时，加载 `security-assistant`；先确认已授权且本机/CI 有 Trivy（不自动下载/安装），报告脱敏，不自动修复/升级/提交。
- 把小程序页面能力改造成 AI 开发模式（`wx.modelContext` 原子接口/技能分包 `skills/`）时，先 `wxa-skills-generate`（需源码/澄清/开发者工具），生成后必须交棒 `wxa-skills-validate`；不自动执行敏感接口/提交/发布。
- 用户要求最简方案/YAGNI/去臃肿，或按 Ponytail 做关联代码 review/全仓 audit/shortcut 债务/任务到 PR 时，加载 `ponytail`；极简不得削减校验/安全/错误处理/可访问性/必要测试，review/audit 只报有具体触发案例的 finding。
- 前端功能图标（导航/按钮/工具栏/表单/空态/状态）优先加载 `kubai-icons`（Kubai Icons 开源图标库，MIT 图标/包）：先选 layered/duotone/line 一种风格，按 `kubai-icons/catalog.json` 查证名称，按项目栈接入；已有图标体系沿用，不编造导出、不自动装依赖、不复制/执行受限 style 引擎。
- 需要高保真视觉交付（三方向真实初稿、网页/原型、原生可编辑PPTX、信息图、小红书、App Store 图、动画视频、设计评审）时加载 `huashu-design`：事实/真实资产先行，三方向由用户选，画面先行，逐屏截图打磨；不自动安装/生成/上传/发布，不把未打包的上游脚本当已运行。
- 技术版本以项目 `pom.xml` / `build.gradle` / `pyproject.toml` / `package.json` / 父 POM / BOM 为准；Python 还要看 `requires-python` 与锁文件；不要求升级，没有版本信息时先问用户。
- 修复线上问题时同样受 P0 约束：不得用「先让它不报错」绕过空 catch、SQL 拼接、线程池红线。
- 「被本次改动触碰的代码」= `git diff --name-only` + `git diff --cached --name-only` + 新增未跟踪文件；P0 在这份清单内发现即修复，P1 只约束新增/重写行。
- 交付前按技能资源 `engineering/delivery.md` 分开记录实现/编译/测试/审查/提交/推送/部署/验收；测试通过不等于已上线；不删断言、不跳测试、不假报完成。
- 提交前跑（`<资源目录>` 替换为技能加载时给出的 base directory；若项目已 `npm i -D dsh-agent-prompts`，可改用 `npx dsh-agent-prompts-scan`）：
  `node "<资源目录>/scan-redlines.mjs" --profile java --changed-only --root .`
  `node "<资源目录>/scan-redlines.mjs" --profile frontend --changed-only --root .`
  存量仓库第一次用 `--write-baseline .dsh/redlines-baseline.json` 建立基线，之后用 `--baseline` 只拦新增问题。
- 项目自定义规约放 `.dsh/java-standards.md`（可从技能资源 `alibaba-java/project-template.md` 复制）；团队规约可以覆盖风格，但不能关闭 P0。
```

## 说明

- 技能名必须与目录中的完全一致：`alibaba-java-standards`、`spring-boot-engineering`、`python-engineering`、`f2e-spec`、`vue3-engineering`、`wechat-miniprogram-engineering`、`wxa-skills-generate`、`wxa-skills-validate`、`frontend-design-craft`、`kubai-icons`、`huashu-design`、`software-engineering-process`、`engineering-discipline`、`ponytail`、`software-architecture`、`agentic-engineering`、`security-assistant`、`fullstack-monolith-dev`、`fullstack-monolith-debug`、`fullstack-microservice-dev`、`fullstack-microservice-debug`。
- 作为 DSH 插件安装时，扫描器在技能资源目录的 `scan-redlines.mjs`；只有把本包装进项目 devDependencies 时才有 `dsh-agent-prompts-scan` 这个 bin。
- 扫描器是启发式提示，正式门禁仍以 P3C / PMD / ESLint 与人工 review 为准。
