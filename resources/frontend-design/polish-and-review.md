# 设计打磨、评审与 Finish Gate

> 吸收 Taste / Impeccable / Hallmark / Interfaces.dev 的共同做法：**设计不是“生成完就结束”，而是方向 → 构建 → 评审 → 打磨 → 新鲜上下文复核**。
>
> 这些是方法，不是要求安装对应工具；不复制其完整规则/主题/代码。

## 1. Taste：艺术方向与构建规则

- **一个设计系统**贯穿全页；不要每个 section 换风格。
- **一屏一个 section**；左右边缘对齐；组内紧、组间松。
- **真实内容/照片/品牌图标/真实产品 UI**；没有资产用诚实占位，不编客户/评价/统计。
- 首屏一个 hero 入场 + 全页 1–2 个“有主张”的时刻；其余是安静微交互。
- Shader/重效果只用于 tech/gaming/software 等合适主题；不要给所有页面加。
- 构建后用真实浏览器 checker/finish gate 验证，不靠“看起来不错”。

## 2. Hallmark：Floor / Reflex / Finish 三级门禁

| 级别 | 含义 | 例子 |
|---|---|---|
| **Floor（P0，禁止上线）** | 硬底线 | 对比度不足、focus 不可见、reduced-motion 未处理、编造事实、手机布局崩 |
| **Reflex（P1，默认反模式）** | 模型容易落入的套路；有理由才可越过并记录 | 每个标题上都有 eyebrow、全大写+字距标签、标题里一个彩色词、整页空框/只有照片、hero 没占住首屏、每页末尾都有邮件订阅、表单说“谢谢”但没发送 |
| **Finish（P2/P3，打磨）** | 不阻断上线的手感细节 | 间距/圆角/阴影/图标光学对齐、文案节奏、微交互 |

- 评审最后交给**新鲜上下文 reviewer**（不参与实现）做一次独立判断；实现者不能给自己放行。
- 真实照片需许可/署名；不把图库图当客户案例。
- 重设计/审计分开：`redesign` 保留内容和接线；`audit` 只报告，不偷偷改。

## 3. Impeccable：设计操作词

把这些词当作**动作**，不需要安装对应命令：

| 阶段 | 动作 | 用途 |
|---|---|---|
| 定向 | `shape` / `init` / `document` | 先写 PRODUCT.md；把现有视觉系统写进 DESIGN.md |
| 调整 | `bolder` / `quieter` / `distill` / `colorize` / `typeset` / `layout` | 放大/收敛/删减/上色/排版/布局 |
| 动效 | `animate` / `delight` / `overdrive` | 微交互/个性/重效果（谨慎） |
| 评审 | `critique` / `audit` | 评分式 UX 评审 / 技术质量（a11y/性能/主题/响应式） |
| 收尾 | `polish` / `harden` / `clarify` / `adapt` / `optimize` / `onboard` | 最后一轮/边界/i18n/响应式/性能/首跑空态 |
| 迭代 | `live` / `generate` | 浏览器里选元素/生成变体 |
| 系统 | `extract` | 把重复模式抽进设计系统 |

原则：

- **窄目标**：一次评审一个 section/组件，比整页扫一眼更有效。
- 发现分 **P0–P3**；先修 P0/P1。
- `critique` 不是“好不好看”，按可用性/层级/一致性/内容/可访问性打分并排序。
- `audit` 覆盖 a11y、性能、主题、响应式；不要把它和代码正确性/安全测试混在一起。

## 4. Interfaces.dev：变更范围评审与视口审计

### `/interface-review`

- 评审**这次变更**，不是整个代码库；只看 introduced/regressed 的界面问题。
- 从变更文件扩展到受影响 surface（路由/组件/状态），读 diff 两侧。
- 分类：a11y、布局、文案、排版、颜色、UI、动效；严重度与最终裁决归入统一 review。
- 正确性/测试/安全/性能交给代码评审，界面评审只点一次并指向那边。
- 输出：文件/路由/选择器、观察、影响、修复、验证；不把旧问题全翻出来。

### `/viewport-audit`

- 每个路由 × 每个布局变化宽度（320 手机 → 宽桌面）实际加载。
- 修横向滚动/溢出/遮挡/空白；保存**改前/改后标注截图**。
- 不能只测一个页面/一个宽度；也不能只看源码推断。
- 多路由项目至少覆盖主流程 + 表单 + 列表 + 空态/错误态。

### `/better-ui` 细节

- **同心圆角**：内层圆角 = 外层圆角 − padding，避免“圆角套圆角”错位。
- **光学对齐**：图标/文字/按钮视觉重心对齐，不只看几何包围盒。
- **阴影/表面**：用 elevation token；亮暗模式分别验证，不靠纯黑大阴影。
- **图片描边**：图片与背景对比弱时加细边/内阴影，避免“飘”。
- **触屏 hover**：hover 只做增强；触摸设备不能依赖 hover 才显示操作/状态。
- **图标描边/上下文**：同一套图标 stroke 一致；图标语义随上下文（删除/关闭/更多）一致。
- **文本**：`text-wrap: pretty`/平衡标题是渐进增强；窄屏/放大/长词不能裁切。

## 5. 统一前端流程

```text
1. shape / PRODUCT.md：用户、任务、约束、反目标
2. design-intelligence：产品类型 → pattern/style/palette/type/effects/anti-patterns
3. DESIGN.md：tokens、组件、页面覆盖、门禁
4. 实现：真实内容/资产、语义结构、四态、响应式
5. critique/audit：P0–P3，先修阻断
6. interface-review：只审本次变更引入/回归的界面问题
7. viewport-audit：所有路由 × 宽度，改前/改后截图
8. polish/finish gate：Floor 必过；Reflex 有理由才越过；Finish 打磨
9. fresh-context reviewer：未参与实现的 reviewer 最后复核
```

## 6. 设计评审输出模板

```text
范围：分支/PR/页面/组件 + 视口
结论：PASS / PASS_WITH_RISKS / FAIL
P0（阻断）：
P1（应修）：
P2（排期）：
P3（可选）：
已检查：
未检查/无法验证：
```

## 7. Finish 检查

- [ ] Floor 全过：对比度、focus、reduced-motion、真实内容、手机布局。
- [ ] Reflex 反模式逐条确认；越过项写了理由。
- [ ] 变更范围评审只列 introduced/regressed；旧问题不混入。
- [ ] 所有路由 × 关键宽度通过；有改前/改后截图。
- [ ] 同心圆角/光学对齐/阴影/图标/触屏 hover 已检查。
- [ ] fresh-context reviewer 已复核；未检查项明确。
