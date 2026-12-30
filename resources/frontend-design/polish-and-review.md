# 设计打磨、评审与 Finish Gate

> 校准依据：Taste 2.5.1、Impeccable 4.13.8、Hallmark 2.0.0、Interfaces.dev 公开 19 个 skill（2026-12-12）。完整比对见 `docs/DESIGN-SKILL-CALIBRATION.md`。
>
> 这些是**方法/检查顺序**，不是要求安装对应工具。项目已有 checker/Playwright 就用；没有就人工截图。不要假装跑过它们的 CLI。

## 1. 先定范围

- **refinement**：保留现有身份/行为/文案/范围，只修问题；不偷偷 redesign。
- **redesign**：换视觉世界，但保留产品事实/内容/功能/约束；旧设计是 evidence，不是 polish 对象。
- **change review**：只审本次分支/PR/未提交改动引入/回归的问题。
- **full review**：审一个 screen/flow/whole app，跨 a11y/布局/文案/排版/颜色/UI/动效。

缺 `DESIGN.md` 不等于 greenfield；brief 指定品牌/年代/材质/字体时，brief wins。

## 2. Taste：构建规则与 Finish Gate

### 2.1 House rules（精简可执行版）

1. 图片/视觉下不放解释性 caption；许可署名集中放 footer 一行。
2. 每个视觉在 1440/1024/768/390 都真实渲染；不能是空框。
3. 一屏一个 section；hero 独占首屏；section 约 1–2 屏；下一节标题不能露进首屏。
4. 左右内容边缘对齐；组内紧、组间松。
5. 微交互有手感：链接卡抬起约 2px、图片 hover 放大 1.02–1.03、按钮 step/press、下划线绘制；不要 tilt/轮播/定时 tab。
6. 真实照片/品牌图标/真实产品 UI；无素材用诚实 stand-in 并在报告列出；产品图不能拿 stock 冒充客户。
7. 产品/品牌图标用真实全彩图标；小图表/图卡服务内容。
8. Shader/场景只给 tech/AI/dev/gaming/fintech/hardware；cafe/bakery/shop 用照片，不上 shader。
9. 地址只写街道/区域，不写门牌/邮编/坐标；电话用不可拨格式；联系地址用 `.example`。
10. 一个设计系统：一个按钮对、一种卡片、一个 radius scale、一种链接样式。
11. 真实事实/数字/引语/客户；没有就留空/标注，不编造。
12. 不复制参考站的代码/文案/图片/标志性效果；不改 kit/checker 来通过检查。

### 2.2 Finish Gate

构建前 arm gate；默认最多 3 轮，每次修复后重跑；状态：

```text
GATE: PASS / OPEN / DONE / SETUP / ERROR / OFF
```

- `OPEN`：仍有可修复 FAIL；把 open FAIL 写进报告，不假装通过。
- `DONE`：只有用户明确说“就这样/停止”才用；记录用户原话与 open FAIL。
- `SETUP/ERROR/OFF`：无法运行浏览器/检查；写明原因，不重跑刷状态。
- waiver：只对具体 finding，写清 target + 理由；不能用 waiver 掩盖系统性问题；超过 5 条视为失败。
- 报告第一行放 `GATE:`，再列 waiver/open FAIL、设计决定、假设事实、需客户提供的素材、未检查项。

## 3. Hallmark：Floor / Reflex / Finish

### 3.1 16 条 Floor（P0，不可 waive）

1. 颜色/字体只能来自 `:root` token/theme block；不能裸 hex/font-family。
2. 禁止 `transition: all`；禁止动画 `width/height/top/left`。
3. 罗马体标题里不能只有一个斜体词。
4. `html` 和 `body` 用 `overflow-x: clip`；不用 `hidden`/`100vw`。
5. 图片 grid track 用 `minmax(0,1fr)`；display head 加 `overflow-wrap:break-word; min-width:0`。
6. 每个交互元素有即时 `:focus-visible`。
7. 每个动画有 `prefers-reduced-motion: reduce` fallback；脚本关闭时内容可见。
8. 不编造 metric/testimonial/logo wall/case-study count。
9. 不用 eyebrow、tracked caps、small caps 小标签；标签/表头/导航用 body face，小一号、sentence case、不加字距。
10. 不用 middle-dot meta 串、箭头粘在链接文字上、装饰性状态点。
11. 不用紫蓝渐变、card-in-card、emoji 图标、手绘浏览器/OS 窗口。
12. 在 1280×800 下，hero 的 headline、lede、primary action 不滚动就全可见。
13. 一屏约 ≤80 words；hero 只有 headline + 一句 + actions。
14. 容器有 max-width 且居中；1920 下增长的是 gutter，不是 measure/grid 列数。
15. 记录设计决定（stamp/Picks/决策日志）；不能伪造 pass。
16. 有 linter 就跑；FAIL 修，REFLEX 修或记录理由；不能改 checker。

### 3.2 Reflex / Finish

- **Reflex（P1，可记录理由 waive）**：同尺寸 icon+heading 三卡、hero 大数字模板、01/02/03、gradient text、玻璃/模糊装饰、单边色条、硬偏移阴影、mono 当技术戏服、emoji 图标、几何遮罩冒充照片、每段同一种 reveal、每卡同一种 hover、每页末尾邮件订阅、photo wall、假产品 mock、假发送、每节同一种分隔。
- **Finish（P2/P3，回答不阻断）**：直引号/省略号、display 不用 `text-wrap:balance`、多个 filled primary、icon 彩色底、数字不用 tabular、多个 scroll 编排、假头像 hotlink、Lottie 过度、荧光笔位置、flex 不等高、字体超过 3 家族/3 权重、浏览器 surface（selection/caret/scrollbar）未主题化、网格最后一行落单、标题层级跳级、justify 无 hyphen、无 lang/title/description、hairline+大阴影等。

### 3.3 预评审 6 轴（1–5，<3 先改）

| 轴 | 3 分 | 5 分 |
|---|---|---|
| Philosophy | 有 tone | 有可被不同意的观点 |
| Hierarchy | 需要看第二眼 | squint test 仍清楚 |
| Execution | 2–3 个松细节 | 一次通过 gates |
| Specificity | 符合品类 | 换一个产品就不成立 |
| Restraint | 多一个装饰 | 删掉了自己喜欢的东西 |
| Variety | 与最近 3 次有 3 个结构轴不同 | 几乎不共享结构 |

记录最弱轴 + 修法；不要编造弱点。

### 3.4 Fresh-context review

- **Hero review**：hero 完成后、下方 section 开始前；看 4 张 hero 截图 + Picks/Material/Signature；第一词 `recapture/rebuild/fix/ship`。
- **Finish review**：全页完成后；看截图、源码、stamp/theme、hero review 结果；修复后自己按 recapture 评分 `resolved/partial/unresolved`。
- 两个 review 都应由**未参与实现**的 reviewer 做；不能自己读自己的 review prompt。没有 subagent 时才 `in-thread` 并记录。

## 4. Impeccable：操作词与 Craft Floor

### 4.1 24 个命令（含旧别名）

| 组 | 动作 |
|---|---|
| 定向 | `shape`（先规划 UX/UI）、`init`（PRODUCT.md）、`document`（从代码生成 DESIGN.md）、`extract`（抽 token/组件） |
| 调整 | `bolder` / `quieter` / `distill` / `colorize` / `typeset` / `layout` |
| 动效 | `animate` / `delight` / `overdrive` |
| 评审 | `critique`（UX + 评分）、`audit`（a11y/性能/主题/响应式/实现完整性） |
| 收尾 | `polish` / `harden` / `clarify` / `adapt` / `optimize` / `onboard` |
| 迭代 | `live`（浏览器选元素）、`generate`（生成变体） |
| 旧别名 | `craft` → `new-work`（已弃用，不再新增用法） |

`doctor` / `hooks` 是工具健康/钩子，不是设计命令，不计入 24。

### 4.2 Craft Floor（每次改 UI 前看）

- 对比度：正文/placeholder ≥4.5:1，大字 ≥3:1；彩色表面上的次级文字从该 hue 取，不用灰。
- 阴影有 offset + 柔化；零偏移彩色光晕是装饰。
- 间距与密度：默认中高密度；4px 体系；卡片内边距 14–18、卡片间距 10–14、区块间距 20–28；卡片间距 < 卡片内边距 < 区块间距；组内紧、组间松；标题上方留白大于下方；同屏 ≤4 档；>48px 的常规间距需展示型 brief 依据；看 computed value。
- 字号：正文 measure 65–75ch；display max 6rem；tracking ≥-0.04em；标题 balance；每个断点真实文案测试。
- 动效：一个 authored moment，不是每节 fade；ease-out 指数；可动 blur/clip/mask/shadow，不只 transform/opacity。
- 状态：hover/disabled/loading/error/empty + 真实内容/可用控件/响应式/键盘 focus。
- 浏览器 surface：selection、caret、scrollbar、focus ring、underline offset、tabular numerals 用 palette，不交默认。
- 文案：产品自己的语言；控件说动作；错误说问题+恢复；改事实文案前问。

### 4.3 Refuse（默认不用，brief 能证明才用）

同尺寸 icon+heading 卡网格、嵌套卡片、hero 大数字模板、eyebrow（直接禁）、01/02/03、无需打断的 modal、gradient text、玻璃/模糊装饰、单边色条、硬偏移阴影、sparkline/进度环冒充内容、mono 当技术戏服、系统 display 字体当品牌、emoji/Unicode 当图标、几何遮罩冒充照片、loaded symbols 作装饰、按品类选亮暗。

### 4.4 Critique / Audit 结构

- **critique**：设计特异性 verdict 先行；认知负荷 8 项；Nielsen 10 项 0–4（可 n/a，按适用项算分）；情绪旅程/peak-end；2–3 个强项；P0–P3 findings；每个 <4 的 heuristic 写“哪些 finding 能加分”。
- **audit**：5 维 0–4：a11y、性能、主题、响应式、实现完整性；总分 20；先给实现完整性 verdict，再给总分/rating band/P0–P3。
- **polish**：triage 顺序 1 功能/数据/可访问 → 2 缺失状态 → 3 流程/层级/响应式/系统漂移 → 4 视觉/动效 → 5 代码/资产；不要先抠一个角。
- **harden**：长文本/换行、i18n 膨胀、错误/边界、输入校验、a11y 韧性、性能韧性。
- **onboard**：show don't tell、可跳过、time to value、空态三问（这里会有什么/为什么重要/怎么开始）。
- **adapt**：mobile/tablet/desktop/print/email；触控/内容/导航适配。
- **optimize**：LCP <2.5s、INP <200ms、CLS <0.1；加载/渲染/动画/框架/网络分层。

## 5. Interfaces.dev：19 个 Skill 路由

| 类别 | Skill | 用法 |
|---|---|---|
| 基础 | `/better-ui` | 圆角/光学对齐/阴影/图片描边/hover/图标 stroke |
| 基础 | `/better-typography` | type scale/行高/行宽/换行/数字 |
| 基础 | `/better-colors` | palette/对比度/语义 token/暗色 |
| 基础 | `/better-accessibility` | 键盘/focus/名称/表单/读屏 |
| 基础 | `/better-layout` | 分组/对齐/间距/响应式 |
| 基础 | `/better-writing` | label/错误/空态文案 |
| 基础 | `/better-motion` | 动效目的/时序/降级 |
| 汇总 | `/better-interface` | 跨域评审，输出 coverage/findings/severity/verdict |
| 构建 | `/state-machine` | 一个组件所有状态 × mock data 工作台 |
| 构建 | `/break` | 敌意场景压力测试（长文本/空/错/320/200% zoom/RTL） |
| 构建 | `/variant` | 并行变体，选一个 |
| 构建 | `/explain-interface` | 解释现有界面怎么实现 |
| 构建 | `/build-design` | 按设计稿/comp 还原，保真契约 |
| 系统 | `/better-design-system` | 结构/命名/props/tokens/index/lint 审计 |
| 系统 | `/setup-design-system` | 把系统写成 agent 可执行的 skill |
| 评审 | `/interface-review` | 只审变更 introduced/regressed |
| 评审 | `/viewport-audit` | 每路由 × 320→宽屏，改前/改后截图 |
| 工作流 | `/upskill` | 把过往会话沉淀成 skill |
| 工作流 | `/afk` | 离开时继续工作（非设计专用） |

### 5.1 `/better-interface` 报告

```text
Coverage：a11y / layout / writing / typography / color / UI / motion
Findings：HIGH/MEDIUM/LOW + 文件:行 + 一句话修法
Verdict：PASS / PASS_WITH_RISKS / FAIL
未检查/无法验证：
```

规则：evidence not taste；每个 finding 有位置/观察/影响/修复；跨域去重；只报 introduced/regressed（变更评审）。

### 5.2 State machine / break / variant

- **state-machine**：选一个组件，列出所有状态（loading/empty/error/success/disabled/permission/offline/长文本/大量数据），用 mock data 在一张临时页渲染 + switcher；用完删除，不进生产。
- **break**：把敌意场景叠加：320 宽、200% zoom、超长词、空数组、1000 条、RTL、键盘、触摸、慢网；找溢出/遮挡/丢焦点/丢滚动。
- **variant**：2–3 个真正不同的方向（不是换颜色），每个能独立评审；选一个并记录理由，不把变体混进生产。
- **build-design**：先量 design/comp 的 grid/type/color/spacing，写保真契约；实现后并排截图，偏差超过阈值要修或说明。
- **setup-design-system**：结构/导入方向/命名/props/tokens/index/lint/规则写成 `design-system/SKILL.md`，让 agent 不再重建已有组件。

## 6. 统一前端流程

```text
1. shape / PRODUCT.md：用户、job、材料、约束、反目标
2. design-intelligence：类型→pattern/style/palette/type/effects/anti-patterns
3. DESIGN.md：tokens、组件、MASTER+页面覆盖、门禁
4. 实现：真实材料、语义结构、四态、响应式
5. state-machine/break：复杂组件所有状态 + 敌意场景
6. critique/audit：P0–P3；设计特异性 + 健康分
7. interface-review：只审本次变更 introduced/regressed
8. viewport-audit：每路由 × 宽度，改前/改后截图
9. polish：Floor 必过；Reflex 记录理由；Finish 回答
10. fresh-context：hero review + finish review（未参与实现）
```

## 7. 评审输出模板

```text
范围：refinement/redesign + 分支/PR/页面/组件 + 视口
方法：dual assessment / single-context / native
设计特异性：authored / category-interchangeable（证据）
认知负荷：__/8；Nielsen：__/40（或 /适用 max）
Audit：a11y __/4 · perf __/4 · theme __/4 · responsive __/4 · integrity __/4
P0（阻断）：
P1（应修）：
P2（排期）：
P3（可选）：
已检查：
未检查/无法验证：
结论：PASS / PASS_WITH_RISKS / FAIL
```

## 8. Finish 检查

- [ ] Floor 16 条全过；对比度/focus/reduced-motion/真实事实/手机布局。
- [ ] 1280×800 hero 完整；320–1920 无横向滚动；容器 cap。
- [ ] 一屏 ≤80 words；6–9 sections/≤450 words；headline ≤7 words。
- [ ] 每元素一个 hover 信号；没有 `transition: all`/width/height 动画；移动不依赖 hover。
- [ ] 8 状态 + 真实内容；表单能发送或明确“未连接”。
- [ ] token 化；无硬编码 hex/font；暗色/亮色对比。
- [ ] 变更范围只列 introduced/regressed；每路由×宽度截图。
- [ ] Floor 0 FAIL；Reflex 有记录；Finish 已回答；fresh-context 已复核。
