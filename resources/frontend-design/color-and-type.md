# 颜色与字体：先 token，再选资源

> 工具：[uiGradients](https://uigradients.com/#SexyBlue) 找渐变/配色灵感；[自由·字体 freefonts.space](https://freefonts.space/) 查免费商用字体、作者、官网和授权摘录。
> 两者都只是输入：颜色要落到 token，字体要确认授权和加载成本。

## 1. 颜色：先中性，后强调

推荐结构：

```css
:root {
  --color-bg: #f7f7f5;
  --color-surface: #ffffff;
  --color-text: #171717;
  --color-muted: #5f6368;
  --color-border: #e4e4e7;
  --color-accent: #0f766e;      /* 一个强调色 */
  --color-accent-weak: #ccfbf1;
  --color-danger: #b91c1c;
}
```

- **一个主强调色**，最多一个辅助色；不要每个区块换色。
- 正文对比度 ≥4.5:1；大字/图标 ≥3:1；错误/成功不能只靠颜色。
- 暗色模式单独验证，不要简单反相；彩色表面的次级文字从色相/亮度推导。
- 先定 8–12 个语义 token（bg/surface/text/muted/border/accent/danger），不要在组件里散落 hex。
- 图表/标签/状态色要能区分，不只靠红绿。

## 2. uiGradients / SexyBlue 怎么用

- 把它当**配色灵感**：提取 2–3 个色相，选一个做主色，其余做弱背景/装饰。
- 不要默认“紫渐变 + 三卡片 + 玻璃拟态”；这是 AI 模板信号。
- 渐变只用于 hero/氛围/数据可视化，不用于正文、表单、按钮的默认态。
- 渐变文字慎用：对比度不稳定，长文/小字禁用；必须测暗色/亮色。
- 多色渐变容易脏：限制 2 个色相，加中性遮罩保证文字可读。
- 复制色值后转成 token；不要保留 `linear-gradient` 魔法字符串在多处。

## 3. 字体：授权先于审美

freefonts.space 是免费商用字体索引，保留作者/官网/授权摘录/复核状态；但不同字体授权不同，**它不是法律意见**。

使用流程：

1. 选 1–2 个家族：一个 display/标题，一个正文；或一个家族多字重。
2. 打开详情页的官网/授权原文，确认网页、App、Logo、PDF、嵌入等具体场景。
3. 记录名称、作者、URL、许可证、是否修改、访问日期。
4. 自托管优先：`woff2`、subset（中文按实际字符集）、`font-display: swap`。
5. 定义 fallback 栈；加载失败不能破坏布局。
6. 不要一次加载 5 个字重；不要用系统字体冒充品牌 display，除非 brief 明确。

```css
@font-face {
  font-family: "Brand Sans";
  src: url("/fonts/brand-sans.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
:root {
  --font-sans: "Brand Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
```

## 4. 排版规则

- 正文 16–18px；行高 1.5–1.7；行宽 65–75ch。
- 标题 scale 明确（如 1.25–1.333），不要每段随手写 px。
- 标题不溢出：长词 `overflow-wrap: anywhere`，必要时 `clamp()`。
- 中文/英文混排留字距；不要全大写长句；不要用 letter-spacing 硬撑。
- 数字表格用 `font-variant-numeric: tabular-nums`。
- 字体加载后截图验收，避免 FOUT/CLS 把布局顶开。

## 5. 反模式

- 紫渐变当默认主视觉；渐变文字当标题；每个卡片不同渐变。
- 用 5 种字体/8 个字重；正文用装饰字体；标题用系统默认。
- 只写“字体好看”，不记录授权；把字体文件直接提交进仓库。
- 颜色散落 hex；暗色模式只反相；错误/成功只靠颜色。
- 对比度“看起来够”，不实测。

## 6. 验收

- [ ] 颜色有语义 token；正文对比度 ≥4.5:1，大字 ≥3:1。
- [ ] 渐变有 brief 依据；没有默认紫渐变/渐变文字滥用。
- [ ] 字体 1–2 家族；授权已核对并记录；fallback 栈明确。
- [ ] 字体自托管/子集化；`font-display` 合理；加载后布局稳定。
- [ ] 暗色模式、错误/成功状态、图表色都已检查。
