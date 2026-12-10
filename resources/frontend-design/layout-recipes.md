# 布局：从生成器到可维护页面

> 工具：[CSS Grid Generator](https://cssgrid-generator.netlify.app/)（网格）与 [CSS Layout Generator](https://layout.bradwoods.io/customize)（Grid/Flexbox 可视化）。
> 它们帮你把结构画出来，**不替你做信息架构、响应式和可访问性**。

## 1. 先定结构，再打开生成器

1. 页面主任务是什么？首屏只放什么？
2. 画 3–5 个区块（header / hero / content / aside / footer），标出主次。
3. 决定容器：**Grid** 做二维/页级布局；**Flex** 做一维行/列/工具栏；普通文档流优先。
4. 再选生成器参数：列数、gap、行高、最小宽度。
5. 生成 CSS 后，替换成项目语义 class/token，不保留 `1..9` 占位 div。

## 2. CSS Grid Generator

适合：页级 12 列、仪表盘卡片网格、图文混排、固定比例画廊。

```css
.layout {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--space-4);
}
```

使用规则：

- 列用 `minmax(0, 1fr)`，避免内容把网格撑破。
- gap 用 spacing token，不写魔法数字。
- 移动端改成 1 列或 2 列；不要用 `grid-template-columns: repeat(12, 1fr)` 硬扛小屏。
- 语义化：`<header>/<main>/<aside>/<footer>`；生成器给的 `<div>1</div>` 全部替换。
- 不要给每个区块固定 px 高；用 `min-height`、内容驱动和 `clamp()`。

## 3. Brad Woods CSS Layout Generator

适合：快速试 Grid/Flex 组合、卡片/侧栏/工具栏、确定对齐方式。

- Basic 先试 3×3、1×3、3×1；Advanced 再处理嵌套。
- 复制 CSS 前先确认：`display: grid/flex`、`gap`、`align-items`、`justify-content`、`flex-wrap` 是否符合语义。
- 不要用生成器输出的一长串 `nth-child` 定位；改成组件 props/语义 class。
- 用 `flex: 1 1 0` / `min-width: 0` 处理可伸缩内容；避免 `width: 100%` + padding 溢出。
- 断点不是越多越好：1440 / 1024 / 768 / 390 四个主视口先过。

## 4. 常见页面骨架

### 营销首屏

```text
header（logo + nav + CTA）
hero（主张 + 一句解释 + 主/次 CTA + 视觉）
proof（真实客户/数据，没有就删）
feature（2–3 个，不是一个功能三张同款卡）
closing CTA + footer
```

- 首屏只放一个主任务；不要 hero 里塞三张卡。
- 左右分栏在 ≥1024 用 grid，<768 改单列；图片不要压过文案。

### 后台/仪表盘

```text
topbar
sidebar + main
  page header / filters
  metrics
  content panels
```

- 侧栏固定宽度 + 主区 `minmax(0, 1fr)`；表格容器 `overflow-x: auto`。
- 不要嵌套卡片；用分割线/留白分组。
- 空态/加载/错误占满主区，不要只给一行字。

### 表单

- 单列优先；label 在输入上方；错误在字段附近；帮助文本可被读屏关联。
- 按钮区固定在底部或随内容；移动端不溢出；触控目标 ≥44px。

## 5. 布局反模式

- 绝对定位搭整页、固定 px 高、`100vw` 导致横向滚动。
- 生成器 div 编号直接进生产代码。
- 卡片套卡片、每个区块都加阴影/圆角。
- 用 `order` 改变视觉顺序但破坏键盘/DOM 顺序。
- 移动端隐藏主任务，只保留“了解更多”。
- 忽略 `min-width: 0` / `overflow-wrap`，长文本撑破网格。

## 6. 验收

- [ ] 结构语义化，DOM 顺序与视觉顺序一致。
- [ ] 1440/1024/768/390 无横向滚动/溢出。
- [ ] 长标题、长单词、空数据、超多数据不撑破。
- [ ] 键盘 Tab 顺序合理；移动端主任务可达。
- [ ] 布局 token 化；生成器 class 已替换。
