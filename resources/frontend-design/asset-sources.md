# 图标与头像

> **图标首选**：[Kubai Icons](https://icons.kubai.design/)（功能图标，layered/duotone/line；React/Vue/Svelte/Solid/静态；MIT 图标与框架包）——加载 `kubai-icons`，先读 `kubai-icons/catalog.md` 并在对应风格中确认名称。
> 备选图标：[IconPark](https://iconpark.oceanengine.com/home)（字节跳动图标库，线性/填充/双色等主题）；项目已有图标体系优先沿用，不混用多套。
> 头像：[DiceBear](https://www.dicebear.com/)（用 seed 生成确定性头像，69 种风格，HTTP API + 多语言库）。
> 都要确认许可、统一风格、处理可访问性；未经确认不新增依赖/不整站替换。

## 0. Kubai Icons（功能图标优先）

- 三种风格：**layered**（默认，分层动态，网页/营销页，24–96px）、**duotone**（双色面性，16–48px 小图标）、**line**（线性、可调描边与变体，16–32px 与文字并排）；全站统一一种，不混用。
- 先查 `kubai-icons/catalog.md` / `catalog.json` 确认图标名；同名图标不是每种风格都有（如 `plus`/`x`/`check` 仅 line，layered/duotone 用 `circle-plus`/`circle-x`/`circle-check`）。
- React `kubai-icons-react`、Vue 3 `kubai-icons-vue`、Svelte `kubai-icons-svelte`、Solid `kubai-icons-solid`、原生 `kubai-icons`、静态 `kubai-icons-static`；优先具名导入；具体 props/accessibility/trigger 见 `kubai-icons/usage.md`。
- 动效：`trigger="hover"` 默认，`none`/静态版用于 reduced-motion/不需要 JS 的场景；装饰图标隐藏、交互按钮有可访问名称。
- 许可：图标/包 MIT（保留声明）；上游绘制 skill/风格引擎 `kubai-icons-style` 是自定义 source-available 许可，本插件不复制/不自动安装/不执行。
- 选型与实现细节由 `kubai-icons` 技能 + 其资源承载，不在本文件重复维护完整目录。

## 1. IconPark（备选）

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
