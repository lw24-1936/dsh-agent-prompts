# 前端资源工具箱

> 用途：做前端项目时，按“布局 → 颜色 → 字体 → 图标/头像 → 组件 → 动效/效果”的顺序选资源，而不是先堆效果再补结构。
>
> 原则：**工具是输入，不是默认值**。先有 brief/视觉方向，再选工具；任何字体、图标、组件、shader、第三方代码都要确认许可与体积；在 `DESIGN.md` 记录来源。
> 高保真跨媒介交付（三方向真实初稿、PPTX、信息图、小红书、App Store 图、动画视频、逐屏截图打磨）联动 `huashu-design`；日常网页/设计系统仍按本工具箱。

## 1. 按任务选

| 任务 | 推荐入口 | 怎么用 | 注意 |
|---|---|---|---|
| 页面布局 | [CSS Grid Generator](https://cssgrid-generator.netlify.app/) | 设 rows/columns/gap，复制 CSS，替换成语义化结构 | 生成的是起点，不是设计；移动端重排要手写 |
| 页面布局 | [CSS Layout Generator](https://layout.bradwoods.io/customize) | Grid/Flexbox 可视化，复制 CSS/HTML | 不要保留无意义 `div` 编号；检查 DOM 顺序 |
| 配色/渐变 | [uiGradients](https://uigradients.com/#SexyBlue) | 找配色灵感，抄色值到 token | **不要默认紫渐变**；渐变只服务 brief；检查对比度 |
| 字体 | [自由·字体 freefonts.space](https://freefonts.space/) | 查免费商用字体、作者、官网、授权摘录 | 授权以官方为准；自托管 woff2、subset、fallback |
| 图标 | [Kubai Icons](https://icons.kubai.design/)（优先） / [IconPark](https://iconpark.oceanengine.com/home)（备选） | 先加载 `kubai-icons`，选 layered/duotone/line 之一并查 catalog；React/Vue/Svelte/Solid/静态 | 全站统一风格/粗细；不要 emoji 当图标；不编造名称；已有体系沿用；确认许可/依赖 |
| 头像 | [DiceBear](https://www.dicebear.com/) | 用 seed 生成确定性头像；或本地库/自托管 | 托管 API 非商业免费；商业项目用库/自托管；尊重画风许可 |
| 组件（React） | [shadcn/ui 中文文档](https://www.shadcn.net/zh/docs) | copy-in 组件、Radix 无障碍、Tailwind token | 先确认 React/Tailwind 版本；不要整库安装 |
| 组件（动效） | [Magic UI](https://magicui.design/) | 营销页/落地页的动效组件参考 | React + Tailwind + Motion；静态页用 CSS 复刻；克制 |
| 组件（CSS/HTML） | [Uiverse](https://uiverse.io/) | 按钮/卡片/加载/表单等社区元素 | 每个元素许可见页面；质量参差；必须适配 token/a11y |
| 组件灵感 | [LeiBox](https://leibox.pantoria.cn/) | 看真实交互演示、组件分类、来源 | 学习用途；第三方权利归原主；不要直接复制资产 |
| 动效编排 | [Anime.js 文档](https://animejs.com/documentation) | `animate` / `createTimeline` / `onScroll` / `createLayout` | 只动 transform/opacity；清理实例；reduced-motion |
| WebGL/Shader | [Shaders](https://shaders.com/) | 桌面画布 + MCP/CLI 生成 shader 组件 | 需要 WebGPU；必须有透明/静态 fallback；只做氛围层 |

## 2. 选型顺序

```text
brief / surface 模式
  → 布局（Grid/Flex + 语义结构）
  → 颜色（中性色 + 强调色 + 对比度）
  → 字体（1–2 家族 + 授权 + 加载）
  → 图标/头像（统一风格 + 许可 + alt）
  → 组件（项目已有 → shadcn → 其他 → 一次性 CSS）
  → 动效（CSS 微交互 → anime.js 编排 → shader）
  → 浏览器验收 + 性能 + 许可记录
```

不要反过来：先选 Magic UI/Uiverse 效果，再硬塞内容，通常得到“模板感”。

## 3. 决策规则

- **已有设计系统优先**：项目已有 token/组件时，工具只用于参考，不另起一套。
- **React 项目**：基础组件优先 shadcn/ui；营销动效才考虑 Magic UI。
- **Vue 项目**：优先项目组件库/自建；Uiverse 的 CSS 可参考，但要改写成 Vue 模板与 scoped 样式。
- **纯静态页**：不要为了一个效果引入 React；用 CSS/anime.js 复刻，或放弃。
- **动效**：一个页面一个 orchestrated moment；不要每张卡同一 hover。
- **Shader**：只用于 hero/背景/氛围；不承载关键信息；低端设备/无 WebGPU 时透明降级。
- **图标/头像**：不要混用多套图标；不要用真人照片冒充用户；头像必须有 alt 或 `aria-hidden`。

## 4. 许可与来源

每个外部资源至少记录：

```text
名称 / URL / 作者或厂商 / 许可证或授权说明 / 使用范围 / 是否修改 / 访问日期
```

- 字体、图标、头像画风、Uiverse 元素、LeiBox 参考、shader 组件都可能各有许可；**站点“免费”不等于可任意商用/再分发**。
- 不确定时：不用、换可商用资源，或让用户确认。
- 不把第三方 logo、插画、截图、字体文件直接提交进仓库，除非许可允许。
- 详细清单见 `frontend-design/SOURCES.md`。

## 5. 工具使用检查

- [ ] 先有 brief/视觉方向，再选工具。
- [ ] 布局是语义结构，不是生成器 div 堆叠。
- [ ] 颜色有 token，正文对比度 ≥4.5:1，渐变有 brief 依据。
- [ ] 字体/图标/头像/组件/shader 许可已确认并记录。
- [ ] 没有为了效果新增不必要依赖；没有默认紫渐变/三卡片/emoji 图标。
- [ ] 动效有 reduced-motion 降级；shader 有静态 fallback。
- [ ] 多视口浏览器验收 + 性能检查通过。
