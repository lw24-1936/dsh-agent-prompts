# 前端项目资源工作流

> 目标：从 brief 到上线，按固定顺序使用布局、配色、字体、图标/头像、组件、动效/Shader，避免“先找炫效果再拼页面”。
>
> **默认工具链**：布局先用 CSS Grid/Layout Generator 试结构；颜色从 uiGradients/SexyBlue 取灵感并落 token；字体查 freefonts.space；图标用 Kubai Icons（加载 `kubai-icons`），备选 IconPark；头像用 DiceBear；React 原语看 shadcn/ui；CSS 小元素看 Uiverse；动效用 Anime.js；Shader 用 Shaders。没有合适项或与 brief 冲突时再自建/换方案，并在 `DESIGN.md` 说明原因。
> **高保真跨媒介交付**：需要三个真实方向初稿、原生 PPTX、信息图/小红书/App Store 图、动画视频、逐屏截图打磨时，联动 `huashu-design`；不要让本流程的三方向/工具链互相打架。

## 1. Brief 与方向（先做）

产出 5–8 行：

```text
subject / audience / primary job
surface 模式：Persuade / Operate / Read / Experience
density：默认中高密度（内容/工具）；营销/品牌/展示页才放宽
关键词 3 个 + 反关键词 3 个
布局/色彩/字体/图像/动效方向
真实内容/资产/约束
```

没有 subject/audience/job 时先问或写假设；不要直接套模板。

## 1.5 设计系统（先于布局）

- 用 `frontend-design/design-intelligence.md`：产品类型 → pattern/style/palette/type/effects/anti-patterns。
- 写 `PRODUCT.md`（用户/任务/约束/反目标）与 `DESIGN.md`（token/组件/页面覆盖/门禁）。
- 一个设计系统贯穿全页；不要每个 section 换风格。页面覆盖只写偏离 MASTER。
- 设计系统要 agent-first：组件索引、语义 token、命名/props、硬编码值 lint。

## 2. 布局

- 默认中高密度：按 `design-intelligence.md` 的默认间距表落 token（内容/工具：卡片内边距 14–18px、卡片间距 10–14px、区块间距 20–28px；营销/品牌才放宽；卡片间距 < 卡片内边距 < 区块间距）；不要用大 padding 补内容不足。
- 先画区块与主次，再用 [CSS Grid Generator](https://cssgrid-generator.netlify.app/) 或 [CSS Layout Generator](https://layout.bradwoods.io/customize) 试 Grid/Flex。
- 把生成 CSS 改成语义结构 + token；移动端重新排，不靠 `transform: scale`。
- 检查 1280×800（hero 完整）、1440/1024/820/768/390/320、长文本、空数据、超多数据。
- 容器有 max-width；宽屏增长 gutter，不增长 measure/列数。
- 详细：`frontend-design/layout-recipes.md`。

## 3. 颜色

- 先中性色，再一个强调色；从 [uiGradients / SexyBlue](https://uigradients.com/#SexyBlue) 只取灵感，不默认紫渐变。
- 生成语义 token：bg/surface/text/muted/border/accent/danger；正文 ≥4.5:1。
- 渐变只用于氛围/hero/图表，不用于正文/表单默认态；渐变文字慎用。
- 详细：`frontend-design/color-and-type.md`。

## 4. 字体

- 在 [freefonts.space](https://freefonts.space/) 查 1–2 个家族，打开官网确认网页/App/Logo/PDF 授权。
- 自托管 woff2、subset、`font-display: swap`、fallback 栈；加载后截图验收，避免 CLS。
- 记录名称/作者/URL/许可/访问日期。
- 详细：`frontend-design/color-and-type.md`。

## 5. 图标与头像

- 图标：首选 [Kubai Icons](https://icons.kubai.design/)（加载 `kubai-icons`；统一 layered/duotone/line 风格、尺寸/粗细，颜色走 token/`currentColor`，可访问名称；名称查 catalog）；备选 [IconPark](https://iconpark.oceanengine.com/home)。已有图标体系沿用，不整站替换。
- 头像：[DiceBear](https://www.dicebear.com/)，稳定 seed、统一画风、确认画风许可；本地/自托管优先。
- 不用 emoji 当图标；不用真人照片冒充用户；固定宽高避免 CLS。
- 详细：`frontend-design/asset-sources.md`。

## 6. 组件

- React：优先项目已有组件 → [shadcn/ui](https://www.shadcn.net/zh/docs) 原语 → 自建。
- 营销页需要动效组件时看 [Magic UI](https://magicui.design/)；一个记忆点，不整页堆。
- 单个 CSS 元素参考 [Uiverse](https://uiverse.io/)；逐条核对许可/a11y/质量。
- [LeiBox](https://leibox.pantoria.cn/) 只做灵感/交互参考，不直接搬资产/代码。
- 新增依赖前说明体积/许可/维护成本；不确认不装。
- 详细：`frontend-design/component-sources.md`。

## 7. 动效与 Shader

- 先静态页面，再一个 orchestrated moment；微交互用 CSS，编排用 [Anime.js](https://animejs.com/documentation)。
- 只动 transform/opacity；SPA 卸载清理；reduced-motion 降级。
- Shader 只做 hero/氛围；[Shaders](https://shaders.com/) 组件需 WebGPU，必须有静态/透明 fallback。
- 不给表单/表格/长文加 shader；不自动播放高成本效果；测低端设备/电量。
- 详细：`frontend-design/motion-and-effects.md`。

## 7.5 状态工作台与压力测试

- 复杂组件用临时 `state-machine` 页：loading/empty/error/success/disabled/permission/offline/长文本/大量数据，每个状态用 mock data + switcher 摆出来；用完删除。
- `break` 思路：320 宽、200% zoom、超长词、空数组/1000 条、RTL、键盘、触屏、慢网；找溢出/遮挡/丢焦点/丢滚动。
- 2–3 个真正不同的变体（不是换颜色）可并排评审；选一个并记录理由。
- 按设计稿还原时先量 grid/type/color/spacing，写保真契约；实现后并排截图。

## 8. 评审、验收与记录

- 先评审再验收：变更范围用 `/interface-review` 思路只审 introduced/regressed；全路由用 `/viewport-audit` 思路覆盖所有路由 × 关键宽度。
- 视口：1280×800（hero 完整）、1440×900、1024×768、820×1180、768×1024、390×844、320（无横向滚动）；多路由项目每路由×关键宽度。
- 键盘、focus、八态、对比度、reduced-motion；多路由项目加主流程/表单/列表/空态/错误态。
- 性能：首屏 JS/字体/图片/shader；无 CLS/长任务；低端设备可用。
- 许可：字体/图标/头像/组件/shader 来源记录到 `DESIGN.md` 或 `SOURCES.md`。
- Finish gate：Floor 16 条必过；Reflex 反模式确认；fresh-context reviewer 复核；`GATE: PASS/OPEN/DONE` 记录。详见 `frontend-design/polish-and-review.md`。
- 运行设计反模式检查（可选门禁）：

```bash
node "<资源目录>/frontend-design/check-design.mjs" --root . --fail-on P1
```

- 交付写清：已检查/未检查/无法验证；不把“看起来不错”写成全部通过。

## 9. 常见错误

- 先选 Magic UI/Uiverse/Shader，再硬塞内容 → 模板感。
- 默认紫渐变 + 三卡片 + 玻璃拟态 + emoji 图标。
- 5 种字体/多套图标；颜色散落 hex；渐变文字当标题。
- 字体/图标/头像/组件未确认许可就提交。
- 每段 fade-up、滚动劫持、shader 承载关键内容。
- `transition: all`、动画 width/height/top/left、focus ring 淡入、hover 依赖触屏。
- 只做成功态；空态/错误态/加载态缺失；复杂组件没摆过全状态。
- 每个标题上都有 eyebrow/大写小标签；标题里一个彩色词；整页空框/只有照片；hero 没占住首屏。
- 每页末尾都放邮件订阅；表单显示“谢谢”但实际没发送；用 stock 图冒充客户/产品。
- 评审只扫一眼/自己给自己放行；把旧问题混进本次变更评审。
