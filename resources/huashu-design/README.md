# Huashu Design 资源索引

> 从 [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) v4.1.0（MIT，commit `ba83cc2`）学习并改写的高保真设计交付方法；核心流程见 `../skills/huashu-design.md`。

| 文件 | 用法 |
|---|---|
| `workflow.md` | 事实/真实资产→三方向→逐屏稿→打磨→交付；Gate 文件模板；DSH 适配 |
| `modules.md` | 网页、PPT/PPTX、信息图、小红书、App/小程序、App Store、动画的视频的规格/步骤/自检 |
| `polish-and-review.md` | 八问打磨环、六维评审、交互/导出验证、没有看图能力时怎么做 |
| `anti-patterns.md` | AI 味/模板装饰/假数据/越权/过度承诺 |
| `SOURCES.md` | 版本、来源、收录/未收录内容、MIT 归属 |
| `LICENSE` | 上游 MIT 许可证原文 |

## 定位

- **高保真视觉交付**：落地页/官网/原型、PPT/PPTX、信息图、小红书、App Store 图、动画/视频、设计评审。
- **不替代**：生产级 Web App/后端（`frontend-design-craft`+`f2e-spec`+`software-architecture`）；原生小程序工程（`wechat-miniprogram-engineering`）；功能图标选型（`kubai-icons`）；代码质量（`ponytail`/`security-assistant`）。
- **未打包**：上游 236MB 仓库的 92 风格样张、字体/音效/视频、React/Babel vendored 文件、Python/Node 导出/截图/生图脚本与云端服务脚本；不新增 playwright/pptxgenjs/pdf-lib 依赖。完整资源请访问上游；本插件仅提供可移植方法与验收边界。
- **权限/网络**：本技能不自动安装包、不自动生图/TTS/上传/发布、不写用户主目录偏好。需要外部服务/安装时先说明并取得用户同意。
