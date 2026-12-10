# 组件库与参考站

> 目标不是“找最炫的组件”，而是用最少的依赖、最稳的可访问性，做出符合 brief 的界面。

## 1. shadcn/ui（React 优先）

- 中文文档：[shadcn.net/zh/docs](https://www.shadcn.net/zh/docs)；官方源：[ui.shadcn.com](https://ui.shadcn.com)。
- 模式：copy-in 组件 + Radix 无障碍 + Tailwind/CSS 变量；组件源码归项目，按需改。
- 适合：后台、表单、Dialog/Dropdown/Table/Tabs 等“必须有但不想自己造”的原语。
- 先查项目 React/Tailwind 版本与 `components.json`；不要整库安装，不要凭记忆写组件 API。
- 主题用语义 token；不要绕过 token 在组件里写死颜色。
- 中文站是社区翻译，API 以项目安装版本和官方文档为准。

## 2. Magic UI（营销/动效）

- [magicui.design](https://magicui.design/)；React + Tailwind + Motion 的动效组件参考。
- 适合：落地页 hero、bento、marquee、number ticker、border beam 等**一个**记忆点。
- 不适合：后台表单、数据表、每个区块都动；不要为了用而用。
- 静态页/Vue 项目不要为了一个组件引入 React；用 CSS/anime.js 复刻，或放弃。
- 安装前确认 Tailwind/Motion 版本、bundle 体积、SSR/hydration；先读官方组件页，不凭记忆。

## 3. Uiverse（CSS/HTML 元素）

- [uiverse.io](https://uiverse.io/)：社区按钮、卡片、加载、表单、tooltip 等，提供 HTML/CSS、Tailwind、React、Figma。
- 适合：缺一个具体小元素、需要视觉参考；先看效果，再读代码。
- 质量参差：逐条检查语义、键盘、对比度、`:focus-visible`、reduced-motion、响应式。
- 许可：站点称免费，但**每个元素/作者的授权可能不同**；使用前看元素页/作者说明，必要时替换或重写。
- 不要复制带个人品牌/第三方 logo 的内容；不要整段 CSS 带 `!important` 硬覆盖。
- 改写为项目 token/组件，不保留随机 class 名。

## 4. LeiBox（灵感/交互实验）

- [leibox.pantoria.cn](https://leibox.pantoria.cn/)：UI 灵感、交互实验、组件分类；有文档/MCP/组件库。
- 定位：**参考和学习**，不是默认可商用素材库。页面明确“仅供学习使用”，第三方设计/代码/素材权利归原权利人。
- 可以学结构、动效节奏、交互模式；不要直接复制资产/代码/品牌元素。
- 需要复用代码时，先核对原组件来源与许可；无法确认就只做参考，自己实现。
- 不要把它当成“免费组件仓库”批量搬进项目。

## 5. 选型顺序

```text
项目已有组件/设计系统
  → shadcn/ui 原语（React）
  → 项目内自建
  → Uiverse 单个元素参考
  → Magic UI（营销动效，最多一个记忆点）
  → LeiBox（只做灵感）
```

- Vue 项目：优先项目组件库/自建；shadcn 的交互契约可参考，Magic UI 效果用 CSS/anime.js 复刻。
- 不要同时引入 shadcn + 另一套完整组件库；先解决 token/无障碍，再谈组件数量。
- 任何新增依赖：说明体积、许可、维护成本、替代方案；未经确认不装。

## 6. 验收

- [ ] 用了项目现有组件/token，没有重复造轮子。
- [ ] 组件有 hover/focus/active/disabled/loading/error/empty 状态。
- [ ] 键盘/读屏可用；Dialog 有 focus trap/Esc；表格有表头。
- [ ] 没有整库引入/无用依赖；包体积可解释。
- [ ] Uiverse/LeiBox 等来源与许可已记录；没有复制未授权资产。
