# Kubai Icons 常用图标速查

> 数据来源：`kubai-icons-static@0.33.1` 的 MIT 元数据（见 `catalog.json`、`SOURCES.md`）。名称均为**原始 kebab-case 图标名**；组件导出名通常为其 PascalCase（例如 `shopping-cart` → `ShoppingCart`，`external-link` → `ExternalLink`），实际以安装包的 `dist/index.d.ts` 为准。

## 1. 三种风格的数量

| 风格 | 数量 | 适用 |
|---|---:|---|
| layered（分层动态，默认） | 3168 | 网页、营销页、需要悬停动效与质感的场景；常用 24–96px |
| duotone（双色面性） | 822 | 导航、按钮、列表、标签页等小尺寸；常用 16–48px |
| line（线性） | 1463 | 工具栏、菜单、表单等与文字并排；常用 16–32px |

完整名称集合在 `catalog.json` 的 `styles.<style>.names`；完整分类计数在 `styles.<style>.categories`。**同名图标不一定三种风格都有**，使用前先在对应风格的 `names` 中确认。

## 2. 三种风格都提供的常用图标

| 用途 | 图标名 |
|---|---|
| 搜索 / 菜单 / 设置 / 首页 | `search`、`menu`、`settings`、`home` |
| 文件夹 / 下载 / 云上传 | `folder`、`download`、`cloud-upload` |
| 删除 / 编辑 / 分享 / 复制 / 链接 | `trash`、`pencil`、`share`、`copy`、`link` |
| 外链 / 更多横向 / 筛选 / 滑杆 | `external-link`、`more-horizontal`、`filter`、`sliders` |
| 查看 / 隐藏 / 收藏 / 喜欢 / 星标 | `eye`、`eye-off`、`bookmark`、`heart`、`star` |
| 锁定 / 日历 / 时钟 / 邮件 | `lock`、`calendar`、`clock`、`mail` |
| 用户 / 用户组 / 用户们 | `user`、`user-group`、`users` |
| 对话 / 方形消息 / 通知铃 | `message-circle`、`message-square`、`bell` |
| 图片 / 文件 / 文本文件 | `image`、`file`、`file-text` |
| 播放 / 暂停 / 相机 / 麦克风 / 音量 | `play`、`pause`、`camera`、`mic`、`volume` |
| 购物车 / 银行卡 / 钱包 / 礼物 / 标签 | `shopping-cart`、`credit-card`、`wallet`、`gift`、`tag` |
| 地点 / 建筑 / 卡车 / 地球 / Wi-Fi / 云 | `map-pin`、`building`、`truck`、`globe`、`wifi`、`cloud` |
| 太阳 / 月亮 / 代码 / 终端 / 缺陷 | `sun`、`moon`、`code`、`terminal`、`bug` |
| 图表 / 表格 / 图层 / 网格 / 列表 | `chart-bar`、`table`、`layers`、`grid`、`list` |
| 信息 / 成功 / 失败或关闭 / 警告 | `info`、`circle-check`、`circle-x`、`circle-alert`、`triangle-alert` |
| 添加 / 减号 / 旋转撤销 / 旋转重做 | `circle-plus`、`circle-minus`、`rotate-ccw`、`rotate-cw` |
| 保存 / 发送 / 退出 / 撤销 / 重做 | `save`、`send`、`log-out`、`undo`、`redo` |

> 上表中 `circle-plus`、`circle-minus`、`circle-x`、`circle-check` 是圆形状态/动作图标；真正的极简 `plus`、`minus`、`x`、`check` 仅 `line` 风格提供。

## 3. 风格差异与回退

| 用途 | layered | duotone | line |
|---|---|---|---|
| 普通加号 / 减号 / 关闭 / 勾选 | `circle-plus` / `circle-minus` / `circle-x` / `circle-check` | 同左 | 可用 `plus` / `minus` / `x` / `check`，也可用圆形版本 |
| 上传 | `cloud-upload` | `upload` 或 `cloud-upload` | `upload` 或 `cloud-upload` |
| 方向箭头（左/右/上/下） | `arrow-left`、`arrow-right`、`arrow-up`、`arrow-down` | `circle-arrow-left`、`circle-arrow-right`、`circle-arrow-up`、`circle-arrow-down` | `arrow-left`、`arrow-right`、`arrow-up`、`arrow-down` |
| 折叠箭头 chevron | `chevron-left/right/up/down` | 该名称未提供；用方向箭头/其他已存在图标 | `chevron-left/right/up/down` |
| 垂直更多 | `more-vertical` | 该名称未提供；用 `more-horizontal` 或 `circle-ellipsis` | `more-vertical` |
| 普通筛选漏斗 | `filter` | `filter` | `funnel` 或 `filter` |

## 4. 如何查全量名称

- 离线：在 `catalog.json` 用 `styles.layered.names` / `styles.duotone.names` / `styles.line.names` 搜索英文关键词（如 `cart`、`chart`、`arrow`、`lock`）；分类计数在 `.categories`。
- 在线浏览：[icons.kubai.design](https://icons.kubai.design/)；可切换 layered / duotone / line。
- 已安装包：`node_modules/kubai-icons*/dist/index.d.ts` 或动态元数据（不同框架包路径见 `usage.md`）。
- 名称不存在时不要编造导出；优先从上述名称表选一个语义最接近的并说明取舍。
