# Kubai Icons：前端功能图标选型与接入

> **加载场景**：前端开发需要功能图标（导航、按钮、工具栏、表单、列表、空态/状态、卡片、菜单等），或用户提到 Kubai Icons / icons.kubai.design / `kubai-icons-*`、要统一图标库、替换 emoji 图标时。
>
> **定位**：从 [kubai087/kubai-icons](https://github.com/kubai087/kubai-icons) 的**开源图标与框架包（MIT）**中选择并接入现有图标；不是重画/生成图标，不包含上游绘制引擎或受限风格 skill。审查见 `docs/KUBAI-ICONS-REVIEW.md`。

## 核心规则

1. **优先使用 Kubai Icons 的现有功能图标**，尤其当项目没有已建立的图标体系、或用户要求使用 Kubai 时；已有统一图标体系的存量项目沿用原体系，默认只给新增功能选 Kubai，不整站替换、不混用多套图标。
2. **先选风格，再选图标**：
   - **layered（默认）**：分层动态、悬停形变，网页/营销页/需要质感；常用 24–96px；默认导入路径（React 示例 `kubai-icons-react`）。
   - **duotone（双色面性）**：实心双色，适合导航/按钮/列表/标签页等小尺寸；常用 16–48px；子路径 `/duotone`。
   - **line（线性）**：24 网格、可调线宽、四种变体，适合工具栏/菜单/表单与文字并排；常用 16–32px；子路径 `/line`。
   - 同项目/同区域保持一种风格和相近视觉重量；不拿 emoji、Unicode 字符或临时手绘 SVG 当功能图标。
3. **图标名必须查证**：读 `kubai-icons/catalog.md` 的常用映射，并在 `kubai-icons/catalog.json` 对应风格的 `names` 中确认。**同名图标不是三种风格都有**（例如 `plus`/`x`/`check` 仅在 line；layered/duotone 用 `circle-plus`/`circle-x`/`circle-check`；chevron 在 duotone 不存在）。不存在就换已存在的近似语义图标并说明，不要编造导出/组件。
4. **不自动添依赖**：先确认 `package.json` 是否已安装正确包和版本；未安装时先说明包名、为何需要、体积/许可，得到用户确认后用项目包管理器安装。已安装就直接用，不升级、不运行 `npx kubai-icons-style`。
5. **接入按栈选择**（详细见 `kubai-icons/usage.md`）：
   - React：`kubai-icons-react`（peer React ≥18），具名导入 `import { Folder } from 'kubai-icons-react'`；风格子路径 `/duotone`、`/line`。
   - Vue 3：`kubai-icons-vue`（Vue ≥3.3），`import { Folder } from 'kubai-icons-vue'`；子路径同上；`v-model:active`。
   - Svelte 5：`kubai-icons-svelte`；Solid：`kubai-icons-solid`；原生：`kubai-icons`（`createIcon`/`<kubai-icon>`）；静态/设计工具/`<img>`：`kubai-icons-static`。
   - 优先具名导入（tree-shaking/SSR 可控）；`DynamicIcon` 仅在需要按名称动态加载时用，不要用来猜名字。
6. **行为与无障碍**：
   - 默认 `trigger="hover"`；`parent`/`auto` 绑定到按钮/链接/菜单项/`[data-kubai-trigger]`；`none` 不动。不需要动效或 reduced-motion 场景用静态版/`trigger="none"`。
   - 纯装饰图标隐藏于辅助技术（`aria-hidden="true"`）；交互按钮必须有可见文字或 `aria-label`；有语义的图标用 `title`/相邻文字；不要只靠图标表达关键信息。
   - `size`/`color` 走设计 token，避免每个图标硬编码颜色；颜色对比度达标。
7. **许可边界**：图标和框架包（除 style）是 MIT；上游绘制 skill（`SKILL.md`/`PROMPT.md`/`src/`/`scripts/`/`styles/`）与 `kubai-icons-style` 是自定义 source-available 许可，不复制/不擅自安装/不把它当 MIT；网站/工具/测试/文档 all rights reserved。详见 `kubai-icons/README.md`、`kubai-icons/SOURCES.md`。
8. **验证**：运行项目已有构建/类型检查；实际看渲染尺寸、颜色、hover/焦点态、移动端、暗色/减少动效；记录使用的包和版本（`DESIGN.md`/依赖变更）。不要声称未运行的检查通过。

## 快速示例

```tsx
// React；若只需静态图标，用 kubai-icons-static，避免 JS 动效开销
import { Folder, CalendarCheck } from 'kubai-icons-react';

<Folder size={24} aria-hidden="true" />
<button data-kubai-trigger>
  <Folder size={18} trigger="parent" aria-hidden="true" /> 打开
</button>
```

```vue
<!-- Vue 3 -->
<script setup>
import { Folder, BellOff } from 'kubai-icons-vue';
</script>
<template>
  <Folder :size="24" />
  <BellOff variant="soft" title="已静音" />
</template>
```

```html
<!-- 静态 SVG，不需要 JS -->
<img src="https://cdn.jsdelivr.net/npm/kubai-icons-static@0/svg/folder.svg" width="24" height="24" alt="" />
```

## 自检

- [ ] 已检查项目已有图标体系；没有未经确认的依赖/替换。
- [ ] 已选一种风格；图标名在 `catalog.json` 对应风格中真实存在。
- [ ] 导入来自正确框架包/子路径；无编造的导出或 props。
- [ ] 装饰/语义/交互图标可访问；reduced-motion/静态选项已考虑。
- [ ] 许可记录正确；运行构建/类型检查并做了真实视觉检查。
- [ ] 没有复制/执行受限的绘制引擎、skill 源码或自动风格改造 CLI。
