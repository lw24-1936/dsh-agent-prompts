# 技术设计（DESIGN.md）

## 1. 上下文

- 关联需求/验收：
- 当前实现与入口：
- 必须保持的行为：

## 2. 方案

- 总体思路：
- 组件/模块责任：
- 输入输出/契约：
- 数据所有权/状态：
- 正常流程：
- 异常/拒绝流程：

## 3. 取舍

| 方案 | 优点 | 缺点 | 是否采用 |
|---|---|---|---|
| A | | | |
| B | | | |

## 4. 边界

- 重复/并发：
- 超时/部分成功/重试：
- 兼容/迁移：
- 权限/安全：
- 可观测性：
- 性能/容量：

## 5. 需求 → 设计 → 验证

| 验收 ID | 设计落点 | 验证方式 | 状态 |
|---|---|---|---|
| | | | |

## 6. 实施与恢复

- 改动文件/模块：
- 依赖/前置：
- 停止/回滚条件：
- 恢复点：

## 7. 视觉资源与来源（UI 项目）

- brief / surface 模式：
- 产品类型 / 主 pattern：
- 材料：真实内容/资产 / 缺失/占位 / 假设事实：
- 设计系统：MASTER 路径 / 页面覆盖路径：
- 风格关键词 / 参考图（只提原则）：
- tokens：bg/surface/text/muted/border/accent/danger、spacing/radius/shadow：
- 排版：家族/scale/正文 measure/行高/display 上限/tracking：
- 组件索引 / 复用规则 / lint 规则：
- anti-patterns（3–5 条）：
- 布局：Grid/Flex 结构、生成器/参考：
- 配色：中性色/强调色/渐变来源（如 uiGradients）、对比度：
- 字体：名称/作者/官网/授权/加载方式：
- 图标/头像：IconPark / DiceBear 风格、许可、alt：
- 组件：项目已有 / shadcn / Magic UI / Uiverse / LeiBox 参考：
- 动效/Shader：Anime.js / Shaders / CSS，主 moment、fallback：
- 评审：变更范围/全路由、P0–P3、Floor/Reflex/Finish、fresh-context reviewer：
- 评分：认知负荷 __/8；Nielsen __/40（或 /适用 max）；audit __/20：
- 未授权/不采用资源及原因：

> 详细工具与许可见 `resources/frontend-design/workflow.md`、`design-intelligence.md`、`polish-and-review.md`、`toolbox.md`、`SOURCES.md`。

## 8. 未决

| 问题 | 影响 | 负责人 | 状态 |
|---|---|---|---|
| | | | |
