# 设计智能：从产品类型到设计系统

> 校准依据：Taste 2.5.1、Impeccable 4.13.8、Hallmark 2.0.0、UI UX Pro Max、Interfaces.dev（2026-12-12 拉取/公开页）。完整比对见 `docs/DESIGN-SKILL-CALIBRATION.md`。
>
> 这里给**决策框架**，不是它们的全文/数据集。UI UX Pro Max 的 80 风格、194 产品/色板、74 字体配对、141 UX 指南、20 动效、25 图表、23 栈不随包复制；项目若安装了它的 search 工具可用，没有就按本文件的矩阵，不假装查过数据库。

## 1. 先写 PRODUCT.md（brief wins）

```text
产品/业务：
平台 / 技术栈（从 package.json、pubspec、POM 等检测，不假设）：
目标用户 / 使用场景（谁、在哪、环境光、输入方式）：
唯一主任务 / 页面 job：
surface 模式：Persuade / Operate / Read / Experience
真实材料：文案、数字、价格、照片、截图、logo、引语
缺失材料：不能编造的指标/客户/评价/logo
约束：品牌、合规、时间、离线/弱网/权限
反目标：绝对不要像什么
```

规则：

- **brief 明确指定**的风格、年代、材质、字体、色板优先；不要用“反 AI 味”覆盖明确需求。
- **refinement 保留**现有身份/行为/文案/范围；**redesign 替换**视觉世界，但保留产品事实、内容、功能与约束。缺 `DESIGN.md` 不等于 greenfield。
- 事实不能推断：数字、引语、客户、logo、价格没有就是没有；可假设的营业时间/价格必须标注 `data-assumed`。
- 材料决定页面：有照片先看照片，有真实产品先截真实产品；没有就诚实占位/缩小范围。

## 2. 材料与页面类型

| 类型 | 页面计划 | 视觉材料 | 禁止 |
|---|---|---|---|
| software / SaaS / AI / dev tool | 真实产品 UI + 功能 + 证据 + 定价/CTA | 真实截图、live UI、代码/diff、图标 | 通用 dashboard 假图、紫渐变、空泛大词 |
| gaming | 游戏名 + 世界 key art + 玩法/发行信息 | 真实 key art、截图、预告 | 用 shader 代替游戏画面 |
| tech / hardware | 产品本体 + 使用场景 + 细节 | 产品照片/渲染、真实接口、零件特写 | 手绘 SVG 冒充产品 |
| product | 商品大图 + 卖点图 + 价格/购买 | 真实产品照片；无图用同品类 stand-in 并标注 | 商品页不出现商品、假评价 |
| service | 人/案例/流程 + 咨询/预约 | 真实团队/工作照片、案例 | 假客户 logo、假奖项 |
| place（cafe/hotel/shop） | 场景照片 + 到访/菜单/预订 | 12–20 张照片；无图用图库并署名 | shader/effect、只有照片没有 CTA |
| editorial / docs | 阅读路径 + 检索 + 目录 | 排版、图表、真实截图 | 卡片套卡片、动效干扰阅读 |
| dashboard / analytics | 信息层级 + 筛选 + 表格/图表 | 真实数据/空态、语义色 | 彩虹色、装饰压过数据 |
| portfolio / agency | 作品 + 观点 + 联系 | 真实作品、过程 | 模板三卡、假奖项 |
| mobile app / 小程序 | 单手主任务 + 反馈 | 原生控件、安全区、真实状态 | 桌面布局缩小、热区过小 |

**页面计划**：先写 6–9 个 section（hero/footer 计入；薄内容 5 个），每节一个 idea、一个主视觉、1–2 屏高；hero 只占首屏。headline ≤7 词/50 字符，lede ≤12 词，一屏约 80 词（≤450 词/页）。不要默认“hero + 三卡 + CTA + footer”。

## 3. 生成设计系统

### 3.1 设计方向

```text
Pattern：主结构/首屏/CTA 位置
Style：3 个关键词 + 参考图（只提原则）
Colors：bg/surface/text/muted/border/accent/danger + 对比度
Typography：1–2 家族、scale、行高/行宽、加载方式
Spacing/Radius/Shadow：token
Components：已有/新增/禁止
Motion：一个主 moment + reduced-motion
Anti-patterns：本项目明确不要的 3–5 条
```

### 3.2 三个旋钮（可选）

| 旋钮 | 低 | 中 | 高 |
|---|---|---|---|
| variance | 居中/极简 | 平衡/现代 | 大胆/非对称/brutalist |
| motion | 微交互 | 滚动/错峰 | 复杂编排（pin/flip/stagger） |
| density | 营销/品牌：区块 48–64px，Hero/关键视觉 72–96px+ | 内容/工具：卡片间距 12–16px，内边距 16–24px | 高密度：卡片间距 8–12px，内边距 10–14px（后台/仪表盘） |

密度默认取中高：除 brief 明确是营销/品牌/展示页外，内容/工具/后台先按较紧的节奏排；高密度时优先 app-shell、少用模糊/玻璃。旋钮是设计决策，不是必须安装的 CLI。

#### 默认间距（内容/工具优先）

| 位置 | 内容/工具/后台默认 | 营销/品牌/展示页 |
|---|---|---|
| 页面左右留白 | 移动 12–16px；桌面 20–24px | 移动 16–24px；桌面 24–32px |
| 卡片内边距 | 14–18px（紧凑 10–14px） | 20–24px |
| 卡片间距 | 10–14px（默认 12px） | 16–20px |
| 区块间距 | 20–28px（默认 24px） | 48–64px；Hero/关键视觉 72–96px+ |
| 标题/标签/数值内部 | 4–8px | 4–8px |

- 间距基数 4px，常用档位 `4/8/12/16/24/32/48/64`；不要为每个元素单独发明数值。
- **卡片间距 < 卡片内边距 < 区块间距**；组内紧、组间松；标题上方留白大于下方。
- 同屏间距 ≤4 档；**>48px 的常规间距**必须有展示型 brief 依据（Hero、关键视觉、品牌留白），不能是默认值。
- 大留白常来自“内容少 + 容器多”：先减卡片/嵌套容器，再收紧；不要用 32–48px 卡片内边距去填两三行内容。
- 紧凑是密度而非拥挤：继续满足触控目标 ≥44×44px、可点击间距 ≥8px、对比度与可读行高。

### 3.3 10 个优先级检查（来自 UI UX Pro Max）

| # | 类别 | 必须 | 避免 |
|---|---|---|---|
| 1 | 可访问性 | 4.5:1、alt、键盘、ARIA | 移除 focus ring、图标按钮无名称 |
| 2 | 触控 | ≥44×44px、8px 间距、反馈 | 只靠 hover、0ms 状态突变 |
| 3 | 性能 | WebP/AVIF、懒加载、预留空间（CLS<0.1） | 布局抖动、CLS |
| 4 | 风格 | 匹配产品、一致、SVG 图标 | 混搭 flat/skeuomorphic、emoji 图标 |
| 5 | 布局/响应式 | mobile-first、viewport、无横向滚动 | 固定 px 容器、禁缩放 |
| 6 | 排版/色彩 | 正文 ≥16px、行高 1.5、语义 token | 正文 <12px、灰上灰、组件裸 hex |
| 7 | 动效 | 有意义的时序、空间连续 | 所有过渡同时长、动 width/height、无 reduced-motion |
| 8 | 表单/反馈 | 可见 label、字段旁错误、helper | 只有 placeholder、错误只在顶部 |
| 9 | 导航 | 可预测返回、底部导航 ≤5、深链 | 导航过载、返回断裂 |
| 10 | 图表/数据 | 图例、tooltip、可访问色 | 只靠颜色传意 |

### 3.4 Design System 结构（agent-first）

- **结构**：typography → primitives → components → entities → states；依赖单向，primitive 不反向 import component。
- **命名**：一个 kebab-case 目录一个模块；按完整路径 import，不用 barrel；entity 画领域对象，state 画 loading/empty/error。
- **props**：外观是 typed prop 的值，不是 boolean（不要 `primary`）；variant 是组件内 class map，不在调用点拼。
- **tokens**：颜色用 role token（`text-secondary`/`bg-surface`），不用 palette 步进；尺寸用 scale/space token，不硬编码 `w-[200px]`/hex。
- **文档/索引**：`INDEX.md` 一行一个模块；组件有用途/变体/禁止项；索引缺失应能被 lint 拦住。
- **规则/lint**：禁止绕过 primitives 重建 button/input；禁止 `!`、模板字符串 className、`[&_svg]` 侵入；规则只写在文档里不够，能 lint 就 lint。
- **MASTER + 页面覆盖**：`design-system/<project>/MASTER.md` 是单一事实源；`pages/<page>.md` 只写偏离；不覆盖就只用 MASTER；存在 MASTER 时不要静默重写除非用户批准。
- **tokens 导出**：可用 DTCG JSON 或 CSS 变量；暗色主题输出解析后的值并记录 mode；页面覆盖不单独产 token。

### 3.5 RTL / 栈 / 查询

- RTL：`full` 无需方向重做；`partial` 需要逐组件检查（图标/轮播/动效路径/图表）；`caveats` 说明该风格/产品编码了阅读方向，必要时换可镜像方案。不要只把 `left` 换 `right`，`left:50%; translateX(-50%)` 是方向无关的居中。
- 栈：从项目检测 React/Next/Vue/Svelte/Angular/Flutter/SwiftUI 等；检测不到且影响实现时问，**不要假设**默认栈。
- 若项目安装了 UI UX Pro Max 的 search：一次一个主动意图、2–5 个词；先语义结果，再组件/栈；验证 domain/top result；0 结果重试一次，仍空就明说“来自通用规则，不是数据库匹配”；不持久化未验证结果。
- 没有该工具：用本文件矩阵 + 项目真实 token，不声称查过它的数据库。

## 4. 设计系统验收

- [ ] PRODUCT.md 的用户/job/材料/约束/反目标清楚，不是“通用好看”。
- [ ] 类型与材料匹配；没有编造事实；假设项已标注。
- [ ] pattern/style/palette/type/effects 有理由，能回答“为什么适合这个产品”。
- [ ] token 语义化；组件/页面无散落 hex/px；暗色/对比度验证。
- [ ] 组件索引存在；新增组件没有重复已有能力；规则可 lint。
- [ ] MASTER 是单一事实源；页面覆盖只写偏离。
- [ ] 字体/图标/组件/素材许可与来源已记录。
- [ ] 10 优先级检查通过；RTL/栈/性能约束已考虑。
