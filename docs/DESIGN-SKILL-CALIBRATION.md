# 设计 Skill 完整比对与校准（0.12.0）

> 目的：把 2026-12-12 重新拉取的 4 个 GitHub 仓库与 interfaces.dev 的公开 Skill 页，逐项对照 0.11.0 的“README 级”集成，区分**准确吸收 / 过度概括 / 缺失 / 有意不照搬**，并记录校准动作。
>
> 本文件是比对报告，不是原文合集；所有来源的许可与归属见 `NOTICE.md`、`resources/frontend-design/SOURCES.md`。

## 1. 拉取结果

| 来源 | 拉取方式 | 实际内容 |
|---|---|---|
| Taste Skill | codeload ZIP，31.0 MB | `design-taste-frontend` 2.5.1；`SKILL.md` 381 行；22 个 references；checker/gate 脚本 |
| Impeccable | GitHub API 按文件 | `impeccable` 4.13.8；`SKILL.md` 68 行；44 个 reference；24 个命令元数据 |
| Hallmark | codeload ZIP，61.4 MB | `hallmark` 2.0.0；`SKILL.md` 154 行；24 个 references；51 个主题 md；16 条 Floor |
| UI UX Pro Max | codeload ZIP，9.07 MB | `ui-ux-pro-max`；`SKILL.md` 245 行；80 可检索风格/194 产品与色板/74 字体配对/141 UX 指南/20 动效/25 图表/23 栈 |
| Interfaces.dev | 公开页面 19 个 | 1 个索引 + 18 个 skill 页；部分完整 SKILL 需订阅，只吸收公开流程与检查维度 |

`git clone` / `git ls-remote` 仍因网络无法连 `github.com:443` 失败；codeload/API 可用。下载副本在 `deepseekwork02/_repos_v2/`，不进入插件仓库。

## 2. 逐源比对

### 2.1 Taste Skill

**实际方法**
- 9 条 house rules：图片下不放 caption、所有视觉在 1440/1024/768/390 渲染、一屏一 section、左右等边、特定 hover 微动效、真实照片/图标、shader 只给 tech/gaming/software、地址隐私、真实内容。
- 业务类型：software / gaming / tech / product / service / place；决定页面计划、图像、效果、字体与关闭方式。
- 先写 copy（h1 说品类+买家/地点、一屏一个硬事实、标题有名词、按钮动词+名词）；可假设的营业时间/价格要标 `data-assumed`。
- 先 arm finish gate，再构建；`GATE: PASS / OPEN / DONE / SETUP / ERROR / OFF`，默认 3 轮，waiver 要具体理由；禁止改 kit 文件或 gaming checker。
- 检查覆盖：首屏、section 高度、等边、视觉渲染、caption、kind、motion、contacts、键盘/head、one system、copy/links、性能、820/768/390/320。

**0.11.0 的问题**
- 只吸收了“一个系统/一屏一 section/真实资产/1–2 moment/shader 限制”，**没有**具体 house rules、业务类型、copy contract、gate 状态/轮次/waiver、320/820 检查。
- 之前把“50 套主题”等当 Taste 内容，不准确（Taste 不是主题库）。

**校准**
- 在 `polish-and-review.md` 增加 Taste house rules（精简为 12 条可执行项）与 finish gate 状态/轮次。
- 在 `design-intelligence.md` 增加 software/gaming/tech/product/service/place 类型与 copy/material 约束。
- 在 `anti-slop.md` 增加“图片下 caption/每页邮件订阅/空框/hero 未占首屏”等 tell。
- 不复制其 checker、1631 个 assets 或具体布局 kit。

### 2.2 Impeccable

**实际方法**
- 24 命令：craft/init/document/extract/critique/audit/polish/bolder/quieter/distill/harden/onboard/animate/colorize/typeset/layout/delight/overdrive/clarify/adapt/optimize/live/generate/shape。
- 四种 surface 模式：Persuade / Operate / Read / Experience；先读 `craft-floor.md` 再改 UI。
- `craft-floor`：对比度、阴影偏移、间距、65–75ch、display ≤6rem、tracking ≥-0.04em、one moment、状态、浏览器 surface（selection/caret/scrollbar/focus）、copy、brief 覆盖。
- Refuse 列表：same-size icon cards、hero-metric、eyebrow（ban）、01/02/03、gradient text、glass、侧边条、硬阴影、mono costume、emoji icons、几何遮罩、装饰符号、按品类选亮暗。
- `critique` 双评估（设计 + detector/browser），设计特异性 verdict、8 项认知负荷、Nielsen 10 项 0–4、P0–P3、健康分；`audit` 5 维：a11y/性能/主题/响应式/实现完整性。
- `polish` 是 refinement，不偷偷 redesign；triage 顺序：功能/状态 → 流程/层级 → 视觉/动效 → 代码/资产。
- 细品：brief wins；refinement preserves vs redesign replaces；无 DESIGN.md 不等于 greenfield。

**0.11.0 的问题**
- 有操作词表和 P0–P3，但**没有** 24 命令全表、craft floor 的具体数值/Refuse、双评估/健康分/实现完整性、refinement vs redesign。
- 之前说“24 个命令实现/62 条规则全文”不准确；实际是 24 命令 + 44 references，规则数量不宜概括为 62。

**校准**
- `polish-and-review.md` 补全 24 命令分组、craft floor 数值、Refuse 清单、critique/audit 评分结构、refinement/redesign 规则。
- `visual-review.md` 增加“设计特异性 verdict + 双评估 + 健康分 + 实现完整性”。
- `design-intelligence.md` 增加 PRODUCT.md/DESIGN.md 字段（来自 init/document）。
- 不复制其命令实现/脚本/完整 rubric。

### 2.3 Hallmark

**实际方法**
- 16 条 Floor（不可 waive）：token-only、禁 transition all/width/height/top/left、禁斜体单词、overflow-x clip、minmax、focus-visible、reduced-motion、禁发明事实、禁 eyebrow/tracked caps、禁 middle-dot/arrow/dot、禁紫蓝渐变/card-in-card/emoji/手绘 chrome、1280×800 hero 完整、80 words/screen、container cap、stamp、sloplint。
- Reflex 可记录理由 waive；Finish 只回答不阻断；fresh-context hero/finish review；预评审 6 轴（P/H/E/S/R/V）。
- 具体 gates：紫蓝渐变、纯黑/白、Inter/system display、eyebrow、tracked caps、80 words、120px section gap、h2 <40px、hero 高度/容器/320–1920 横向滚动、图片占位/photo wall、假产品/假发送、hover 每卡同效果、focus 淡入、reduced motion、触控目标、对比度、token 硬编码、表单状态、图片粉饰等。
- 主题是材料不是结构；先问 material/audience/use/tone；真实事实不推断；Picks block；hero first；6–9 sections、≤450 words、headline ≤7 words/50 chars、one sentence ≤12 words；body ≥16px；两种字体；8 状态。

**0.11.0 的问题**
- 有 Floor/Reflex/Finish 概念和部分 tell，但**没有** 16 条 Floor 的硬项、屏幕预算/首屏尺寸/容器/字体/状态/320–1920/表单/图片的具体规则。
- 没有 fresh-context 的 hero review/finish review 双阶段、预评审 6 轴、Picks/材料清单。
- 之前把 Hallmark 的“50 套主题”当作可吸收内容，实际只应吸收“主题是材料”和门禁，不复制主题。

**校准**
- `polish-and-review.md` 写 16 条 Floor（精简但保留判定）+ 关键 Reflex/Finish + 6 轴预评审 + two fresh-context reviews。
- `anti-slop.md` 补 eyebrow/tracked caps/彩色词/card-in-card/emoji/纯黑纯白/hero 高度/80 words/120px gap/photo wall/fake product/fake send。
- `browser-check.md` 补 1280×800、320、820、1920、首屏完整性、容器上限、截图证据。
- 不复制 51 个主题、照片库、sloplint 实现。

### 2.4 UI UX Pro Max

**实际数据**
- 80 可检索风格（89 总风格、51 active）、194 产品/色板/推理档案、74 字体配对、141 UX 指南、105 图标、20 动效预设、25 图表、23 技术栈、1346 栈指南。
- 10 个优先级：a11y、touch、性能、风格、布局、排版/色彩、动效、表单、导航、图表。
- 设计系统：pattern/style/colors/typography/effects/anti-patterns；MASTER + `pages/<page>.md` 覆盖；DTCG/CSS tokens；`--variance/--motion/--density` 三个旋钮；RTL `full/partial/caveats`。
- Query contract：一个主意图、2–5 词、先语义结果再栈、验证 domain/top result、最多重试一次、不编造/不持久化未验证结果。
- 前置要求：先检测栈，绝不假设；找不到就说明 fallback。

**0.11.0 的问题**
- 产品类型矩阵是手写的，方向和覆盖面有限；把“194 条规则/22 栈”写错。
- 没有 10 优先级检查、设计系统旋钮、RTL、DTCG/CSS token、MASTER 持久化/覆盖规则、query contract/stack 检测。
- 没有说明“本插件不安装 Python/search 工具”。

**校准**
- `design-intelligence.md` 改为“数据驱动决策矩阵 + 10 优先级 + 三旋钮 + RTL + token/MASTER 规则 + 栈检测”，并明确“无 Python 依赖时用矩阵，不假装跑 search”。
- `SOURCES.md`/`REFERENCE` 修正精确数量。
- 不复制 CSV、脚本、105 图标数据。

### 2.5 Interfaces.dev

**公开页覆盖 19 个 skill**：better-ui / typography / colors / accessibility / layout / writing / motion / interface / state-machine / break / variant / explain-interface / build-design / better-design-system / setup-design-system / interface-review / viewport-audit / upskill / afk。

**0.11.0 的问题**
- 只整合了 better-ui/interface-review/viewport-audit/better-design-system 的少量要点。
- 没有 state-machine（每个状态一页工作台）、break（敌意场景压力测试）、variant（并行变体）、better-interface（跨域汇总/排序报告）、build-design（按设计稿还原契约）、setup-design-system（agent-first 设计系统 skill）、explain-interface/upskill/afk 的定位。

**校准**
- `polish-and-review.md` 增加 19-skill 路由表 + state-machine/break/variant/better-interface/build-design/setup-design-system 的可执行做法。
- `workflow.md` 增加“状态工作台/压力测试/变体”步骤。
- `visual-review.md` 增加 coverage/findings/severity/verdict 的跨域报告结构。

## 3. 有意不照搬

- 不复制 4 个仓库的完整规则文本、CSV、主题、照片库、图标数据、脚本、CLI、订阅内容。
- 不新增 Node/Python 运行时依赖；不自动安装 Playwright/Puppeteer；不跑 sloplint/impeccable/uipro。
- 不把“命令”伪装成本插件可执行命令；只作为动作词与流程。
- 不把“评分/健康分”当成客观质量证明；它是排序与复核工具。
- 不覆盖项目已有的 `DESIGN.md`、品牌规范或用户明确 brief；brief wins。

## 4. 校准后的预期

- `design-intelligence.md`：产品/材料/surface → 设计系统 → 10 优先级 → token/MASTER/覆盖 → 栈/RTL/旋钮。
- `polish-and-review.md`：Taste house rules → Hallmark Floor/Reflex/Finish → Impeccable commands/craft floor → Interfaces 19-skill 路由 → 统一流程/报告。
- `visual-review.md`：范围/双评估/设计特异性/认知负荷/Nielsen/健康分/实现完整性。
- `browser-check.md`：1280×800、320、820、1440、1920；每路由×宽度；截图。
- `anti-slop.md`：补 Hallmark/Taste 的具体 tell。
- `workflow.md`：设计系统 → 布局 → 构建 → 状态工作台/压力测试 → 变更评审 → 视口审计 → Finish。
