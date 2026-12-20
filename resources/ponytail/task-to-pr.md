# 任务到 PR（仅显式调用）

> 这是高风险状态变更流程：会创建 worktree/branch、commit、push、创建/评论 PR。**只有用户明确要求 `ponytail-task-to-pr` 或等价任务到 PR 流程时才执行**；不要因自动触发而启动。没有授权/工具/独立评审能力时就停并说明。

## 前置

- git 仓库、GitHub、`gh` 已登录；仓库允许创建 branch/PR。
- 能启动**新鲜上下文**的独立 reviewer（DSH `subagent`）；否则只能从 diff 自审并标注非独立评审，不能伪装。
- 用户已理解并同意：推送分支、开 PR、发布审查评论、回复/解决评论。
- 不自动合并、不 force push、不改保护分支/权限、不安装未授权工具。

## 步骤

1. **读任务**：
   - PR 链接：继续现有 PR、复用其 branch/worktree，读取已存在评论/拒绝决定。
   - issue/票据：用可用连接器读取；无连接器请用户粘贴；不要猜。
   - 纯文本/无参数：用用户文本 + 当前对话；复述 1–2 句任务 + 计划。
   - 说明将 push、开 PR、发评论并等用户明确 go。
2. **工作区**：复用 linked worktree 或在最新默认分支建 worktree + feature branch；遵守仓库命名。不要污染用户当前未提交工作。
3. **实现**：遵循仓库规范/Ponytail/项目技能；测试、lint、构建按项目门禁；提交正常 commit；push 并创建 PR（仓库模板 + 改动/原因/测试/ticket 链接）。不自动 merge。
4. **评审循环**（最多 10 轮）：
   - 每轮启动**新上下文** reviewer（`subagent` 不带对话历史）读 PR 全文与关联代码，只给 finding，不改代码。
   - 聚合所有作者评论：未解决 threads、review body、普通 PR 评论，不只 AI reviewer。
   - 对每条判断：真实问题 → 修（Must/Should/Nice 都评估）；误报/有意设计 → 具体证据/理由；不确定问用户一个问题，继续其余项。
   - 正常 commit + push（不 force）；逐条回复（fixed + short sha，或理由）；已修复/AI 线程 resolve；人工 rejected 线程保持打开。
   - 记录拒绝 finding + 理由到 decisions list，传给下一轮 reviewer，避免重复。
   - 结束条件：reviewer 无新 finding 且除已答人工线程外无未解决项；否则继续。10 轮仍有未清项 → 停并问用户，不继续无限循环。
5. **报告**：PR 链接、轮数、修了什么、拒了什么及理由、仍打开的人工线程、PR 留给用户合并。

## 安全/诚实边界

- 任何自动评论/推送/开 PR 前均有用户整体批准；超出范围先问。
- 不因 reviewer 写了就接受，也不因多做工作就拒绝；每个判断有案例/证据。
- 不把「review 无 finding」说成绝对安全；记录未检查范围。
- 没有 `gh`/GitHub 权限/子代理：不绕过、不模拟；可降级为本地补丁+本地评审报告并明确未创建 PR。
- 不自动 resolve 人工 rejected 线程；不隐藏测试失败或强推覆盖历史。
