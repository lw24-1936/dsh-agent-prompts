# Kubai Icons 前端接入指南

> 适用范围：在 React / Vue / Svelte / Solid / 原生 JS / 静态 HTML 项目中使用 Kubai Icons 的现有功能图标。选型前先读 `catalog.md`；完整图标名称集合在 `catalog.json`。

## 1. 先做选型，不要先装包

1. 读项目 `package.json`、锁文件、样式 token 和已有图标组件：**项目已有统一图标体系时沿用**，不要为了本技能全站替换或混用多套。
2. 明确图标用途（导航、按钮、工具栏、表单、列表、空态、状态提示）和尺寸；**先选一种风格并全项目统一**。
3. 在 `catalog.json` 对应风格的 `names` 中确认名称，再到 `catalog.md` 看常用映射；**不要凭记忆编造导出名**，同名图标不是每种风格都有。
4. 未安装依赖时先问用户；确认后再用项目包管理器安装（不要自动 `npm install`、不要混用 npm/pnpm/yarn/bun）。已有依赖则直接用。
5. 使用 `git diff`/视觉检查确认真实渲染；不要把文档示例当作已运行证明。

## 2. 风格选择

| 风格 | 何时选 | 导入路径（React 示例） | 尺寸参考 |
|---|---|---|---|
| layered（默认，分层动态） | 网页/营销页、需要悬停形变与质感；不指定风格且放网页里 | `kubai-icons-react` | 24–96px |
| duotone（双色面性） | 导航、按钮、列表、标签页等小尺寸界面图标 | `kubai-icons-react/duotone` | 16–48px |
| line（线性） | 工具栏、菜单、表单等与文字并排 | `kubai-icons-react/line` | 16–32px |

- layered 图标有 SVG + JS 悬停动效；duotone/line 可静态用，也可带动效。
- **不要全站混用 layered + line**；只有明确的视觉层级需要时才用第二种风格，并保持同一区域的 stroke/圆角/视觉重量一致。
- emoji/Unicode 字符不当功能图标；不要让 AI 随手画 SVG 代替图标库。

## 3. 各框架接入

### React（`>=18`）

```tsx
import { Folder, CalendarCheck, Bookmark } from 'kubai-icons-react';
// 风格导入：'kubai-icons-react/duotone' 或 'kubai-icons-react/line'

<Folder />
<CalendarCheck size={32} color="#22C55E" badgeColor="semantic" />
<Bookmark variant="soft" onActiveChange={(saved) => save(saved)} />

<button data-kubai-trigger>
  <Folder size={18} trigger="parent" /> 打开
</button>
```

- Props：`size`、`color`、`variant`、`badgeColor`、`trigger`、`hover`、`active` / `defaultActive` / `onActiveChange`、`title`，以及 SVG 原生 props。
- `DynamicIcon` 从 `kubai-icons-react/dynamic` 导入，按名称加载；**优先具名导入**，tree-shaking 更好、SSR 更可控；dynamic 仅按需使用。
- line：`kubai-icons-react/line` 额外支持 `strokeWidth`（>0，默认 2）和 `variant`（`outline` / `line-duo` / `fill` / `solid-tint`）。

### Vue 3（`>=3.3`）

```vue
<script setup>
import { Folder, BellOff } from 'kubai-icons-vue';
// 风格导入：'kubai-icons-vue/duotone' 或 'kubai-icons-vue/line'
</script>

<template>
  <Folder :size="28" color="#6366F1" />
  <BellOff variant="soft" title="已静音" />
</template>
```

- Props：`size`、`color`、`variant`、`badgeColor`、`trigger`、`hover`、`active`（`v-model:active`）、`defaultActive`、`title`。
- `DynamicIcon` 从 `kubai-icons-vue/dynamic` 导入；line 的 stroke 属性为 `stroke-width`，`variant` 同上。
- SSR 项目优先具名导入；动态加载放客户端边界。

### Svelte / Solid / 原生 JS

- Svelte：`kubai-icons-svelte`（依赖 Svelte ^5.20.0）；Solid：`kubai-icons-solid`（依赖 solid-js ^1.9）；导入路径/风格子路径同名（`/duotone`、`/line`），以已安装包 README/types 为准。
- 原生 JS：`npm i kubai-icons`，`import { Folder, createIcon } from 'kubai-icons'`；`createIcon(Folder, { size: 24 })` 返回 SVG 元素；有 `<kubai-icon>` web component / CDN 用法，见包 README。**core README 示例使用小写导出，框架包示例使用 PascalCase；实际以安装包 `dist/index.d.ts` 为准**。

### 静态 SVG / 设计工具 / `<img>`（`kubai-icons-static`）

```bash
npm i kubai-icons-static
```

```html
<img src="https://cdn.jsdelivr.net/npm/kubai-icons-static@0/svg/folder.svg"
     width="28" height="28" alt="" />
```

- 包内目录：`svg/`（默认蓝 #5393FF）、`svg-soft/`（蓝灰柔和）、`svg-duotone/`、`svg-duotone-mono/`、`svg-line/`（`currentColor`，2px 描边）；元数据 `icons.json` / `duotone.json` / `line.json` / `categories.json`。
- 其他颜色可用 CDN/API `https://icons.kubai.design/api/icon/folder.svg?color=EC4899` 或网站下载指定颜色。
- 每个文件含投影边距，28px 图片对应 24px live 图标。
- 静态资源无需 JS；不想要悬停动效时优先静态版，或把 live 组件 `trigger="none"`。

## 4. 行为与无障碍

- `trigger`：`hover`（默认，图标自身）、`parent`（最近的 `[data-kubai-trigger]`，否则父元素）、`auto`（最近的 button/link/tab/menu item/switch/listbox option/`[data-kubai-trigger]`；无交互父级、处于 `[data-kubai-still]` 或状态 glyph 时不动）、`none`（不动）。
- disabled 父级不会播放；状态 glyph（check/dot/chevron/loader 等）保持静止；列表行不想全部动时给列表加 `data-kubai-still`。
- React/Vue 的 `trigger="parent"`/`"auto"` 需按库实现挂载时机使用；原生 core 在同一次 task 创建图标时绑定，详见包源码/文档。
- **无障碍**：纯装饰图标应 `aria-hidden="true"` 或由组件支持的方式隐藏；有信息含义的图标给 `title` 或相邻可见文本；交互按钮必须自身有 accessible name（可见文字或 `aria-label`），不要只靠图标/标题。图标颜色与背景至少 3:1，正文按 WCAG 4.5:1。
- 用户开启 `prefers-reduced-motion` 或页面是低动效场景：用静态版或 `trigger="none"`/关闭悬停，不牺牲功能说明。
- 图标不是 logo；不要仿制品牌标志或暗示合作；不要给每个图标硬编码颜色，尽量用设计 token/`currentColor` 与一处 `color` 配置。

## 5. 许可与依赖边界

- **MIT**：图标定义/元数据与框架包（`kubai-icons`、`kubai-icons-react/vue/svelte/solid/static` 等，除 `kubai-icons-style`）。复制源码时保留版权/许可声明；在 `DESIGN.md`/`SOURCES` 记录使用的包与版本。
- **自定义许可（source-available）**：上游 skill 的 `SKILL.md`/`PROMPT.md`/`src/`/`scripts/`、`styles/`、`kubai-icons-style` 风格引擎。不要把它们当作 MIT 复制/再分发；本插件只提供自有选型指南，不包含该引擎/绘制脚本。
- **网站/工具/测试/文档**：上游 `site/`、`tools/`、`tests/`、`docs/` 为 all rights reserved，不复制。
- 不要自动执行 `npx kubai-icons-style@latest`、下载/安装包或添加依赖；需要时让用户确认。
- 不使用 DynamicIcon 加载不可信远端名称；图标名仅来自 catalog/已安装包。
