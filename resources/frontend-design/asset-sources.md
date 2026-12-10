# 图标与头像

> 图标：[IconPark](https://iconpark.oceanengine.com/home)（字节跳动图标库，线性/填充/双色等主题）。
> 头像：[DiceBear](https://www.dicebear.com/)（用 seed 生成确定性头像，69 种风格，HTTP API + 多语言库）。
> 两者都要确认许可、统一风格、处理可访问性。

## 1. IconPark

- 先确定一种主题（线性/填充/双色/圆角），全站统一；不要混用多套图标。
- 用官方站点导出 SVG 或 React/Vue 组件；按需 tree-shake，不要整包引入。
- 图标尺寸走 token（16/20/24/32），描边粗细一致；不要用 emoji/Unicode 字符替代。
- 装饰图标 `aria-hidden="true"`；有意义图标给 `aria-label` 或可见文本；交互图标用 `<button>` + 可聚焦。
- 颜色用 `currentColor` 继承文字色；不要给每个图标写死 hex。
- 同一行图标的视觉重量接近；不要把 logo 仿制品当图标。
- 许可：以 IconPark 官方仓库/站点 LICENSE 为准；在 `DESIGN.md` 记录来源。

## 2. DiceBear

- 用确定性 seed（用户名/邮箱 hash/用户 ID）生成头像；同一 seed 稳定。
- 本地库/自托管优先，避免把用户标识发给第三方；HTTP API 适合演示/非商业，商业项目按页面说明用库或自托管。
- 选一种画风，全站一致；不要同一页面混多种头像风格。
- 风格有不同作者/许可证（代码 MIT；画风 CC0/CC BY 等）；逐个确认，记录到 `SOURCES.md`。
- 图片给 `alt`（用户头像可写用户名）或装饰时 `aria-hidden`；固定宽高避免 CLS。
- 默认/加载失败用姓名首字母占位；不要用真人照片冒充用户。
- 动效头像（animated）只在明确需要时使用，并提供静态 fallback。

```html
<img
  src="https://api.dicebear.com/11.x/initials/svg?seed=Ada"
  alt="Ada 的头像"
  width="40"
  height="40"
  loading="lazy"
/>
```

> 上面是演示；商业项目请用本地库/自托管，并锁定项目实际版本。

## 3. 其他素材

- 不要用第三方 logo/插画/截图冒充自己的客户/案例。
- 不要用 emoji 当功能图标；不要混用线性/填充。
- 图标/头像文件放 `assets/`，命名语义化；保留来源与许可记录。
- 大图/多图做响应式 `srcset`/压缩；头像不要加载 1024px 原图。

## 4. 验收

- [ ] 图标风格/尺寸/颜色统一；没有 emoji 图标。
- [ ] 头像 seed 稳定、风格统一、许可确认、宽度高度固定。
- [ ] 装饰图标隐藏；交互图标可键盘触发、有可访问名称。
- [ ] 没有未授权 logo/插画；来源/许可已记录。
- [ ] 图片不造成 CLS；失败有占位。
