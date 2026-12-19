# 微信小程序工程实践

> **加载场景**：新建/修改/评审原生微信小程序、WXML/WXSS、`app.json`、页面/自定义组件、登录/支付、分包/性能、移动端适配、真机调试、隐私/审核/发布。
>
> **不适用**：普通 H5/PC Web（用 `f2e-spec`/`vue3-engineering`）；Taro/uni-app 等跨端框架的框架层问题以框架文档为主，但真机/审核仍按本技能。
>
> **官方入口**：[开发指南](https://developers.weixin.qq.com/miniprogram/dev/framework/) · [设计指南](https://developers.weixin.qq.com/miniprogram/design/) · [开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools.html) · [运营规范](https://developers.weixin.qq.com/miniprogram/product/)

## 一、先确认前置

1. 主体/类目/服务范围是否匹配？需要资质/支付/位置/手机号等能力吗？
2. 有 AppID、开发/体验成员、合法业务域名、测试账号吗？
3. 用原生小程序、云开发，还是 Taro/uni-app？不要混用写法。
4. 隐私政策/用户协议/授权点/注销删除流程是否明确？
5. 主流程和审核路径是什么？审核人员能否用测试账号走通？

缺关键信息先问；不要先写页面再补类目/隐私/支付。

## 二、开发流程

`注册/AppID → 开发者工具 → 工程结构 → 页面/组件 → 网络/登录/支付 → 分包/性能 → 真机/隐私/审核 → 发布/灰度/监控`

详细步骤、产物与门禁见 `wechat-miniprogram/workflow.md`。

## 三、工程结构

- `app.json`：页面、窗口、tabBar、分包、按需注入等。
- `app.js` / `app.wxss`：全局逻辑/样式；不要塞业务巨块。
- `pages/<name>/<name>.{wxml,wxss,js,json}`：页面四件套。
- `components/<name>/`：自定义组件 + `usingComponents`。
- `services/` / `utils/` / `store/`：请求、工具、跨页状态；页面只编排。
- `project.config.json`：工具配置；不提交个人路径/密钥。
- 分包目录按业务/频率拆分；主包只放首屏必需。

## 四、编码规则

### WXML / WXSS

- 小程序没有 DOM/BOM，不要 `document`/`window`/`localStorage`，不要 `v-if`/`v-for`/`@click`/`ref`。
- 条件用 `wx:if/elif/else`；列表用 `wx:for` + 稳定 `wx:key`；事件用 `bindtap`/`catchtap` + `data-*`。
- 模板保持声明式；复杂计算放 JS/WXS，富文本只渲染可信内容。
- WXSS 用 `rpx` 做移动端等比；1px/安全区用 `px`/`env(safe-area-inset-*)`；按官方支持的选择器写。
- 底部固定栏/按钮避让安全区；自定义导航避让微信胶囊/状态栏。

### JS / TS

- 用 `App` / `Page` / `Component` 生命周期；`onLoad` 只做一次，`onShow` 做可见刷新，卸载清理 timer/监听。
- `setData` 只传变化字段/路径；不要频繁/超大/整对象更新；列表 key 稳定。
- 页面栈有上限；登录/支付回跳用 `redirectTo`/`reLaunch`，不要无限 `navigateTo`。
- 网络：HTTPS + 合法域名；统一超时/重试/取消/token/traceId；弱网有骨架/错误恢复。
- 登录：`wx.login` code → 后端 `code2Session`；`session_key` 只在服务端；客户端用业务 token。
- 支付：服务端下单/签名/验签/查单；客户端只调 `wx.requestPayment`，不持商户密钥。
- 存储：敏感信息不明文存本地；退出清理；缓存版本/过期。
- 依赖：不引入未确认/不兼容/超大 npm 包；先确认基础库、包体积、许可。

详细：`wechat-miniprogram/framework.md`。

## 五、移动端规范

- 按微信设计指南：每页一个重点、导航清晰、反馈及时、异常可退、减少输入、统一稳定。
- 设计稿 375/390 基准；`rpx` + 安全区；不要固定 px 硬撑。
- 热区按官方约 7–9mm 物理尺寸，实现常用 ≥44×44px；图标按钮要有容器。
- 字体跟随系统/微信字体大小；适老化不截断；正文对比度 ≥4.5:1。
- 页面必须有 loading / empty / error / 边界；弱网/权限拒绝/登录过期有出口。
- 真机 iOS + Android 各一台；测安全区、键盘、字体缩放、返回、切后台、弱网。
- 详细：`wechat-miniprogram/mobile-standards.md`；视觉资源（布局/颜色/字体/图标）联动 `frontend-design/workflow.md`。

## 六、质量、隐私、审核、发布

- 性能：主包/分包、按需注入、首屏、图片、setData、长列表、内存、弱网；用开发者工具 + 真机调试 2.0。
- 隐私：最小化收集、告知/授权、隐私政策、第三方 SDK、注销删除；日志脱敏。
- 审核：类目/资质、测试账号、功能页面、UGC 审核、支付/虚拟支付、诱导分享、空白/死链/严重 Bug 逐项自查。
- 发布：上传 → 体验版 → 提交审核 → 发布；需要时灰度；保留回滚/监控。
- 安全：HTTPS/域名白名单、服务端鉴权、防注入、密钥不落客户端。
- 详细：`wechat-miniprogram/quality-and-release.md`；反模式：`wechat-miniprogram/anti-patterns.md`。

## 七、小程序 AI 开发模式（原子接口/技能分包）

当目标是把小程序页面能力改造成 **小程序 AI `wx.modelContext` 原子接口/原子组件/技能分包** 时，不要只按普通小程序工程处理，进入专用流程：

1. **生成**：加载 `wxa-skills-generate`。先读其 DSH 入口与 `wechat-ai-mode/official/wxa-skills-generate/SKILL.md`；澄清业务场景→扫描源码/鉴权/storage→提取接口/JSAPI→设计原子接口→生成 `skills/` 分包→集成 `app.json`/`project.config.json`。默认不生成 GUI 组件；敏感/破坏性接口默认不暴露。
2. **校验**：生成完成后必须加载 `wxa-skills-validate`；执行官方 `scripts/validate.mjs`（V001–V021 静态 + preview）、`execute.mjs`（真机接口）与 `render.mjs`（组件渲染核对），输出 `cli-agent-run/report.md`；只有全部通过才写 `DELIVERY.md`。
3. **前置**：微信开发者工具 Nightly、已登录、服务端口开启、基础库 ≥ 3.16.2、AppID 已开通 AI 能力「开发模式」；生成阶段 probe 需要 `miniprogram-automator`（不自动安装）。
4. **硬约束**：源码忠实迁移（不增不减）；skills 独立分包不 `getApp()`/不引用主包；`utils/request.js` 唯一请求入口、鉴权/签名/参数完整保留；只使用白名单 JSAPI/组件；不自动确认敏感接口/提交/发布；未经真机验证不得声称通过。
5. 详细官方规则/脚本/模板：`wechat-ai-mode/official/wxa-skills-generate/`、`wechat-ai-mode/official/wxa-skills-validate/`；适配说明：`wechat-ai-mode/README.md`。

## 八、与其它技能联动

- 视觉/布局/配色/字体/图标：`frontend-design-craft` + `frontend-design/workflow.md`；小程序用 WXML/WXSS 实现，不套 Vue 指令。
- 后端接口/登录换 openid/支付回调：`spring-boot-engineering` 或项目后端规范；客户端不信任身份/金额。
- 工程流程/DoD/提审交付：`software-engineering-process`；发布前用 `templates/DELIVERY.md` 记录。
- 普通 H5/PC 页面：`f2e-spec` / `vue3-engineering`，不要加载本技能。

## 九、自检

- [ ] 类目/资质/隐私/支付规则已确认；测试账号可用。
- [ ] 原生小程序没有 DOM/Vue 写法；页面/组件生命周期正确。
- [ ] `setData` 局部更新；列表 key 稳定；页面栈可控。
- [ ] 登录 session_key 只在服务端；支付签名/查单在服务端。
- [ ] 四态/弱网/权限拒绝/字体缩放/安全区在 iOS+Android 真机通过。
- [ ] 主包/分包/性能可接受；合法域名/HTTPS 正确。
- [ ] 隐私/审核自查完成；发布/灰度/回滚/监控方案明确。
- [ ] 若做 AI 开发模式：已交棒 `wxa-skills-generate` → `wxa-skills-validate`；未把静态/编译通过当真实 execute/render 通过。
