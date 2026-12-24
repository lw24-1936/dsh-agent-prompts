# 前端资源来源与许可清单

> 访问/整理：2026-12-10。许可以官方最新页面为准；本文件不是法律意见。
> 使用任何第三方字体、图标、头像画风、组件、模板、shader 前，打开原始来源核对，并把实际使用的条目记录到项目 `DESIGN.md` 或本表。

| 资源 | 用途 | 许可/来源要点 | 使用注意 |
|---|---|---|---|
| [Anime.js 文档](https://animejs.com/documentation) | 动效/时间线/滚动/layout | 许可以官方仓库为准 | 按项目版本用 API；只动 transform/opacity；清理实例 |
| [shadcn/ui 中文文档](https://www.shadcn.net/zh/docs) | React 组件/主题 | 社区中文站；组件源自 shadcn/ui（MIT） | 以项目安装版本/官方 [ui.shadcn.com](https://ui.shadcn.com) 为准；不要整库复制 |
| [Magic UI](https://magicui.design/) | 营销页动效组件 | 许可以官方仓库为准 | React/Tailwind/Motion；静态页/Vue 用 CSS 复刻；克制 |
| [Shaders](https://shaders.com/) | WebGPU shader 效果 | 页面称组件 MIT；桌面 app 另有条款 | 需 WebGPU；必须有静态/透明 fallback；性能与电量 |
| [LeiBox](https://leibox.pantoria.cn/) | UI 灵感/交互参考 | 页面声明仅供学习；第三方权利归原权利人 | 不当免费素材库；复用代码/资产前核对原始许可 |
| [Uiverse](https://uiverse.io/) | HTML/CSS/Tailwind 组件 | 站点称个人/商业免费，但每个元素授权可能不同 | 逐条核对元素页；适配 token/a11y；不要整段 `!important` |
| [Kubai Icons](https://github.com/kubai087/kubai-icons) | 功能图标（首选） | 图标/元数据/框架包 MIT（2026-12-24 commit `8ca4c7e`，v0.33.1）；绘制 skill/风格引擎 `kubai-icons-style` 自定义 source-available；网站/工具/文档 all rights reserved | 使用现有开源图标库，加载 `kubai-icons`；名称查 catalog；不复制/不自动安装绘制引擎；已有项目图标体系沿用 |
| [IconPark](https://iconpark.oceanengine.com/home) | 图标（备选） | 许可以官方仓库/站点为准 | 统一主题/粗细；SVG/按需组件；`currentColor`；可访问名称 |
| [DiceBear](https://www.dicebear.com/) | 头像 | 代码 MIT；画风 CC0/CC BY 等；托管 API 非商业免费，商业用库/自托管 | 确认画风许可；seed 稳定；隐私；固定尺寸/alt |
| [自由·字体 freefonts.space](https://freefonts.space/) | 免费商用字体索引 | 索引站，非法律意见；授权以字体官网为准 | 核对网页/App/Logo/PDF 场景；自托管/subset/fallback |
| [CSS Grid Generator](https://cssgrid-generator.netlify.app/) | Grid 布局生成 | 工具；生成 CSS | 替换语义结构；移动端重排；检查溢出 |
| [CSS Layout Generator](https://layout.bradwoods.io/customize) | Grid/Flex 布局生成 | 工具；生成 CSS/HTML | 不保留占位 div；DOM 顺序/响应式 |
| [uiGradients / SexyBlue](https://uigradients.com/#SexyBlue) | 渐变/配色灵感 | 许可以站点为准 | 不默认紫渐变；对比度；渐变不用于正文/表单 |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | 艺术方向/参考图/浏览器检查 | MIT；v2.5.1，381 行 SKILL + 22 references | 吸收方法与检查顺序，不复制其 1631 个 assets/文案/kit |
| [Impeccable](https://github.com/pbakaus/impeccable) | 设计操作词/评审/audit | Apache-2.0；v4.13.8，24 命令 + 44 references | 使用动作词/评分结构；不复制其命令实现/脚本 |
| [Hallmark](https://github.com/Nutlope/hallmark) | 反 AI 味/Finish gate/主题方法 | MIT；v2.0.0，16 Floor + 24 references + 51 主题 md | 吸收 Floor/Reflex/Finish 与检查项；不照搬主题/照片/脚本 |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 产品类型→设计系统决策 | MIT；80 可检索风格/194 产品与色板/74 字体配对/141 UX/20 动效/25 图表/23 栈 | 用压缩决策矩阵；不复制 CSV/105 图标数据/Python 工具 |
| [Interfaces.dev Skills](https://interfaces.dev/magazine/skills) | 变更评审/视口审计/设计系统/UI 打磨/状态工作台 | 站点文章/部分技能需订阅；公开 19 个 skill 页 | 不复制订阅内容/代码；只吸收公开流程与检查维度 |

## 记录模板

```text
名称：
URL：
作者/厂商：
许可证/授权说明：
使用范围（Web/App/Logo/PDF/再分发）：
是否修改：
访问日期：
```

## 规则

- **“免费”不等于“可任意商用/再分发”**；字体、图标、头像画风、社区组件、参考站素材各有许可。
- 不把第三方 logo、插画、截图、字体文件直接提交进仓库，除非明确允许。
- 无法确认许可：换资源、让用户确认，或只做参考后自己实现。
- Shader/动效组件还要确认浏览器支持、性能与 fallback，不只是许可。
