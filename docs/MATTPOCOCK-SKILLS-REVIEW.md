# mattpocock/skills 审查与吸收记录

> 审查日期：2026-12-19。来源：[mattpocock/skills](https://github.com/mattpocock/skills)，MIT，commit `349eb107553f051004ac8fb48323ba4e0e804193`（2026-12-18）。

## 1. 拉取与范围

- 拉取方式：codeload ZIP（约 407 KB）；副本在工作区临时目录，审查完成后已删除，不进入插件。
- 仓库结构：40 个 skill 目录（engineering 20、productivity 8、in-progress 9、misc 3）；README 列出的 promoted 集合为 28 个。
- 阅读：README、SCOPE、GLOSSARY、AGENTS、LICENSE，以及 19 个核心 SKILL.md：
  `grilling`、`domain-modeling`、`codebase-design`、`grill-with-docs`、`improve-codebase-architecture`、`tdd`、`diagnosing-bugs`、`code-review`、`to-spec`、`to-tickets`、`implement`、`pr`、`research`、`prototype`、`handoff`、`writing-for-agents`、`wizard`、`triage`、`wayfinder`。
- 未逐个执行其脚本/子代理；它们是 Claude Code 风格的工作流说明，本次按**方法层**审查并改写。

## 2. 方法和质量判断

值得吸收的部分：

- 设计树 / frontier 式澄清；事实由 agent 查、决定由用户做。
- `GLOSSARY.md` + ADR 的领域建模；术语冲突/边界场景压力测试。
- spec 模板和 tracer-bullet 垂直切片、blocker 边、expand–contract 宽重构。
- TDD 的 seam、垂直循环、四类反模式（实现耦合/同义反复/mock drift/横向切片）。
- 诊断 bug 的紧反馈回路、最小化、可证伪假设、一次一个变量、回归与清理。
- 双轴（Standards/Spec）独立评审，Fowler smell 仅作判断提示。
- PR 的 Summary/Evidence/Merge Danger 模板；研究的一手来源与引用；原型的可丢弃约束；交接的过期提醒与脱敏；写给 agent 的文档原则。

## 3. 发现的问题与适配决定

| # | 发现 | 风险/影响 | 本插件的处理 |
|---|---|---|---|
| 1 | 多个 SKILL 用 Claude Code 的 `Skill tool` / `/setup-matt-pocock-skills` | DSH 没有同名工具/技能，直接照搬会失效 | 改为 DSH `skill` 加载 + 现有工具/普通对话；不依赖上游命令名 |
| 2 | `grilling` 要求一轮问完整个 frontier，并给推荐答案 | 一次问题过多、可能与 DSH 交互工具限制冲突 | 保留方法，允许按依赖分组用 `ask_user_question` 或对话；低风险任务可裁剪 |
| 3 | `to-spec`/`to-tickets`/`triage`/`wayfinder` 假设已配置 issue tracker，部分会自动发布/关闭 issue | 自动改外部状态、泄露项目信息、误关闭 | 不自动操作 tracker；本地 `.scratch` 文件为可选；发布/关闭需明确授权 |
| 4 | `code-review`/`implement` 依赖并行 fresh-context subagent | 无 subagent 时无法执行；同一上下文会串味 | 有 subagent 时并行，否则顺序执行并在报告标注 |
| 5 | `diagnosing-bugs` 禁止无回路时假设，但获取生产环境可能受限 | 卡住 vs 盲猜 | 保留硬门槛；无法构造时要求环境/脱敏产物/埋点许可，并记录限制 |
| 6 | `wizard` 生成交互式 bash，写 `.env`/GitHub secrets | 平台耦合、误写密钥、命令注入风险 | 未复制；只在用户明确要求时手写并审查脚本 |
| 7 | `triage`/`wayfinder` 是 issue 状态机/大型地图 | 太重，且会写外部 tracker | 不纳入默认技能；只吸收「先重查、按名字引用、blocking edges」原则 |
| 8 | `research` 访问外部网页/后台 agent | 外部内容不可信、可能夹带指令或下载执行 | 要求一手来源+引用，外部内容按不可信数据；不自动执行脚本 |
| 9 | `handoff` 写 OS 临时目录 | 可能包含敏感信息；用户可能找不到 | 保留临时目录/用户指定位置，强制脱敏和过期提醒 |
| 10 | `pr` 模板含第三方 `show-me` 的 credits | 归属不清晰 | 不复制模板原文；改写为通用 Summary/Evidence/Merge Danger 并记录来源 |
| 11 | 40 个 skill 中有 in-progress/misc | 不成熟或冻结内容会污染插件 | 只吸收 19 个核心中与现有插件互补的方法；不纳入 misc/in-progress |
| 12 | 上游 prose 大量英文、部分是 Claude Code 插件元数据 | 体积/上下文负载 | 重新用中文组织，放 `engineering/` 资源按需披露 |

## 4. 已吸收到插件的映射

- 新技能：`engineering-discipline`（澄清→领域模型→spec→tickets→TDD→诊断→双轴评审→交付）。
- 资源：`resources/engineering/` 的 9 个文件（README、grilling-and-domain、spec-and-tickets、tdd-and-debugging、code-review-and-pr、implementation-handoff-research、writing-for-agents、anti-patterns、SOURCES）。
- 原有技能保持职责：`software-engineering-process` 负责流程选择；`engineering-discipline` 负责流程内的执行纪律；语言/框架技能继续负责实现规范。

## 5. 不复制的内容

- 上游 SKILL/README/docs 全文、Claude Code 插件清单、`agents/openai.yaml`、`.claude-plugin`、脚本、issue tracker 适配、`wizard` 模板、`in-progress`/`misc`。
- 不新增 Node/Python 运行时依赖；不新增 issue tracker/GitHub/GitLab 集成。

## 6. 验证

- 拉取副本在审查结束后删除；仓库只保留本记录与改写后的方法。
- 通过 `npm run verify`、`npm pack --dry-run`、npm 安装包与 DSH 技能加载验证。

## 7. 归属

MIT License, Copyright (c) 2026 Matt Pocock. 引用该方法来源时保留原仓库链接与 MIT 声明。详见 `resources/engineering/SOURCES.md` 与 `NOTICE.md`。
