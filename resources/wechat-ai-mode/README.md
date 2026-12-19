# 微信小程序 AI 开发模式（官方 Skills 集成）

> 对应官方仓库 [wechat-miniprogram/ai-mode-skills](https://github.com/wechat-miniprogram/ai-mode-skills) v0.3.0（MIT，commit `9bd1f25a7051ff137206f15251f716536f8409e9`）。本插件新增两个 DSH 入口技能：`wxa-skills-generate`、`wxa-skills-validate`。

## 流程

```text
小程序源码
  → wxa-skills-generate（澄清→扫描→接口提取→设计→生成 skills/→配置集成）
  → wxa-skills-validate（V001–V021 静态/preview→execute→render→report/DELIVERY）
```

- 生成阶段默认不生成原子组件；敏感/破坏性接口默认不暴露；源码忠实迁移。
- 校验阶段不可降级：静态 0 error + build pass、每个接口 execute 成功、带组件接口 render 5 项通过；敏感接口标记 `skipped_destructive`。
- 两个阶段均依赖真实源码/微信开发者工具环境；不自动安装/下载/登录/提交/发布。

## 目录

| 路径 | 内容 |
|---|---|
| `official/wxa-skills-generate/` | 官方完整 SKILL、refs、probe 脚本（原样保留） |
| `official/wxa-skills-validate/` | 官方完整 SKILL、refs、validate/execute/render 脚本（原样保留） |
| `official/LICENSE` | 上游 MIT 许可证（Copyright (c) 2026 wechat-miniprogram） |
| `SOURCES.md` | 版本/来源/适配说明 |

## 前置条件

- 完整可读的小程序源码（`app.json` 含 `lazyCodeLoading: "requiredComponents"`）；只给 appid/URL/截图无法生成。
- 微信开发者工具 **Nightly**，已登录；服务端口开启；基础库 ≥ 3.16.2；AppID 已开通 AI 能力「开发模式」。
- Node.js ≥ 18（validate/execute/render 只用 Node 内置模块；generate 的运行时 probe 额外需要 `miniprogram-automator`，不随插件安装）。
- 跨平台 CLI 路径按实际安装；Windows 通常是 `C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat`，用 `--cli-path` 或 `WECHAT_DEVTOOLS_CLI`/`WXA_CLI` 指定。

## 在 DSH 中调用

- 「把商品检索 + 订单管理做成小程序 AI 的 SKILL」→ `wxa-skills-generate`
- 「校验 ./skills 目录」→ `wxa-skills-validate`
- 详情读取 `skills/wxa-skills-generate.md` / `skills/wxa-skills-validate.md` 及官方 SKILL/refs。

## 安全与边界

- 不执行未授权的 probe/execute（尤其 destructives）；执行前向用户说明环境、目标和副作用。
- 不把真实密钥、生产数据、内部路径写进报告；保持用户源码/配置可回滚。
- 官方脚本可能自动更新 `project.config.json` 的 `packOptions.ignore`/`watchOptions.ignore`（validate）或写 `skills/`、`app.json`、`project.config.json`（generate）；变更前确认/备份/审查 diff。
- 这不是普通小程序开发教程；普通页面/登录/支付/WXML/WXSS 仍走 `wechat-miniprogram-engineering`。
