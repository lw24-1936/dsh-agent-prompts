# Ponytail 审查与吸收记录

> 审查日期：2026-12-20。来源：[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)，MIT，commit `c01848810e995f356b91dfcf5d1d24fa8c5dda67`（2026-12-14）。

## 1. 读取范围

- README（含 benchmark 声明与限制）、AGENTS.md、LICENSE、docs/agent-portability、benchmarks/README。
- 核心 skills：`ponytail`、`ponytail-review`、`ponytail-audit`、`ponytail-debt`、`ponytail-gain`、`ponytail-help`、`ponytail-task-to-pr`。
- 仓库共 234 个 blob；其余宿主 adapter、hooks/band、commands TOML、benchmark 脚本与大量图片只做结构确认，没有逐文件复制或执行。
- 上游声明本机 DSH 是 instruction-tier 支持对象；本插件不依赖上游的 hooks/命令，直接把核心方法注册为 DSH 技能。

## 2. 吸收的能力

- **最小完整改动**：先读改动触及代码与调用方，再按「需要存在 → 复用仓库 → 标准库/平台 → 已安装依赖 → 一行 → 最小代码」六级阶梯；对方案懒，对完整改动不懒。
- **模式**：lite / full（默认）/ ultra 的差异；stop/normal 退出。
- **非平凡逻辑**：分支/循环/解析器/金额/安全/新脚本/应用必须留一个小测试或 assert 自检；保留错误处理、校验、安全、可访问性、硬件校准。
- **捷径标记**：`shortcut: <限制>, <何时升级>`（兼容旧 `ponytail:`）。
- **质量评审**：先读关联代码而非只看 diff；优先级 正确→安全→预期负载→测试→性能→精简；finding 四段式与 Verdict/Lean/Not checked；每条有具体触发案例。
- **全仓审计**：先画入口/数据流/预期负载；大仓库优先高风险路径；按 Must/Should/Nice 排序，一次性只读报告。
- **债务账本**：扫描 `shortcut:`/`ponytail:`，列出限制/升级触发，标 `no-trigger`；只读。
- **task-to-pr**：显式调用、worktree/branch、实现+测试、PR、fresh-context 独立 reviewer、决策记录、正常 commit/push、人工拒绝线程保持打开、最多 10 轮、永不自动合并。

## 3. 发现的问题与处理

| # | 发现 | 风险/影响 | 处理 |
|---|---|---|---|
| 1 | README 有大量 benchmark 收益标题（如 -53% LOC、-45% tokens） | 自报数据/不同模型与任务；可能误导为本仓库保证 | 审查记录与 SOURCES 明确是上游基准，不写入插件收益承诺；README 的诚实边界也注明节省依负载而定 |
| 2 | 上游支持 20+ 宿主，提供 hooks/band/commands/slash 命令、持久 mode | DSH 无同名 hooks/命令；照搬会失效/增加依赖 | 不复制宿主 adapter/hooks/band/命令；只做 DSH 技能入口；mode 作为本次任务解释，不持久化全局状态 |
| 3 | `ponytail-task-to-pr` 会 push/open PR/发评论/解决线程，且原描述要求显式调用 | 自动状态变更/越权/错误合并 | 仅在用户明确要求并提供整体授权后执行；复述计划等 go；不自动触发/合并/force push/安装工具；无 gh/子代理则降级并说明 |
| 4 | 原流程允许最多 10 轮并自动 reply/resolve | 循环成本、人工线程误关、刷评论 | 保留 10 轮上限；人工 rejected 线程不 resolve；每轮 reviewer 独立；拒绝 finding 需具体证据 |
| 5 | 「每个回复结尾必须写 skipped/not checked/risk」 | 变成套话/噪音/编造风险 | 仅实质性编码改动要求 1–2 行；没检查就如实说，不编造 |
| 6 | 「永远活跃直到 stop」/mode 持久化 | 与插件按场景触发、用户可控不一致 | DSH 中仅在技能被触发后生效；用户可说 stop/normal；不写全局 flags/config |
| 7 | 「少量代码不新增依赖」「跳过没人要求的」可能被误用为删安全/校验/测试 | 破坏质量与安全 | 明确不可削减清单；与现有 P0 红线/安全扫描/真机验收联动；安全/需求/平台约束优先 |
| 8 | `shortcut:` 注释/债务扫描可能污染代码或误报普通 shortcut | 噪音/错误报告 | 只接受有 ceiling+upgrade 的标记；扫描跳过 .gitignore/依赖/构建产物；只读，不自动写账本 |
| 9 | benchmark 部分检查是结构/关键词而非运行验证；第三方结果也有代价上升的案例 | 不能把 LOC/成本当正确性证明 | 不纳入 `ponytail-gain` 自动展示；审查记录保留限制；验证仍靠项目测试/构建/真机 |
| 10 | 上游「审计/评审」用英文简单句、分组/上限约定 | 直接翻译可能生硬 | 中文改写为相同信息结构；保留具体案例/四段式/未检查范围，但允许按仓库语言表达 |

## 4. 集成方式

- 新增 `ponytail` 技能与 `resources/ponytail/`（7 个资源文件）。
- 与 `engineering-discipline` 联动：工程纪律负责澄清/TDD/双轴评审；Ponytail 提供极简方案与「读了关联代码的」质量评审/审计/债务/task-to-pr 视图；不作为安全/测试豁免。
- 未新增运行时依赖、未新增 hooks/命令/自动 GitHub 操作；不执行上游 benchmark 或 npm 插件脚本。
- 更新 README、AGENTS、ARCHITECTURE、TRIGGER-MATRIX、测试与版本。

## 5. 未做/限制

- 未运行上游 benchmark，未验证其收益数字在 DSH/本机模型上的可迁移性。
- 未真实执行 task-to-pr 的 push/PR/评论/resolve 流程；没有创建/修改任何 GitHub PR。
- 未安装上游插件/band/hooks；仅把 MIT 方法改写进本插件。
- 验证覆盖：59 个测试通过、190 个 tarball 文件、19 个技能注册/资源可达/文档链接/打包/DSH 本地加载；拉取临时副本 `_ponytail_docs` 已删除。

## 6. 归属

- DietrichGebert/ponytail：MIT；保留上游链接与版权声明。本插件文字为中文改写与 DSH 适配，未复制源码脚本/图片/hooks。
- 详见 `resources/ponytail/SOURCES.md` 与 `NOTICE.md`。
