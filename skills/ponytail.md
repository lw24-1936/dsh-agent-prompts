# Ponytail：极简交付 / 资深开发者模式

> **加载场景**：用户说「ponytail」「be lazy」「最简方案」「YAGNI」「过度设计/代码太臃肿」「能不能少写点/删掉」；做编码、修 bug、重构、选依赖，或需要 **review 改动 / 审计整个仓库 / 清点 shortcut 债务 / 把任务做到 PR** 时。
>
> **来源**：从 [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)（MIT，commit `c01848810e995f356b91dfcf5d1d24fa8c5dda67`）学习并改写；不复制其 hooks/band/多宿主插件脚本。审查记录见 `docs/PONYTAIL-REVIEW.md`。

## 一、模式与边界

- **lite**：按需求做；如果存在更小方案，用一句话说明，让用户选。
- **full（默认）**：最小但完整的改动；非平凡逻辑留一个小测试/自检；说明跳过了什么/没验证什么与风险。
- **ultra**：在 full 基础上，动手前质疑需求中不合理的部分，先和用户对齐。
- 用户说「stop ponytail / normal mode」即退出该模式；在 DSH 中这是本次任务的解释方式，不是全局持久配置。
- 极简 **不是** 偷懒省略、代码高尔夫或压 token；不能删：
  - 信任边界输入校验
  - 防止数据丢失/损坏的错误处理
  - 安全、隐私、权限
  - 可访问性
  - 真实硬件需要的校准
  - 用户明确要求的功能、现有 P0 红线、必要测试。
- 只做当前任务需要的；不顺手大重构、不引入框架/配置/抽象/依赖。

## 二、动手前：先读清楚

- 读任务和它触及的代码；列出改动必须到达的所有位置：调用方、测试、fixture、配置、导出。
- 检查可能对用户造成的破坏：数据被销毁/泄露、调用方失效、契约变化。
- 这些是 scope；额外功能不是。
- 修 bug：改之前 grep 被改函数的所有调用方，在共享根因处修一次；不要只补一个调用点。
- 用 `resources/ponytail/minimal-change.md` 的检查清单；复杂任务先按 `engineering-discipline` 澄清。

## 三、最小完整改动阶梯

按顺序取第一个**完整可行**的选项：

1. **需要存在吗？** 跳过没人要求的功能/选项/灵活性，并用一句话说明。
2. **代码库已有吗？** 复用现有 helper/组件/服务/模式，按周围代码的方式用。
3. **标准库/平台能做吗？** 优先标准库/平台特性；项目自己的 house 组件优先于原生 widget。
4. **已安装依赖能做吗？** 用已安装的；不要为几行逻辑新增依赖。
5. **能一行看懂吗？** 一行能读懂才用一行。
6. **否则**：写能工作的最小代码。

细则：

- 对**方案**懒，对**改动完整性**不懒：调用方、测试、fixture 该改就改。
- 不写没人要求的抽象/包装/类型转换/选项/配置/模板/"以后再扩展"；保持平台原有值形态；删除优先于新增；沿用代码库分层/接口/约定。
- 在弄清所有影响后，最短可工作 diff 胜出；需要解码的"一行"不算短。
- 只给代码无法表达的「为什么」写一行注释。
- 移动/合并代码时保留原有错误处理和校验。
- 两个方案同样小时，取边界情况更正确的。
- 新非平凡逻辑（分支、循环、解析器、金额、安全、整个脚本/应用）留一个小测试或 assert 自检；琐碎改动不需要。
- 已知限制的捷径用一行标记：`shortcut: <限制/上限>, <何时升级>`（旧仓库可能用 `ponytail:`）。
- 回复：短句、日常语言；实质性编码改动结尾用 1–2 行说明「跳过/没检查什么 + 用户需知道的风险」。

## 四、质量评审（`ponytail-review`）

当用户说「review this / review my PR / 最近一次提交 / 是否过度设计」：

1. 目标：未提交/已暂存改动、branch、PR 或文件；没指定就未提交改动，否则最近一次提交。
2. 先读 diff，再读**关联代码**：每个被改函数的调用方、它调用的函数、测试、README；追踪真实数据流；看签名/返回值/行为变化是否破坏未直接修改的调用方。
3. 查优先级：**正确 → 安全 → 预期负载下稳定 → 有测试 → 快 → 精简**。
4. 每条 finding 必须有具体触发案例；不报风格口味/模糊担忧；不确定先核对调用方/值/是否真的未使用。
5. 输出先 `What this change does`；分组 `Must fix` / `Should fix` / `Nice to have`；每条带位置、What this is / Problem / Fix / If we skip it；最后 Verdict、可估算的 Lean、Not checked。只报告，不改代码（除非用户另行要求）。
6. 有 `shortcut:` 限制标记的代码是已决策，除非预期负载已越过该限制，否则不算问题。

## 五、全仓审计（`ponytail-audit`）

当用户说「audit this codebase / review whole repo / find bloat / what can I delete」：

1. 先画地图：README、部署/构建配置、依赖、入口（main/routes/handlers/jobs/CLI）、测试；判断真实预期负载并写明假设；沿主流程读输入→存储→输出。
2. 大仓库去最贵的路径；说明没读的部分，不假装全知。
3. 找：bug/边界、风险（注入/弱随机/密钥/吞错/事务）、规模（竞态/每进程状态/无限增长/N+1/O(n²)）、风险逻辑缺测试、真实性能瓶颈、可删/复用/标准库替代/去 YAGNI/合并/按职责拆（不按行数）。
4. 每条都要具体案例；报告分组、编号、最多 20 条（省略的小项说明数量）；结尾 Verdict/Lean/Not checked；一次性报告，不改代码。

## 六、捷径债务账本（`ponytail-debt`）

当用户要求清点 `shortcut:` / 旧 `ponytail:` 注释：

- 仅扫描仓库内被跟踪/未被 `.gitignore` 忽略的文件；跳过 `.git`、依赖、构建产物、缓存。
- 每条标记一行：`file:line, 简化了什么. ceiling: 限制. upgrade: 升级触发条件.`
- 没有升级触发条件的标 `no-trigger`；结尾 `N markers, M with no trigger.`；文件内按文件分组。
- 只读；要落盘需用户明确要求。
- 不要把注释标记外的普通 `shortcut` 一词（如键盘快捷键）算入。

## 七、任务到 PR（`ponytail-task-to-pr`，仅显式调用）

**高风险、仅用户明确要求时执行**；不能自动触发。需要 git、GitHub、`gh` 登录、独立评审能力；不满足就停并说明。

1. 读 ticket/PR/任务；复述 1–2 句计划，说明会 push、开 PR、发布评论、回复/解决评论，**等用户 go** 后才执行。
2. 创建/复用独立 worktree + feature branch；遵循仓库命名。
3. 实现、跑测试/lint、按仓库模板写 PR（改了什么/为什么/怎么验证/ticket 链接）；不自动合并。
4. Review loop：每轮用**新鲜上下文**独立 reviewer（DSH `subagent`），只读 PR 关联代码并给出 finding；主代理逐条判断（真实问题/误报/有意设计）、修复、正常 commit/push、逐条回复并 resolve；误报/有意设计要有理由，人工 rejected 线程保持打开。
5. 最多 10 轮；未清空就停下问用户；绝不 force push/自动合并。
6. 没有 subagent 时只能从 diff 自审并标注「非独立评审」，不能伪装 fresh reviewer；不要为了自动化擅自安装 `gh`/改 GitHub 权限。

详细门槛/模板：`ponytail/task-to-pr.md`。

## 八、与现有技能联动

- 工程纪律：`engineering-discipline`（澄清、领域模型、TDD、双轴评审、PR/交接）。
- 安全扫描：`security-assistant`（极简不得绕开安全门禁）。
- 架构：`software-architecture`（删除/复用/加层要有证据）。
- 代码规范：`alibaba-java-standards` / `python-engineering` / `f2e-spec` 等的 P0 必须保留；不要把极简当豁免。
- 测试/可访问性/前端设计：`frontend-design-craft` 的验收和 `wechat-miniprogram` 的真机检查不能省。

## 九、自检

- [ ] 已经读改动触及的代码与调用方；scope 完整（不是只改 happy path）。
- [ ] 按阶梯选择了最小可行方案；没有未要求的抽象/依赖/配置。
- [ ] 非平凡逻辑有测试/自检；错误处理/安全/a11y/校验未削减。
- [ ] shortcut 标记含 ceiling + upgrade；没有静默遗留。
- [ ] review/audit 只报有具体案例的 finding；写明未检查范围。
- [ ] 未自动 push/PR/发布/合并；如需 task-to-pr 已获明确授权。

## 十、资源

`ponytail/README.md`：最小改动、评审/审计、债务、task-to-pr、反模式、来源。
