# 设计智能：从产品类型到设计系统

> 吸收 Taste / Impeccable / Hallmark / UI UX Pro Max / Interfaces.dev 的共同方法：**先定产品与任务，再生成一套设计系统，最后用浏览器/评审门禁验证**。
>
> 不是复制它们的 194 条规则/80 种风格/50 套主题；本文件给可执行的决策框架，详细参考见 `SOURCES.md`。

## 1. 先写 PRODUCT.md

```text
产品/业务：
目标用户：
唯一主任务：
surface 模式：Persuade / Operate / Read / Experience
真实内容/资产：
约束：技术栈、品牌、合规、时间
反目标：绝对不要像什么
```

## 2. 产品类型 → 设计方向（摘录）

| 产品类型 | 推荐 pattern | 风格/气质 | 配色/字体 | 避免 |
|---|---|---|---|---|
| SaaS / 开发者工具 | 产品演示 + 可信证据 + 功能 | 清晰、工程感、克制 | 中性 + 一个强调色；sans + mono | 紫渐变、空泛大词、假客户 logo |
| 金融/银行/保险 | 信任 + 数据 + 安全 | 稳重、密度适中、专业 | 深中性 + 蓝/绿；数字等宽 | 霓虹、游戏化、夸张收益 |
| 医疗/健康 | 任务优先 + 清晰流程 | 平静、可读、少装饰 | 低饱和 + 单一强调色 | 恐吓式文案、过度插画 |
| 电商/零售 | 商品 + 价格 + CTA + 信任 | 产品图优先、节奏清楚 | 品牌色 + 中性；图片主导 | 三张同款卡、假评价 |
| 餐饮/酒店/预约 | 场景 + 可用性 + 预订 | 氛围 + 清晰 CTA | 暖中性 + 品牌色；编辑字体 | 首屏无 CTA、只放照片 |
| 媒体/文档/博客 | 阅读 + 导航 + 检索 | 排版优先、克制 | 高对比中性；serif/sans | 卡片套卡片、花哨动效 |
| 作品集/ Agency | 作品 + 观点 + 联系 | 一个强概念、编辑感 | 大胆但可读 | 模板化三卡、假奖项 |
| 仪表盘/分析 | 信息层级 + 扫描 + 行动 | 高密度、可比较 | 语义色 + 图表色板 | 装饰压过数据、彩虹色 |
| AI/聊天/自动化 | 对话/任务 + 可控性 | 熟悉、透明、可撤销 | 中性 + 状态色 | 假装魔法、隐藏成本 |
| 移动 App/小程序 | 单手主任务 + 反馈 | 原生感、少层级 | 平台规范 + 品牌 | 桌面布局缩小、热区过小 |

> 选 1 个主 pattern，不要一页塞完所有 pattern。风格是“材料”，不是页面结构。

## 3. 生成设计系统

输出到 `DESIGN.md`：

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

规则：

- **一个设计系统**：不要每个区块/页面各一套 token。
- **先中性色再强调色**；渐变/玻璃/3D 必须有 brief 依据。
- **字体 1–2 家族**；授权/加载/fallback 先确认。
- **组件从已有系统复用**；没有才新建，新增前说明体积/许可。
- **页面覆盖**：`design-system/<project>/MASTER.md` + `pages/<page>.md` 只写偏离项；没有覆盖就只用 MASTER。
- **agent-first 设计系统**：组件索引、语义 token、命名/props 规则、硬编码值 lint；让 agent 知道“已有组件是什么”，避免重复造。

## 4. 设计系统落地检查

- [ ] PRODUCT.md 的 audience/job/约束清楚，不是“通用好看”。
- [ ] pattern/style/palette/type/effects 有理由，能回答“为什么适合这个产品”。
- [ ] token 语义化；组件/页面没有散落 hex/px。
- [ ] 组件索引存在；新增组件没有重复已有能力。
- [ ] 页面覆盖只写偏离，MASTER 是单一事实源。
- [ ] anti-patterns 明确；没有默认紫渐变/三卡片/emoji 图标/假数据。
- [ ] 字体/图标/组件/素材许可与来源已记录。

## 5. 来源与边界

- UI UX Pro Max：产品类型→pattern/style/palette/type/effects/anti-patterns 的数据驱动方法；本文件只保留决策框架，不复制其 CSV/规则全文。
- Taste / Hallmark：把“设计方向”做成可检查的构建规则；见 `polish-and-review.md`。
- Impeccable：用设计操作词（critique/audit/polish 等）驱动迭代；见 `polish-and-review.md`。
- Interfaces.dev：设计系统结构/命名/props/tokens/index/lint 与变更范围评审；见 `polish-and-review.md`。
