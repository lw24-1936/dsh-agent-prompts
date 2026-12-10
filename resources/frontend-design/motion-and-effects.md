# 动效、Shader 与页面效果

> 动效入口：[Anime.js 文档](https://animejs.com/documentation)（v4：`animate` / `createTimeline` / `onScroll` / `createDraggable` / `createLayout`）。
> Shader 入口：[Shaders](https://shaders.com/)（桌面画布 + MCP/CLI，生成 WebGPU 组件）。
> 组件效果参考：[Magic UI](https://magicui.design/)；CSS 小元素参考：[Uiverse](https://uiverse.io/)。

## 1. 先判断需不需要动

- 动效能解释状态/层级/因果吗？不能就删。
- 一个页面最多一个 orchestrated moment；其余用 120–200ms 的 hover/focus 反馈。
- 不要每段 fade-up、每卡同一 hover、滚动劫持、随机闪烁。
- 关键内容不能依赖动画才可见；无 JS/reduced-motion 时仍完整。

## 2. Anime.js v4

适合：入场编排、时间线、滚动进度、数字/图表、拖拽、FLIP/layout 过渡。

```js
import { animate, createTimeline, stagger, onScroll } from 'animejs';

const timeline = createTimeline({ defaults: { duration: 500, ease: 'out(3)' } });
timeline.add('.hero-title', { opacity: [0, 1], y: [16, 0] }, 0);
timeline.add('.hero-card', { opacity: [0, 1], y: [24, 0], delay: stagger(80) }, 100);

// 需要时再挂滚动；不要默认全局 onScroll
const observer = onScroll({
  target: '.feature',
  onEnter: () => animate('.feature', { opacity: [0, 1], y: [24, 0] }),
});
```

规则：

- 只动 `transform` / `opacity`；避免 width/height/top/left 触发布局。
- 用 `createTimeline` 编排，不用散落的 setTimeout。
- 组件卸载/路由切换时 `pause()`/`revert()`/清理 observer；SPA 尤其重要。
- 用 `mediaQueries` 或 `matchMedia` 处理 reduced-motion；JS 里也检查 `prefers-reduced-motion`。
- 不要用动画掩盖加载慢/布局抖动；先修布局。
- 滚动动效要节流/用库的 observer，不要每帧读布局。

## 3. Shaders

定位：hero/背景/氛围层的 WebGPU shader；不是内容/交互主结构。

- 官方组件 MIT、支持 Vue/React/Svelte/Solid/JS；桌面 app/MCP/CLI 生成，具体以官方文档为准。
- 需要 WebGPU：无 WebGPU/低端设备时 canvas 透明，页面必须正常可读。
- 必须有**静态 fallback**（渐变/图片/CSS 背景），不能只靠 shader 传达信息。
- 控制 FPS/分辨率/暂停（页面隐藏/离屏时停）；测电量/发热/首屏。
- 不要给表单/表格/长文背景加 shader；不要自动播放高成本效果。
- 新增依赖前确认 bundle、许可、浏览器支持、维护成本；未经确认不装。
- 生成代码要纳入项目 lint/format，不留 demo 参数。

## 4. Magic UI / Uiverse 效果

- Magic UI：适合一个营销记忆点；先读组件页，确认 React/Tailwind/Motion 版本与 SSR；静态页用 CSS 复刻。
- Uiverse：适合单个 CSS 元素；逐条检查键盘/对比度/reduced-motion/许可；不要 `!important` 覆盖全局。
- 不要默认玻璃拟态、渐变文字、彩色光晕、每卡 3D tilt。
- 效果必须服务 brief；没有 brief 就删，而不是“稍微调低”。

## 5. 性能与降级

- 预算：首屏 JS 尽量小；shader/动效按需 `import()`；图片/字体不阻塞首屏。
- `prefers-reduced-motion: reduce` 时移除位移/循环/视差，保留必要状态切换。
- 页面隐藏/组件卸载暂停动画；不要泄漏 observer/timeline。
- 低端设备降级：减少粒子/分辨率/层数；shader 直接静态背景。
- 用 Performance 面板/真实设备测，不只桌面 Chrome。
- 动画不改变布局（避免 CLS）；图片/字体固定尺寸。

## 6. 验收

- [ ] 一个主 moment，其余微交互；没有滚动劫持/每段 fade-up。
- [ ] 只动 transform/opacity；卸载清理；无泄漏。
- [ ] reduced-motion 生效；无 JS 时内容仍可见。
- [ ] shader 有静态 fallback；无 WebGPU 不白屏；性能可接受。
- [ ] 组件/效果许可确认；没有未确认依赖。
- [ ] 四视口 + 低端设备/真实浏览器验收。
