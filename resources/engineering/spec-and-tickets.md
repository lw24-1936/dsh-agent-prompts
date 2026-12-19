# 规格与垂直切片

## 1. Spec 模板

````md
## Problem Statement
用户视角的问题。

## Solution
用户视角的解决。

## User Stories
1. As a <actor>, I want <feature>, so that <benefit>.
（编号、覆盖边界；不要只写 happy path。）

## Implementation Decisions
- 要建/改的模块与接口
- 技术澄清、架构决定、schema/API 契约、交互
- 不写易过期的文件路径/代码
- 例外：原型里精确编码的决定（状态机/schema/type shape）可内联相关片段并注明

## Testing Decisions
- 好测试的标准：穿过公共接口、测行为、不绑实现
- 要测的模块/接口
- 既有测试先例
- 约定好的 seams（最高、最少，优先已有）

## Out of Scope
明确不做的事。

## Further Notes
````

写 spec 前：

1. 探索当前仓库，读 `GLOSSARY.md`/ADR。
2. 列出测试 seams，与用户确认；接口形状本身有疑问时先讨论。
3. 综合已有对话，不重复面试；缺关键事实才问。
4. 需要发布到 tracker 时，先确认目标/是否用户授权；本地文件也可。

## 2. 垂直切片

一个 ticket 是 **tracer bullet**：

- 窄但完整：schema → API → UI/CLI → tests 的一条路径。
- 单独可 demo/验证。
- 能在一个新上下文窗口完成。
- 声明 `Blocked by`；无 blocker 的才在 frontier。
- 需要 prefactor 先做；不把重构和功能混杂。

给用户审核的列表：

```md
1. **<Title>**
   - Blocked by: <ticket numbers / none>
   - Delivers: <end-to-end behavior>
```

问：粒度？依赖边是否正确？要 merge/split 吗？确认后再写文件/publish。

本地文件建议：`.scratch/<feature>/issues/NN-<slug>.md`，一个 ticket 一个文件，blocker 先编号。

```md
# NN: <Title>

## What to build
用户视角的端到端行为。

## Acceptance criteria
- [ ] ...

## Blocked by
- None (can start immediately) / #...
```

## 3. 宽重构（expand–contract）

当机械改动横跨全库、单个垂直切片无法保持绿色：

1. **Expand**：新形式与旧形式并存，不破坏调用方。
2. **Migrate**：按 package/目录分批迁移调用点；每批一个 ticket，blocked by expand；旧形式仍在，CI 可绿。
3. **Contract**：确认无调用方后删除旧形式；blocked by 所有迁移批次。
4. 若批次也无法独立保绿：共享 integration branch，最后 integrate-and-verify ticket 统一验证；不要假称每批都绿。

## 4. Spec 与 ticket 反模式

- 只写「实现 XX 层」的横向切片，不能独立验证。
- 把文件路径/代码片段当规格；很快过期。
- 需求没确认就自动发布/关闭 issue。
- 只看 spec 不看代码现状；或只看代码不核对 spec。
- ticket 依赖边靠口头，未写出来。
- 把所有细节塞进一个巨型 ticket，超出单上下文。

## 5. 检查

- [ ] spec 七部分完整；stories 覆盖边界；out of scope 明确。
- [ ] seams 已确认；测试决定写清。
- [ ] ticket 垂直、可 demo、可单窗口完成；blocker 正确。
- [ ] 宽重构按 expand–migrate–contract。
- [ ] 发布/关闭 issue 前有用户授权。
