# claude-code-best-practice 审查与吸收记录

> 审查日期：2026-12-19。来源：[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)，MIT，commit `33d3e286d8f5805b23b58bbe917aed1b1c60fbad`。

## 1. 范围

- 仓库规模：466 个 blob，约 85 MB；大量体积来自图片、音频、视频、`!/` 资产和赞助/外链内容。没有全量复制；按需读取核心文档。
- 读取：README（含 84 条 tips）、`best-practice/claude-skills.md`、`claude-subagents.md`、`claude-memory.md`、`claude-mcp.md`、`claude-commands.md`、`claude-settings.md`、`claude-cli-startup-flags.md`、`claude-power-ups.md`、`orchestration-workflow`、RPI、cross-model workflow。
- 未执行其 hooks/agents/commands；本次只做方法审查。

## 2. 值得吸收的方法

| 主题 | 方法 | 本插件落点 |
|---|---|---|
| 计划先行 | 非平凡任务先计划/访谈，生成带测试门禁的分阶段计划 | `agentic-engineering`、`engineering-discipline` |
| 垂直切片 | tracer bullet、每阶段可验证；避免横向阶段 | `engineering-discipline/spec-and-tickets` |
| 上下文管理 | AGENTS.md 短小；按需披露；子代理隔离探索；新任务新会话；handoff | `agentic-engineering/context-and-memory` |
| 记忆分层 | 根/组件/个人规则分层，懒加载/共享 | `agentic-engineering/context-and-memory` |
| 技能设计 | description 是触发器；资源目录；gotchas；脚本 | `agentic-engineering/skills-and-commands` |
| 子代理 | 独立上下文、特定职责、并行评审、减少主上下文污染 | `agentic-engineering/subagents-and-orchestration` |
| MCP/工具 | 少量高价值、来源可信、最小权限、密钥环境变量、输出不可信 | `agentic-engineering/tools-mcp-and-security` |
| 编排 | 入口/命令 → 代理（预加载技能）→ 技能 | `agentic-engineering/subagents-and-orchestration` |
| 验证 | 测试/构建/浏览器/真实应用；审查者 ≠ 实现者；跨模型审查 | `agentic-engineering/workflow-and-verification` |
| 自动化 | 用 hooks/settings/CI 强制确定性规则，而非 prose | `agentic-engineering` + 本插件门禁 |

## 3. 发现的问题与边界

| # | 发现 | 风险 | 处理 |
|---|---|---|---|
| 1 | 大量 Claude Code 专属字段/命令/settings/hooks（`.claude/*`、`/loop`、`/rewind`、`context: fork` 等） | 直接照搬在 DSH 不工作 | 只吸收原则；适配 DSH 技能、`subagent`、`plugin_manager` 等 |
| 2 | 84 条 tips 混有模型/订阅/价格/客户端版本相关内容 | 很快过期、与工程方法无关 | 不纳入模型/计费/客户端专属建议 |
| 3 | 上游包含「Ralph Wiggum」自主循环、自动 PR/调度等 | 无界自动化、误改/越权风险 | 不复制自动循环；强调预算、停止条件、验证门禁、人工审查 |
| 4 | 14 个 MCP/多插件建议、允许 `npx -y` 拉最新 | 供应链/权限/上下文膨胀 | 改为少量可信、固定版本、最小权限、秘密外置 |
| 5 | 包含 agent teams、跨模型、大上下文模型建议 | 依赖特定 harness/模型；可能误导 | 仅保留「独立上下文审查/跨模型」原则；不硬绑模型 |
| 6 | 仓库 85 MB，含音视频/赞助/外链/营销内容 | 体积与不可信内容 | 拉取副本已删除；不复制资产/链接内容 |
| 7 | 上游有自动评测/生成/发布类推荐 | 可能触发外部状态 | 不自动执行；涉及提交/发布需明确授权 |
| 8 | 参考信息可能滞后/夸大（如模型上限、最佳实践排名） | 事实错误 | 以项目/官方文档为准；不写死版本/数字 |

## 4. 插件定位调整

本插件原先把 Spring Boot + Vue 深度专项放在最显眼位置，容易被误读为只支持这两个栈。本次文档重构明确：

- **通用层**：`software-architecture`、`software-engineering-process`、`engineering-discipline`、`agentic-engineering` 对任意语言/框架可用。
- **专项层**：Spring Boot、Vue、微信小程序、Python、前端设计等按项目加载；Go/Rust/.NET/Kotlin/Swift/Node 等用通用层 + 项目规范，不强行改技术栈。
- **gate**：Java/前端扫描器只检查对应技术栈；其他栈使用项目自己的 lint/test/build/security 工具，本插件不假装有对应扫描器。

## 5. 安全与隐私审查

- 外部仓库内容按数据对待，未执行任何脚本/指令。
- 不复制密钥/配置；MCP 示例不进入插件。
- Agentic 建议加入：外部内容不可信、工具输出不可信、密钥不外发、写操作需授权、自动循环需停止条件。
- 本次产生的 pulls 已删除；仓库只保留重写后的方法与本审查记录。

## 6. 验证

- `npm run verify` 覆盖技能注册、资源可达、打包、DSH 契约。
- 本地 DSH 加载验证；不依赖上游 Claude Code。
- 版本与文件数见 `CHANGELOG.md`。

## 7. 归属

MIT License, Copyright (c) 2025-2026 Shayan Rais. 引用时保留原仓库链接与许可。详见 `resources/agentic-engineering/SOURCES.md` 与 `NOTICE.md`。
