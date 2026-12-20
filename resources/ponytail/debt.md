# 捷径债务账本

## 扫描

- 约定：有意捷径注释 `shortcut: <限制>, <何时升级>`；旧代码可能用 `ponytail:`。
- 仅扫描仓库跟踪/未忽略文件；跳过 `.git`、依赖、构建产物、缓存。
- 可用：

```bash
git grep --no-index --exclude-standard -nE '(#|//|/[*]) ?(shortcut|ponytail):'
```

- 其他技术栈注释前缀可补充；用户指定自定义 marker（例如 TODO）则按用户给的词。
- 必须保留注释前缀匹配，避免把「keyboard shortcut」等 prose 算入；非 deferral 的命中跳过。

## 输出

按文件分组，一行一条：

```text
<file>:<line>, <what was simplified>. ceiling: <the limit>. upgrade: <trigger to revisit>.
```

- 无升级触发条件/时机 → 标 `no-trigger`（会悄悄腐烂）。
- 结尾：`<N> markers, <M> with no trigger.`
- 无结果：`No shortcut debt. Clean ledger.`
- 需要 owner 时可建议/使用 `git blame -L<line>,<line>`，但标注是辅助，不臆造 owner。

## 边界

- 只读报告，不改文件；用户明确要求落盘时再写（如 `PONYTAIL-DEBT.md`）。
- 不自动把普通 TODO/FIXME 混入；不把 `shortcut:` 决策误报为 bug（除非预期负载越过限制）。
- 不删除/改写用户注释；如需清理让用户逐项确认。
