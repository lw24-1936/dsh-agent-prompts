# 前端视觉设计与评审

> **加载场景**：做/改/评审页面、落地页、产品页、后台、仪表盘、表单、空态/错误态；需要视觉方向、设计系统、排版/色彩/布局/动效；页面“看起来像 AI 模板”；需要设计评审/浏览器验收时。
>
> **不适用**：纯后端、纯数据、无 UI 的任务。
>
> **微信小程序**：视觉/设计评审可参考本技能与 `wechat-miniprogram/mobile-standards.md`；但 WXML/WXSS/`wx.*` 的开发流程、隐私/审核/发布用 `wechat-miniprogram-engineering`，不要把 Vue/Web 写法套进 WXML。

## 一、先定方向，不先写代码

1. 读 brief：subject、audience、primary job、约束、真实内容/资产、现有 `DESIGN.md`/设计系统。
2. 判断 surface 模式：**Persuade / Operate / Read / Experience**；同一页面可有主模式，但不要后台套营销 hero。
3. 先产出产品/设计系统方向：产品类型 → pattern/style/palette/type/effects/anti-patterns；写 `PRODUCT.md`/`DESIGN.md`，用 `frontend-design/design-intelligence.md` 的矩阵，不要直接套模板。
4. 写 5–8 行视觉方向：关键词、排版、色彩、布局、图像、动效；说明“为什么适合这个 subject”。按 `frontend-design/brief-and-direction.md` 的 brief/方向结构填写；版式选型参考 `frontend-design/patterns.md`；资源工作流见 `frontend-design/workflow.md`。
5. 需要参考图时收集 2–3 个，提取原则，不复制代码/文案/图片/标志性效果。

缺 subject/audience/job 时先问或明确假设；不要直接生成通用模板。

## 二、视觉质量底线

- **排版**：1–2 个字体家族（最多 3 个，且第三个只做 outlier）；正文 ≥16px、行高 1.5–1.65、行宽 65–75ch；display ≤6rem、tracking ≥-0.04em；标题不溢出；不要系统字体当 display，不要标题单词换色/全大写小标签/无意义 eyebrow/编号。
- **色彩**：颜色只走 token；先中性色再强调色；正文对比度 ≥4.5:1，大字/图标/ring ≥3:1；彩色表面次级文字从色相/前景推导，不用灰；暗色模式单独验证；不要纯黑/纯白裸色（token 内除外）、不要默认紫/淡紫渐变。
- **布局**：一屏一个主任务/一个 section；hero 独占首屏，1280×800 内 headline/lede/primary action 全可见；左右边缘对齐；卡片不是默认容器，禁止嵌套卡片；容器有 max-width（约 1360–1520）居中，宽屏增长 gutter 不是 measure。
- **间距与密度**：默认中高密度（内容/工具/后台先紧凑再谈留白）。用 4px 基数：页面左右留白移动 12–16 / 桌面 20–24px，卡片内边距 14–18px（紧凑 10–14），卡片间距 10–14px（默认 12），区块间距 20–28px（默认 24），标题/标签内部 4–8px。保持「卡片间距 < 卡片内边距 < 区块间距」、组内紧组间松、标题上方留白大于下方；同屏 ≤4 档，>48px 的常规间距必须能用展示型 brief 说明。营销/品牌页可放宽到区块 48–64px，Hero/关键视觉才用 72–96px+；紧凑不牺牲 44×44px 触控目标、对比度与可读性。
- **内容预算**：hero 只有 headline（≤7 词/50 字符）+ 一句（≤12 词）+ actions；一屏约 ≤80 words；全页 6–9 sections、≤450 words；不要 hero + 三卡 + CTA + footer 的默认骨架。
- **材质**：边框/阴影/圆角统一 token；阴影有偏移+柔化；不要零偏移彩色光晕、硬偏移阴影、玻璃拟态当默认。
- **动效**：一个 orchestrated moment，不是每段 fade-up；只动 transform/opacity；禁 `transition: all`、禁动画 width/height/top/left；尊重 `prefers-reduced-motion`；不做滚动劫持/随机闪烁；focus 环即时出现。
- **图标**：做前端功能图标时，**优先加载 `kubai-icons`**（Kubai Icons 开源库：layered / duotone / line，先选一种统一风格，名称必须查 catalog，不能编造）；已有统一图标体系则沿用。统一粗细/圆角；不用 emoji/Unicode 字符当图标；不用画得像真 logo 的仿制品；未经确认不新增依赖。
- **内容**：真实产品/场景/文案；没有就明确占位；不编客户 logo/评价/统计；不交付 lorem ipsum；表单没接后端不能显示“已发送”。

## 三、资源与工具（按任务选）

先读 `frontend-design/workflow.md` 定顺序，再按任务查 `frontend-design/toolbox.md`：

| 任务 | 入口 | 关键约束 |
|---|---|---|
| 产品/设计系统 | `frontend-design/design-intelligence.md` | 产品类型→pattern/style/palette/type/effects；PRODUCT/DESIGN；MASTER+页面覆盖 |
| 评审/打磨/Finish | `frontend-design/polish-and-review.md` | Floor/Reflex/Finish；变更范围评审；所有路由×宽度；fresh-context reviewer |
| 状态工作台/压力测试 | `frontend-design/polish-and-review.md` | 一个组件所有状态；320/200%/长文本/空/错/RTL；变体/设计稿还原 |
| 页面布局 | `frontend-design/layout-recipes.md` + CSS Grid Generator / CSS Layout Generator | 生成器只做起点；语义结构、多视口、无溢出 |
| 配色/渐变 | `frontend-design/color-and-type.md` + uiGradients（SexyBlue） | 先中性色；不默认紫渐变；正文 ≥4.5:1 |
| 字体 | `frontend-design/color-and-type.md` + freefonts.space | 授权以官网为准；1–2 家族；自托管/fallback |
| 图标/头像 | `kubai-icons` + `frontend-design/asset-sources.md` + DiceBear | **功能图标优先 Kubai Icons**（React/Vue/Svelte/Solid/静态，MIT 图标/包）；名称查 catalog；统一风格；a11y；固定尺寸；IconPark 为备选 |
| 组件 | `frontend-design/component-sources.md` + shadcn/ui / Magic UI / Uiverse / LeiBox | 已有组件优先；不整库装；逐个核对许可/a11y |
| 动效/Shader | `frontend-design/motion-and-effects.md` + Anime.js / Shaders | 一个 orchestrated moment；reduced-motion；shader 有 fallback |
| 来源/许可 | `frontend-design/SOURCES.md` | 字体/图标/头像/组件/shader 都记录 |

规则：

- **工具是输入，不是默认值**：先有 brief/方向，再选；不要先选 Magic UI/Shader 再硬塞内容。新页面默认按 `workflow.md` 的工具链起步（布局→颜色→字体→图标/头像→组件→动效/Shader）；不采用时说明原因。
- 不未经确认新增依赖/字体/图标包/shader；先说明体积、许可、维护成本。
- 纯静态/Vue 项目不为一个 React 效果引入 React；用 CSS/anime.js 复刻或放弃。
- 第三方素材/代码的许可与来源记录到 `DESIGN.md` 或 `SOURCES.md`。
- 需要**高保真跨媒介设计生产**（三个真实方向初稿、原生可编辑 PPTX、信息图/小红书/App Store 宣传图、动画视频、逐屏截图打磨与设计评审）时，联动 `huashu-design`；日常网页/设计系统/浏览器验收仍用本技能，两者可组合。功能图标选型继续用 `kubai-icons`。

## 四、四态与可访问性

每个数据区域/页面必须有：

- loading：骨架/进度/文案，不是空白闪烁
- empty：为什么空 + 下一步
- error：发生了什么 + 恢复动作，不泄露内部细节
- 边界：超长文本、空数组、大量数据、权限不足、网络慢/断网
- 组件/控件：hover/focus/active/disabled/loading/error/success/empty 八态；复杂组件用临时 state-machine 页把每个状态和 mock data 摆出来
- 压力测试：320 宽、200% zoom、超长词/长列表/空数据/RTL/键盘/触屏，找溢出/遮挡/丢焦点/丢滚动

可访问性：

- 语义标签、表单 label、图片 alt、按钮可键盘触发
- focus ring 可见，不要全局 `outline: none`
- 触控目标 ≥44×44px；对比度达标；错误不只靠颜色
- modal/drawer 有 focus trap，关闭后焦点回到触发元素
- 动画有 reduced-motion 降级

## 五、反 AI 味

默认避免：

- 紫/淡紫渐变主视觉；三张同尺寸“图标+标题+文字”卡片；大数字+小标签 hero
- 每段 eyebrow、无意义 01/02/03、每段 fade-up、每卡 hover 同一效果
- 渐变文字、玻璃拟态、单边色条、硬偏移阴影、幽灵卡片、过度圆角
- emoji 当图标、系统字体当 display、假 logo/评价/统计、参考站资产
- `transition: all`、布局属性动画、滚动劫持
- 全站大留白：卡片内边距 ≥32px、卡片 gap ≥24px、区块 padding ≥96px 而内容很少；首屏空心或全页同一 gap

每条都要能被 brief 证明；否则替换，而不是“稍微调一下”。详见 `frontend-design/anti-slop.md`。

## 六、实现规则

- 先复用项目已有设计系统/组件/token；没有才新建。
- 不未经确认安装 UI 库/字体/图标包；先说明体积、许可、维护成本。
- 组件状态完整：hover/focus/active/disabled/loading/error/empty；不要只做成功态。
- 响应式至少覆盖 1440/1024/768/390；无横向滚动/溢出；移动端主任务优先。
- 浏览器默认表面（选择、caret、滚动条、focus ring、下划线、表格数字）与设计协调。
- 页面结构/组件/状态可维护；不要为一次性效果堆不可复用代码。

## 七、浏览器验收（必须）

在真实浏览器看渲染结果，不只看源码：

- 视口：1280×800（hero 完整）、1440×900、1024×768、820×1180、768×1024、390×844、320（无横向滚动）；多路由项目每路由×关键宽度
- 控制台无 error；无 404/CORS；无框架 warning
- 键盘走主流程；focus 可见；modal 可 Esc；触屏 hover 只做增强
- 四态实际可见；对比度抽查；reduced-motion 生效；脚本关闭/字体加载失败时内容仍可见
- 图片/字体/异步加载完成后再截图；UI 改动有改前/改后；多路由保存标注截图
- 记录“已检查/未检查/无法验证”，不把“看起来不错”写成全部通过

详见 `frontend-design/browser-check.md`。

静态反模式检查（可选，可做门禁）：

```bash
node "<资源目录>/frontend-design/check-design.mjs" --root . --fail-on P1
```

它只查紫色渐变、`transition: all`、lorem ipsum、图片缺 alt、可点击 div 等低误报项；**不判断好看**，不能替代上面的多视口浏览器验收。

## 八、设计评审

按 `frontend-design/visual-review.md` 与 `frontend-design/polish-and-review.md`：

- 先界定范围：refinement/redesign + 本次变更（interface-review）还是全屏/全路由（viewport-audit）；只报 introduced/regressed。
- 先给设计特异性 verdict（authored vs category-interchangeable），再 brief 覆盖/第一眼/层级/排版/色彩/布局/动效/状态/可访问性/响应式/内容诚实。
- 认知负荷 8 项 + Nielsen 10 启发式（0–4，可 n/a）+ 5 维 audit（a11y/性能/主题/响应式/实现完整性）；给健康分而不是只说“好看/不好看”。
- 发现分 P0–P3，写清位置/观察/影响/修复/验证；Floor 必过，Reflex 越过要写理由。
- 先修 P0/P1；每轮重截关键视口；修改 token 同步 `DESIGN.md`。
- 最后交给未参与实现的新鲜上下文 reviewer 复核（hero + finish 两阶段更佳）。

## 九、自检

- [ ] brief/模式/视觉方向明确，不是直接套模板。
- [ ] 产品类型→设计系统方向（pattern/style/palette/type/effects）有依据；PRODUCT/DESIGN 已记录。
- [ ] 设计系统单一事实源；页面覆盖只写偏离；组件索引/语义 token 可复用。
- [ ] 1280×800 hero 完整；320–1920 无横向滚动；一屏 ≤80 words、6–9 sections。
- [ ] 默认中高密度：间距按 4px 体系，卡片间距 < 卡片内边距 < 区块间距；同屏 ≤4 档，>48px 常规间距有展示型 brief 依据。
- [ ] 变更范围评审只列 introduced/regressed；所有路由×关键宽度有截图/记录。
- [ ] Floor 16 条全过；Reflex 反模式确认；fresh-context reviewer 已复核。
- [ ] 复杂组件用 state-machine 摆全状态；320/200%/长文本/空/错/RTL 压力测试。
- [ ] 排版/色彩/布局/动效有体系，无默认 AI 套路。
- [ ] 四态、八态、键盘、对比度、reduced-motion 覆盖。
- [ ] 无假数据/假 logo/假发送/未授权资产；占位有标注。
- [ ] 字体/图标/头像/组件/shader 的来源与许可已记录；功能图标优先选用 `kubai-icons`（未编造名称/未擅自换全站体系）；没有未确认依赖。
- [ ] 动效/shaders 有 reduced-motion/静态 fallback；没有为效果牺牲性能。
- [ ] 设计评审发现已分级并处理/记录。
