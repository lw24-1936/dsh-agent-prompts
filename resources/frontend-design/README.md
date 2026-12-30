# 前端视觉设计（按需查阅）

> 用于“做页面/改页面/评审页面”的视觉方向与设计质量。它不替代组件规范与代码规范，而是补上**审美、层级、排版、动效、反 AI 味与浏览器验收**。
>
> 只读当前任务需要的文件；不要一次载入全部。

| 文件 | 内容 | 何时读 |
|---|---|---|
| `workflow.md` | 前端项目资源工作流：布局→颜色→字体→图标/头像→组件→动效/Shader→验收 | 开始一个前端项目/改版 |
| `design-intelligence.md` | 产品类型→pattern/style/palette/type/effects/anti-patterns；PRODUCT/DESIGN；MASTER+页面覆盖；默认中高密度间距表 | 定设计系统/方向 |
| `polish-and-review.md` | Taste/Hallmark/Impeccable/Interfaces.dev 的评审、打磨、Finish Gate | 评审/收尾/变更范围审查 |
| `toolbox.md` | 布局/配色/字体/图标/头像/组件/动效/Shader 工具索引与选型 | 选资源/工具时 |
| `layout-recipes.md` | Grid/Flex 布局生成器用法、页面骨架、响应式与反模式 | 布局/调整结构 |
| `color-and-type.md` | 配色 token、渐变、对比度、字体授权/加载/排版 | 定视觉/字体 |
| `asset-sources.md` | IconPark 图标、DiceBear 头像、可访问性与许可 | 选图标/头像 |
| `component-sources.md` | shadcn/ui、Magic UI、Uiverse、LeiBox 的选型与边界 | 选组件库/参考 |
| `motion-and-effects.md` | Anime.js、Shaders、动效性能与降级 | 做动效/Shader |
| `SOURCES.md` | 外部资源来源/许可清单与记录模板 | 使用第三方资源前 |
| `brief-and-direction.md` | 需求简报、surface 模式、视觉方向、排版/色彩/布局/动效、参考图 | 开始设计/改版前 |
| `visual-review.md` | 评审维度、认知负荷、Nielsen 启发式、P0–P3 分级 | 设计/代码评审 |
| `browser-check.md` | 四档视口、截图、状态、键盘、对比度、reduced-motion 验收 | 实现后/交付前 |
| `check-design.mjs` | 保守静态反模式检查（可做 `--fail-on P1` 门禁） | 实现后/CI |
| `anti-slop.md` | 通用 AI 味页面清单与替代方案；间距与密度反模式 | 设计/评审/自查 |
| `patterns.md` | 落地页/后台/文档/表单/空态/错误态的版式套路 | 选版式时 |

## 四条底线

1. **先定方向，再写代码**：subject、audience、主要任务、surface 模式没定，不要直接套模板。
2. **真实内容与真实状态**：不编造客户/评价/数据；必须有 loading / empty / error / 边界四态。
3. **必须看渲染结果**：在 1440 / 1024 / 768 / 390 四个宽度检查；只读源码不算验收。
4. **默认中高密度**：内容/工具/后台先紧凑再谈留白；卡片间距 < 卡片内边距 < 区块间距；营销/品牌/展示页才放宽，>48px 的常规间距要能说明用途。

## 来源

学习总结自：

- [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design)
- [Taste Skill](https://github.com/Leonxlnx/taste-skill)（MIT）
- [Impeccable](https://github.com/pbakaus/impeccable)（Apache-2.0）
- 以及 WCAG / Nielsen 可用性启发式 / 排版与动效的公开资料

不是原文复制；具体归属见仓库根 `NOTICE.md`。

## 外部资源

布局/配色/字体/图标/头像/组件/动效/Shader 的具体入口、许可与选型见 `toolbox.md`、`workflow.md`、`SOURCES.md`；使用前核对原始来源，不把“免费”当成可任意商用。
