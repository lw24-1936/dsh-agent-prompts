# Kubai Icons 审查与集成记录

> 审查日期：2026-12-24。来源：[kubai087/kubai-icons](https://github.com/kubai087/kubai-icons)，审查 commit `8ca4c7eccc136f1b377ee7931d6927d45f0d5128`（2026-12-24，master）。

## 1. 读取范围

- README、LICENSING、LICENSE（Kubai Icons License）、licenses/LICENSE-ICONS（MIT）、LICENSE-ENGINE、package.json。
- 上游公开 SKILL.md、PROMPT.md、docs/authoring.md（只读了解能力与许可，未复制进插件）。
- 包说明：core、react、vue、svelte、solid、static、style 的 README/package.json（版本均 **0.33.1**）。
- 公开元数据：`kubai-icons-static@0` 的 `icons.json`（3168）、`duotone.json`（822）、`line.json`（1463）、`categories.json`（26 类）。

## 2. 能力定位

上游项目同时包含三类不同许可的内容，不能整体当作一个 MIT skill：

| 内容 | 许可 | 本插件处理 |
|---|---|---|
| 图标定义、badges、元数据、React/Vue/Svelte/Solid/core/static 包（除 style） | **MIT**（Copyright (c) 2026 Kubai087 and contributors） | 采用其现有图标与前端接入方式；精简 catalog 来自 MIT 元数据，附 MIT 许可 |
| 上游「画图标」的 SKILL.md / PROMPT.md / src / scripts / styles、`kubai-icons-style` 风格引擎 | **自定义 source-available**（Kubai Icons License / Style Engine License） | **不复制、不纳入、不自动安装/执行**；只参考公开使用说明与许可边界 |
| 官网 site/、tools/、tests/、docs/ 与设计 | **all rights reserved** | 不复制；只链接公开网站/文档 |

用户要求是「进行前端开发时会选择使用这个中的图标」——因此集成为**图标选型与接入技能**（不是重画/生成图标，也不是搬运上游 skill 源码）。新增 DSH 技能 `kubai-icons`，与 `frontend-design-craft`、`f2e-spec` 联动。

## 3. 吸收的能力

- 三种风格及选择：**layered**（分层动态，默认，网页/营销/24–96px）、**duotone**（双色面性，16–48px 导航/按钮/列表）、**line**（线性，16–32px 工具栏/表单，支持线宽与 `outline`/`line-duo`/`fill`/`solid-tint` 变体）。
- 各栈接入：`kubai-icons-react`（React ≥18）、`kubai-icons-vue`（Vue ≥3.3）、`kubai-icons-svelte`（Svelte ^5.20）、`kubai-icons-solid`（solid-js ^1.9）、`kubai-icons`（core/web component）、`kubai-icons-static`（独立 SVG/CDN）；具名导入优先、DynamicIcon 按需。
- 组件行为：`size`、`color`、`variant`、`badgeColor`、`trigger`（hover/parent/auto/none）、active 系列，静态/动态/SSR/reduced-motion 的取舍。
- 选型资产：
  - `catalog.json`：三种风格完整名称 + 分类计数（126 KB，无 SVG 路径，无图标代码）；
  - `catalog.md`：常用中文/英文用途映射、风格差异与回退（例如 `plus`/`x`/`check` 只在 line；duotone 无 chevron 名称）。
- 无障碍与工程规则：装饰/语义/交互图标区分、可访问名、token 化颜色、保留已有图标体系、不混用风格、未经确认不装依赖、构建/视觉验证。
- `resources/kubai-icons/LICENSE-ICONS` 保留 MIT 许可原文；`SOURCES.md` 记录版本/commit/生成方式。

## 4. 发现的问题与处理

| # | 发现 | 风险/影响 | 处理 |
|---|---|---|---|
| 1 | 仓库根 `LICENSE` 是自定义许可，但 `LICENSING.md` 说明图标/包是 MIT，style 引擎/网站另许 | 误把整仓当 MIT 或误复制 source-available skill/engine | 分层核对；只复制 MIT 元数据/许可；`usage/README` 明示许可红线；不纳入上游 SKILL/PROMPT/src/scripts/styles/site |
| 2 | 上游 SKILL 能力是「画新图标」，用户需求是「选择已有图标」 | 引入巨大引擎、脚本、Chrome 检查与不必要风险 | 新建 DSH 选型/接入技能；不复制绘制引擎；明确不是生成器 |
| 3 | 三种风格图标数量/名称不同（3168/822/1463），同名不都有 | 编造导出/错误使用导致构建失败 | 全量名称索引 `catalog.json`；`catalog.md` 标出差异；要求用对应风格 names 验证；不猜导出 |
| 4 | 图标名是 kebab-case，React/Vue 导出是 PascalCase，core README 示例为小写 | 导入名写错 | 文档说明转换示例，强调以安装包 `dist/index.d.ts` 为准 |
| 5 | 动效依赖 JS/hover trigger，有 `parent`/`auto` 绑定时机与 disabled/状态 glyph 例外 | SSR/无障碍/reduced-motion/动画成本 | 使用指南写明 `trigger` 语义；提供静态包/trigger=none 降级；优先具名导入；需真实客户端检查 |
| 6 | 上游建议安装/运行 `npx kubai-icons-style@latest`（自定义许可 CLI） | 自动改源码/依赖/许可风险 | 不自动安装/执行；标记为 source-available，需用户明确要求才另行处理（本插件不执行） |
| 7 | 包版本 0.33.1，peer 依赖不同（React18/Vue3.3/Svelte5.20/Solid1.9） | 版本不兼容/装错包 | 记录版本与 peer；先查项目栈和已安装版本；不自动升级/装包 |
| 8 | 上游网站/工具/测试/文档 all rights reserved；元数据从 CDN 拉取 | 版权/许可风险、catalog 过期 | 只使用 MIT 图标元数据；不复制受限内容；记录来源/commit/日期；catalog 为快照，使用时以已安装包/官网核对新增图标 |
| 9 | 图标集合大，若把 5300+ SVG 全放入插件会显著膨胀/重复维护 | 包体积/审查负担 | 只放 126KB 名称+分类索引，不复制 SVG/组件；按需安装官方包 |
| 10 | 现有项目可能已有 IconPark 等图标体系 | 强制替换破坏一致性/a11y | 规则改为「新增功能优先 Kubai；已有体系沿用；不整站替换/不混用」；IconPark 保留备选 |

## 5. 集成方式

- 新增技能 `kubai-icons`（DSH 入口 `skills/kubai-icons.md`）与 `resources/kubai-icons/`（README、usage、catalog.md、catalog.json、LICENSE-ICONS、SOURCES）。
- `frontend-design-craft`：图标规则/资源表/自检改为功能图标优先加载 `kubai-icons`；更新 `asset-sources.md`、`workflow.md`、`brief-and-direction.md`、`toolbox.md`。
- `f2e-spec`：增加功能图标联动的简短提示（不改变代码规范）。
- 更新 README/README.en、AGENTS、ARCHITECTURE、TRIGGER-MATRIX、NOTICE、CHANGELOG、PUBLISH、package 与测试；版本 0.19.0、技能 20 个。

## 6. 验证与未做

- 元数据解析/计数、catalog 生成、技能注册、资源引用、打包、文档链接、本地 DSH 加载通过自动化测试：**60/60 通过**、**198 个 tarball 文件**、**20 个技能**。
- **未**在真实 React/Vue/Svelte/Solid 应用中安装包或渲染截图；未运行上游 Chrome 检查/导出脚本；未运行 `kubai-icons-style`；未复制或执行上游 skill/engine。
- `catalog.json` 为 `kubai-icons-static@0` 在 2026-12-24 的快照；新版本可能新增图标，需更新元数据；固定导入前建议核对实际安装版本。
- 临时拉取目录 `_kubai_docs` 已删除。

## 7. 归属

- 图标/元数据/框架包：MIT，Copyright (c) 2026 Kubai087 and the Kubai Icons contributors；见 `resources/kubai-icons/LICENSE-ICONS`。
- 上游仓库与网站：https://github.com/kubai087/kubai-icons 、https://icons.kubai.design/ 。
- 本文档与 DSH 技能/资源为中文改写与适配，不包含受限绘制引擎/源码。
