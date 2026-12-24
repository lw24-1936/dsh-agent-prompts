# Kubai Icons 选型与前端接入

> 来源：[kubai087/kubai-icons](https://github.com/kubai087/kubai-icons)（commit `8ca4c7eccc136f1b377ee7931d6927d45f0d5128`，图标与框架包 MIT）。本目录只做「在已有开源图标里选型并正确接入」，不包含上游的绘制引擎/风格 skill。

## 何时用

前端开发需要**功能图标**（导航、按钮、工具栏、表单、列表、空态、状态提示）时，优先考虑 Kubai Icons；用户提到 Kubai Icons、icons.kubai.design、`kubai-icons-*` 或要统一图标库时必用。项目已有统一图标体系时沿用，不擅自替换。

## 文件

| 文件 | 内容 |
|---|---|
| `catalog.md` | 常用图标中文/英文用途对照；三风格差异与回退；名称查法 |
| `catalog.json` | 完整名称/分类索引：layered 3168、duotone 822、line 1463（仅名字，无 SVG 路径） |
| `usage.md` | 风格选择、React/Vue/Svelte/Solid/原生/静态接入、props、trigger、a11y、许可边界 |
| `LICENSE-ICONS` | 上游 MIT 图标/包许可证（Copyright (c) 2026 Kubai087 and contributors） |
| `SOURCES.md` | commit、版本、元数据生成方式、未纳入内容 |

## 最简流程

1. 确认项目栈/已有图标体系/设计 token；决定新增还是替换（默认只新增所需图标，不整站替换）。
2. 选风格：**layered** 营销/网页有质感；**duotone** 16–48px 导航/按钮/列表；**line** 与文字并排的工具栏/表单。
3. 在 `catalog.json` 对应风格的 `names` 中确认名称；`catalog.md` 查常见用途。**同名不一定三风格都有，别猜导出。**
4. 未安装依赖先询问用户；用项目包管理器安装对应包（React `kubai-icons-react`、Vue 3 `kubai-icons-vue`、Svelte `kubai-icons-svelte`、Solid `kubai-icons-solid`、原生 `kubai-icons`、静态 `kubai-icons-static`）。
5. 按 `usage.md` 导入/设置 `size`/`color`/`variant`/`trigger`；做 `aria-hidden`/可访问名称、键盘与 reduced-motion 检查。
6. 记录实际包版本与来源到项目设计/依赖记录；运行构建和视觉检查。

## 许可红线

- 图标和框架包（除 `kubai-icons-style`）是 MIT；使用时保留声明。
- 上游 skill 的 `SKILL.md`/`PROMPT.md`/`src/`/`scripts/`、`styles/` 与 `kubai-icons-style` 是 **Kubai Icons / Style Engine 自定义 source-available 许可**，不是 MIT；本插件没有复制它们，也不自动安装/执行风格引擎。
- 上游 `site/`、`tools/`、`tests/`、`docs/` all rights reserved；只参考公开 README/许可说明，不复制。
- 本目录的 `catalog.json`/`catalog.md` 由 MIT 元数据（`kubai-icons-static@0.33.1`）精简生成；不是官方图标集合包。
