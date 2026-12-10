# 小程序框架与编码

> 官方依据：[小程序框架](https://developers.weixin.qq.com/miniprogram/dev/framework/MINA.html) · [代码构成](https://developers.weixin.qq.com/miniprogram/dev/framework/quickstart/code.html) · [WXML](https://developers.weixin.qq.com/miniprogram/dev/framework/view/wxml/) · [WXSS](https://developers.weixin.qq.com/miniprogram/dev/framework/view/wxss.html) · [组件](https://developers.weixin.qq.com/miniprogram/dev/framework/component-framework/) · [API](https://developers.weixin.qq.com/miniprogram/dev/api/)
> 基础库/API 能力以项目当前基础库与官方文档为准；不要凭记忆写不存在的 API。

## 1. 运行模型

- 逻辑层（App Service）与视图层（View）分离：没有 DOM/BOM，不能 `document`/`window`/`location`。
- 视图层用 WXML + WXSS 描述；逻辑层用 JS/TS 处理数据与事件；两层通过数据/事件通信。
- 页面/组件是配置 + 模板 + 样式 + 逻辑的组合；不是 Vue/React 组件。
- 原生 API 以 `wx.*` 为主；异步 API 注意 success/fail/complete 或 Promise 化封装。
- 网络、存储、位置、支付等能力受域名白名单、权限、隐私与类目限制。

## 2. 目录结构

```text
project.config.json
app.json
app.js
app.wxss
pages/
  index/
    index.wxml
    index.wxss
    index.js
    index.json
components/
  user-card/
    user-card.wxml
    user-card.wxss
    user-card.js
    user-card.json
utils/
services/
```

- `project.config.json`：工具/项目配置；不要提交个人本地路径/密钥。
- `app.json`：`pages`、`window`、`tabBar`、`subpackages`、按需注入等；页面必须在 `pages` 注册。
- 页面 `.json`：页面标题、组件注册、下拉刷新等页面级配置。
- 组件 `.json`：`component: true` + `usingComponents`。

## 3. App / Page / Component

### App

```js
App({
  onLaunch(options) { /* 初始化、更新检查、登录态恢复 */ },
  onShow(options) { /* 前台/场景值 */ },
  onHide() { /* 后台，保存必要状态 */ },
  onError(error) { /* 全局错误上报 */ },
  onPageNotFound() { /* 兜底页 */ },
});
```

- 全局状态只放跨页必要数据；不要把所有业务数据塞 `globalData`。
- 启动时不要串行做重活；能延迟/并行/缓存的拆开。

### Page

```js
Page({
  data: { list: [], loading: true, error: '' },
  onLoad(query) { /* 只做一次的参数/数据准备 */ },
  onShow() { /* 每次可见时刷新必要数据 */ },
  onReady() { /* 首屏渲染后 */ },
  onHide() {},
  onUnload() { /* 清理 timer/监听 */ },
  onPullDownRefresh() {},
  onReachBottom() {},
});
```

- `onLoad` 拿路由参数；`onShow` 处理从其他页返回后的刷新；不要重复请求。
- 页面栈有上限，不要无限 `navigateTo`；用 `redirectTo`/`reLaunch`/`navigateBack` 控制。
- 页面隐藏/卸载时清理定时器、事件监听、请求（可取消的）。

### Component

```js
Component({
  properties: { title: { type: String, value: '' } },
  data: { open: false },
  methods: { toggle() { this.setData({ open: !this.data.open }); this.triggerEvent('change', { open: this.data.open }); } },
  lifetimes: { attached() {}, detached() {} },
  observers: { 'open': function (open) { /* 派生/副作用要谨慎 */ } },
});
```

- properties 用类型/默认值；事件用 `triggerEvent`，命名清晰（`change`/`confirm`）。
- 组件样式默认隔离；需要外部样式用 `externalClasses`，不要全局覆盖。
- `behaviors` 复用逻辑；不要把页面逻辑硬塞进基础组件。
- 列表组件避免一次渲染大量节点；必要时分页/虚拟列表/骨架。

## 4. WXML

- 数据绑定：`{{value}}`；不要在模板里写复杂表达式/副作用。
- 条件：`wx:if` / `wx:elif` / `wx:else`；频繁切换用 `hidden`（按场景）。
- 列表：`wx:for="{{list}}" wx:key="id"`；`wx:key` 用稳定唯一值，`*this` 仅用于原始值数组。
- 事件：`bindtap="onTap"`、`catchtap` 阻止冒泡；用 `data-*` 传参，不拼字符串代码。
- 模板/引用：`template` / `import` / `include` 按官方规则；不要滥用全局模板。
- 富文本：`rich-text` 只渲染可信/已消毒内容；不要把用户 HTML 直接塞入。
- 复杂视图逻辑（格式化/过滤）可放 JS 或 WXS；WXS 只做轻量视图逻辑，不要做重计算。

## 5. WXSS

- 尺寸用 `rpx` 做移动端等比；固定 1px 边框/安全区用 `px`/`env(safe-area-inset-*)`。
- 设计稿基准 375 或 390（官方设计指南两种基准）；rpx 换算按项目约定，不要混用。
- 选择器按官方支持范围使用；优先 class，避免深层嵌套/标签选择器。
- 样式隔离：页面/组件默认隔离；全局样式只放 reset/token/通用类。
- 使用 CSS 变量做 token（基础库支持时）；不支持的老基础库提供 fallback。
- 底部固定栏/按钮预留安全区，避免被 Home Indicator/键盘遮挡。
- 暗色模式按官方 `darkmode` 能力与项目主题实现，不简单反相。

## 6. setData 与性能

- `setData` 是异步视图更新：只传变化字段/路径，例如 `this.setData({ 'list[0].done': true })`。
- 避免频繁（滚动/输入每帧）和大对象；合并更新，必要时防抖。
- 不要把不可序列化/超大对象塞 data；只放视图需要的。
- 列表 key 稳定；不要整列表重渲染。
- 首屏只渲染必要内容；图片懒加载/压缩；长列表分页。
- 用开发者工具性能面板/真机调试看 setData、渲染、内存。

## 7. 路由与页面通信

- `wx.navigateTo`（保留当前页，页面栈+1）、`wx.redirectTo`（替换当前页）、`wx.switchTab`（tab 页）、`wx.reLaunch`（关闭所有页面）、`wx.navigateBack`（返回）。
- 参数放 URL query，保持短小、可序列化；复杂数据用全局 store/缓存/后端，不塞 URL。
- 页面栈有上限；登录/支付回跳用 `redirectTo`/`reLaunch` 避免栈膨胀。
- 跨页通信可用 `EventChannel`、全局 store、缓存；注意生命周期与清理。
- 页面不存在/参数错误要有兜底页，不要白屏。

## 8. 网络

- 请求必须 HTTPS，域名在管理后台配置为合法域名；开发工具关闭校验只用于本地。
- `wx.request` 封装：baseURL、超时、token、traceId、统一错误、幂等重试。
- 并发控制/取消（可取消的请求在页面卸载时 abort）；避免瀑布请求。
- 弱网：超时/重试/缓存/骨架/错误恢复；不要无限 loading。
- 文件上传/下载用对应 API，注意大小/类型/临时路径/清理。
- 不把服务端密钥、管理 token 放客户端；接口鉴权在服务端。

## 9. 登录与用户信息

- `wx.login` 获取临时 code，发给自己后端；后端按官方 `code2Session` 换 `openid`/`session_key`。
- `session_key` 只在服务端保存，不下发、不写日志；客户端用业务 token。
- 需要手机号/头像昵称/位置等：按当前官方组件/授权与隐私规则，先说明用途，再请求；拒绝后提供非敏感路径。
- 不信任客户端传来的用户身份/角色/价格；服务端重新校验。
- 登录态过期：静默刷新/重新登录/跳登录页；不要在每个请求里弹一次。

## 10. 支付

- 服务端下单、签名、验签、查单；客户端只调 `wx.requestPayment`。
- 客户端不持有商户密钥/证书；金额/商品以服务端为准。
- 支付结果以服务端回调/查单为准；处理取消、失败、重复支付、回调延迟。
- 订单幂等；支付成功后刷新订单状态，不依赖客户端回调一次。
- 虚拟支付/类目限制/诱导分享按运营规范确认。

## 11. 存储与更新

- `wx.setStorageSync`/`getStorageSync` 适合小数据；敏感信息不明文存本地。
- 退出登录清理 token/用户缓存；缓存设置版本/过期。
- 用 `wx.getUpdateManager` 检查新版本，提示重启；不要静默丢用户操作。
- 小程序更新/缓存问题先清缓存/重启/真机复现，不要只怪代码。

## 12. 跨端框架

- Taro/uni-app 等可编译到小程序，但运行时/组件/API 有差异；以微信真机为准。
- 不在 WXML 里写 Vue/React 指令；跨端条件编译要可读、可测试。
- 使用第三方 UI 库前确认小程序端支持、包体积、基础库要求、许可。
- 跨端项目仍要遵守本资源包的隐私/审核/移动端规范。

## 13. 代码质量

- 模块化：页面只做编排，请求/领域逻辑放 `services/`/`utils/`。
- 命名语义化；事件/组件 props 有契约；错误可观测。
- 不复制粘贴大段页面逻辑；抽组件/composable（JS 工具函数）/behaviors。
- 不引入未确认依赖；npm 包确认小程序兼容与体积。
- 代码评审看：生命周期、setData、路由栈、权限/隐私、错误/空态、真机表现。
