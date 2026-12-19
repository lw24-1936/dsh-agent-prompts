# 双轴评审与 PR

## 1. 固定起点

用户给的 commit/branch/tag/merge-base 是 fixed point；没给就问。

```bash
git diff --merge-base <fixed>...
git ls-files --others --exclude-standard
git log <fixed>..HEAD --oneline
git rev-parse <fixed>
```

先确认 ref 有效、diff 非空；空 diff 直接报告，不派子代理。

## 2. 两个轴

### Standards

- 找出所有 repo 规范文件；`CODING_STANDARDS.md` / `CONTRIBUTING.md` 存在时必须在列表。
- 叠加 Fowler 12 个 smell 作为**判断提示**；repo 规范覆盖 baseline；工具强制的跳过。
- 每条 finding 引用规范文件 + 规则；smell 要引用 hunk。区分硬违规与判断。

### Spec

- 找 spec 的顺序：commit message 的 issue 引用 → 用户传入路径 → `docs/`/`specs/`/`.scratch/` 匹配分支 → 问用户；确实没有则 Spec 轴跳过。
- 查：缺失/部分实现、没被要求的 scope creep、看似实现但行为错；每条引用 spec 行。

## 3. 并行与聚合

- 两轴用独立上下文；DSH 有 subagent 时同时派 fresh-context subagent；没有就顺序跑并注明。
- 输出：

```md
## Standards
...

## Spec
...

合计：Standards N 条，最严重 ...；Spec M 条，最严重 ...。
```

不要合并/重排 findings；不要跨轴选唯一赢家。一个轴通过、另一个失败是正常结果。

## 4. Fowler 12 个 smell（判断提示）

| Smell | 含义 | 修法 |
|---|---|---|
| Mysterious Name | 名字不揭示 it 做什么/是什么 | 重命名；给不出诚实名字说明设计混浊 |
| Duplicated Code | 同一逻辑形状在多处 | 提取共享形状 |
| Feature Envy | 方法过度使用别的对象数据 | 移到数据所在对象 |
| Data Clumps | 同一组字段/参数总一起 | 合并为类型 |
| Primitive Obsession | 原始类型/字符串代替领域概念 | 造小类型 |
| Repeated Switches | 同一类型 switch/if 级联重复 | 多态或共享 map |
| Shotgun Surgery | 一个逻辑改动散落到很多文件 | 聚合变化原因 |
| Divergent Change | 一个模块因多个不相关原因改 | 拆分 |
| Speculative Generality | 没有 spec 需要的抽象/参数/钩子 | 删掉直到真需要 |
| Message Chains | `a.b().c().d()` 长链 | 隐藏在首对象的方法 |
| Middle Man | 只做转发的类/函数 | 删掉，直接调真实目标 |
| Refused Bequest | 子类忽略/覆盖大部分继承 | 用组合代替继承 |

## 5. PR 模板

```md
## Summary
<最小但能说明变化的图/树/diff sketch>

## Evidence
- **Before:** <failing test/screenshot/output>
- **After:** <passing test/screenshot/output>

## Merge Danger
**Door:** <one-way / two-way>
<optional detail>

**Blast Radius:** <一个词，如 local / module / service / data>

<optional ramifications>
```

- Summary 选最小的说明视图：算法伪代码、调用树、组件树、文件职责树、Mermaid、diff。
- 只写必要 prose；用 glossary 词汇。
- Before/After 是证据，不写「应该没问题」。
- Door：one-way 难回滚；two-way 易回滚。
- Blast radius 明确影响范围。
- 提交/PR 创建前确保用户授权；不自动 merge。

## 6. 检查

- [ ] fixed point 有效且 diff 非空。
- [ ] 两轴独立；规范/ spec 来源记录。
- [ ] findings 有引用；未合并排名。
- [ ] PR 有 Summary/Evidence/Merge Danger。
- [ ] 没有越权提交/推送/合并。
