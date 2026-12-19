# 工程资源

> 本目录同时容纳「交付纪律」与「工程纪律」两类资源；流程选择见 `software-engineering-process`，流程内执行纪律见 `engineering-discipline`。

## 交付纪律（证据、审查、简化）

> 把“实现完成”拆成可验证的证据链，适用于 Java/Spring、前端和一般工程任务。

| 文件 | 内容 | 何时读 |
|---|---|---|
| `evidence-and-review.md` | 需求验收、行为保持、验证分级、发现关闭、收敛、结论反证 | 开工/验证/评审/排障 |
| `delivery.md` | 交付状态、PR/提交、截图证据、恢复点 | 收尾/提交/发布 |
| `simplify.md` | ablation 简化法，保留最小正确 diff | 重构/简化/清理 |

三条底线：

1. **区分事实、推断、未验证**：不把“代码看起来对”写成“已验证”。
2. **候选变了，旧结论失效**：代码/测试/配置变化后，相交证据要重跑。
3. **不删断言、不跳测试、不假报完成**：修根因或明确记录未验证。

## 工程纪律（来自 mattpocock/skills 的方法）

> 从 mattpocock/skills（MIT）选择性吸收并重写；源 commit `349eb10`。按需读，不需要一次加载。

| 文件 | 何时读 |
|---|---|
| `grilling-and-domain.md` | 澄清设计树、GLOSSARY/ADR、领域术语 |
| `spec-and-tickets.md` | 写 spec、拆垂直切片、blocker 边、宽重构 |
| `tdd-and-debugging.md` | 测试 seam、反模式、难 bug 诊断 |
| `code-review-and-pr.md` | 双轴 review、Fowler smell、PR 模板 |
| `implementation-handoff-research.md` | 实现/原型/研究/交接 |
| `writing-for-agents.md` | 写技能、AGENTS、上下文指针 |
| `anti-patterns.md` | 自查/评审 |
| `SOURCES.md` | 来源与归属 |

## 与现有技能的关系

- `software-engineering-process`：选什么流程（Scrum/V-Model/...）。
- `engineering-discipline`：选定流程后，如何做澄清、spec、切片、TDD、调试、review。
- `frontend-design-craft` / `spring-boot-engineering` / `python-engineering` 等：语言/领域实现规范。
