# Huashu Design 审查与集成记录

> 审查日期：2026-12-28。来源：[alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) v4.1.0（MIT），审查 commit `ba83cc2e3b6554b353edda6bc1cf2254a1c697f7`（2026-12-27，master）。

## 1. 读取范围

- README（含 4.1/4.0/3.x 说明）、SKILL.md、LICENSE、SECURITY.md、package.json、cordis.patch.yml。
- references：workflow、directions、design-context、experience、runtimes、polish-loop、critique-guide、verification、editable-pptx、content-guidelines，以及模块手册 web、deck、infographic、xiaohongshu、miniprogram、motion、appstore；另读 materials/brand-asset/typography/app-prototype 等用途说明。
- 仓库结构：默认分支 master，约 459 个 blob/236 MB（含 92 风格样张、demos、音效、vendored React/Babel、Python/Node 脚本）。大体积样张/脚本/素材只做范围和用途确认，未逐文件审查或复制。

## 2. 能力与吸收

- **核心设计生产流程**：事实核实 → 真实品牌资产/已有设计上下文 → 三方向门（六候选收敛三方向真实初稿）→ 画面先行/真实素材 → 内容诚实与可读性 → 逐屏截图打磨 → 交互/导出验证 → 交付诚实。
- **窄桥与 gate**：`product-facts.md`、`brand-spec.md`、`direction-approved.md`、`polish-log.md`、`导演稿.md`、`screens.md`、`图单.md`；默认只停两次（开工最多 3 问、三方向选择）；超时/取消不算选择；「不要问了」只免提问不免三方向，只有明确跳过方向才可豁免并记原话。
- **七类媒介**：网页/落地页/Dashboard、原生 PPTX/HTML deck、信息图、小红书图文、App/微信小程序原型、App Store 宣传图、动画/视频；各自规格/门槛/自检。
- **设计评审**：八问看图打磨环、六维打分（概念≤5 总分≤6）、Keep/Fix/Quick Wins、无看图能力时的诚实边界。
- **安全/许可边界**：MIT；不自动安装/上传/发布/下载/写入偏好；不把外部素材或 AI 生成当真实。

## 3. 发现的问题与处理

| # | 发现 | 风险/影响 | 处理 |
|---|---|---|---|
| 1 | 上游是 236MB/459 blobs 的完整设计生产包，含 92 种风格样张/模板、音效/字体、vendored React/Babel、Python/Node 脚本和 demos | 直接整包复制会膨胀插件（当前 ~656KB→数百 MB）、引入许可混合与维护风险 | 只吸收方法/规格/gate/评审，写为约 40KB 的 DSH 技能与资源；上游完整包保留链接，不复制大资产/脚本 |
| 2 | MIT 是仓库整体许可，但小红书模板里的第三方贴纸/鸟类素材为 PolyForm Shield，非 MIT | 误把第三方素材打包再分发 | 不复制任何样张/模板/贴纸/音效；SOURCES/反模式明确不得带入交付 |
| 3 | `package.json` 声明 playwright、pptxgenjs、pdf-lib 依赖；导出/截图/生图/TTS/视频脚本需要 Python/Node/ffmpeg/浏览器/模型 API | 自动安装/下载大包；本插件零运行时依赖被破坏 | 不打包脚本/依赖；DSH 端先检查已有工具，缺依赖说明并征求同意；未装脚本时用已有工具或缩减为可验证交付，明确未运行项 |
| 4 | 上游含 cloud/ai-review-video.py、tts-doubao.mjs、fetch_images.py 等可选联网脚本，可发送用户素材/文本到供应商；另有 GitHub 版本检查、favicon/品牌抓取、参考页面截图 | 未授权外发数据/API 密钥/上传私密设计 | 本插件不纳入/不执行云脚本；不自动联网取图/生图/TTS/视频审阅/上传；任何外部调用先说明并获得同意；不碰密钥/代理 |
| 5 | 上游 `learn.py` 写用户偏好/外观账到 `~/.huashu-design` 或工作区；`design-gate-hook` 可被手动装；`npx hyperframes` 会向全局 skills 装文档 | 隐私/自动持久化/全局环境被改 | 不自动写入偏好/外观账、不装 hook、不自动更新；用户明确要求才另做并提示数据位置 |
| 6 | 上游“全程默认只停两次”，与 DSH/用户逐项确认习惯可能冲突 | 擅自替用户选择/跳过关键确认 | 保留默认两停但要求一次问清并给默认假设；三方向选择必须用户明确选择；关键事实/资产缺失例外停；用户可随时说跳过某方向并记录 |
| 7 | 上游规定内容必需图缺失即失败，且要求真实照片/生成图 | 在无图/无生图/隐私场景下诱导假图或擅自下载 | 改为用户提供/开放许可/可用生成/已有界面；缺资源先说明；AI/示意明确标注；不能获取时诚实缩减范围或待补，绝不用假图/假数据顶替 |
| 8 | 微信小程序/App Store/小红书规格为 2026-11 核对值，平台规则会变化 | 旧规格导致审核/上架失败 | 标注“参考/上线前核对官方最新规格”；不承诺合规通过；不自动发布/提审 |
| 9 | 上游脚本命令（`hd.py start/finish`、`polish.py shot`、`pptx_kit.py` 等）在 SKILL 中像默认可用 | DSH 中脚本不存在，照跑失败或声称已运行 | DSH 入口明确未随包提供；不得虚构执行；给出手动等价流程（浏览器/文件/已有库）并说明边界 |
| 10 | 上游默认给动画署名「Created by Huashu-Design」 | 用户项目可能不希望署名/冒用官方 | 不强迫署名；按用户项目要求；非官方品牌作品需标「非官方出品」；不冒充官方 |
| 11 | 与现有 frontend-design-craft/f2e/kubai/微信/security 技能重叠 | 重复加载/规则冲突 | 明确分工：huashu 负责高保真设计生产/三方向/跨媒介交付；日常网页实现仍用 frontend-design-craft/f2e；功能图标用 kubai-icons；小程序原生实现/审核用 wechat-miniprogram-engineering；代码门禁用 ponytail/security |

## 4. 集成文件

- `skills/huashu-design.md`：DSH 入口（触发/七窄桥/模块路由/DSH 约定/联动/自检）。
- `resources/huashu-design/`：README、workflow、modules、polish-and-review、anti-patterns、SOURCES、LICENSE（MIT 原文）。
- `frontend-design-craft`：增加高保真跨媒介交付联动说明；`frontend-design/toolbox.md` 等资源补充路由。
- README/README.en、AGENTS、AGENTS.snippet、ARCHITECTURE、TRIGGER-MATRIX、NOTICE、CHANGELOG、PUBLISH、package/tests 同步；技能 21 个、版本 0.20.0。

## 5. 验证与未做

- 自动化测试：技能注册/资源可达/文档链接/打包/本地 DSH 加载，**61/61 通过**、**207 个 tarball 文件**、**21 个技能**。
- 未安装/运行上游 Python/Node/Playwright/PPTX/视频导出/生图/TTS/cloud 脚本；未生成真实设计稿或做截图验收；本插件只提供流程/规范/边界。上游完整能力需按上游文档安装并承担其依赖/安全边界。
- 平台规格/样式库为快照，不保证永久有效。
- 临时下载目录 `_huashu_docs` 已删除。

## 6. 归属

- alchaincyf/huashu-design：MIT，Copyright (c) 2026 alchaincyf (花叔 · 花生)；全文见 `resources/huashu-design/LICENSE`。
- 本插件技能与资源为中文改写/适配；未打包上游 236MB 仓库/样张/脚本/音效/字体。
