# 微信小程序工程实践（按需查阅）

> 面向**原生微信小程序**：账号/AppID、微信开发者工具、WXML/WXSS/JS/TS、页面/组件、网络/登录/支付、移动端设计规范、真机调试、隐私/审核/发布。
>
> 不把 Web/Vue/React 写法直接套到 WXML：小程序没有 DOM/BOM，逻辑层与视图层分离；Taro/uni-app 等跨端框架另按框架文档，但真机差异仍以微信为准。
>
> 官方入口：[小程序开发指南](https://developers.weixin.qq.com/miniprogram/dev/framework/) · [设计指南](https://developers.weixin.qq.com/miniprogram/design/) · [开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools.html) · [API](https://developers.weixin.qq.com/miniprogram/dev/api/) · [运营规范](https://developers.weixin.qq.com/miniprogram/product/)

## 文件路由

| 文件 | 内容 | 何时读 |
|---|---|---|
| `workflow.md` | 注册/AppID → 工具 → 开发 → 调试 → 审核 → 发布 → 运营 | 新项目/交付/提审 |
| `framework.md` | 工程结构、app.json、页面/组件、WXML/WXSS、setData、路由、网络、登录、支付 | 写/改/评审代码 |
| `mobile-standards.md` | 微信设计指南、375/390、rpx、安全区、热区、导航、反馈、表单、a11y、适老化、PC/平板 | 做移动端页面/适配 |
| `quality-and-release.md` | 性能/分包、真机调试、隐私、审核拒绝、发布/灰度、监控、安全 | 提测/提审/上线 |
| `anti-patterns.md` | 小程序常见错误与 Web/Vue 思维误区 | 自查/评审 |
| `SOURCES.md` | 官方文档链接、访问日期、引用说明 | 查依据/更新规范 |

## 三条底线

1. **真机为准**：开发者工具模拟器通过 ≠ iOS/Android 真机通过；至少测一台 iOS、一台 Android，弱网/权限拒绝也要测。
2. **隐私与审核前置**：类目/资质、隐私政策、用户授权、UGC 审核、支付/虚拟支付规则在写代码前确认；不要等提审被拒再补。
3. **移动端规范不是缩小版 Web**：按微信设计指南处理导航、热区、反馈、异常、适老化；不要套桌面布局。

## 官方依据

本资源包依据微信开放文档的「开发指南 / 设计 / 运营 / 安全 / 性能 / 工具」整理；具体 API、基础库能力、类目与审核规则以官方最新页面为准。链接见 `SOURCES.md`。
