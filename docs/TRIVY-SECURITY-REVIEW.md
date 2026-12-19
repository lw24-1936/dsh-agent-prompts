# Trivy 安全助手审查与吸收记录

> 审查日期：2026-12-19。来源：[aquasecurity/trivy](https://github.com/aquasecurity/trivy)，Apache-2.0，最新 release v0.77.0（2026-12-01），审查 commit `d44b6ba48c7fcb34d97fb7e79295697a1aab8678`。

## 1. 审查范围

- 仓库 3,486 个文件；按需读取官方文档，不拉取/执行源码与脚本。
- 阅读：README、installation、signature-verification、vulnerability/secret/misconfiguration/license scanner、filtering/skipping/reporting、DB/cache、air-gap、telemetry、SBOM、CLI image flags 等。
- 本机没有安装 Trivy，因此本次没有运行真实扫描命令；验证的是命令/flag 与官方文档的一致性，以及插件打包/测试/DSH 加载。
- 拉取到 `_trivy_docs` 的文档副本在审查结束后删除。

## 2. 采用的能力

- 目标：文件系统/仓库、容器镜像、IaC、Kubernetes、SBOM、许可证。
- 扫描器：vuln（OS/语言依赖）、secret、misconfig、license。
- 工作流：基线→扫描→结构化报告（SARIF/JSON）→分诊→修复/缓解/接受→同目标重扫。
- 门禁：`--severity`、`--exit-code`、CI 失败=发现问题而非工具错误、网络/DB 失败不能算通过。
- 风险分诊：修复版本、可达性/暴露面、影响、owner、到期、证据；无修复不编造补丁。
- 密钥：先轮换/撤销，再清理历史/镜像层；报告脱敏。
- 豁免：`.trivyignore.yaml`/VEX 需证据、owner、到期；不使用 `--ignore-unfixed` 当作豁免。
- 供应链：digest、SBOM、固定工具/action 版本、私有镜像、签名/来源验证、最小权限。
- 隐私/离线：telemetry/版本检查开关、DB/checks 预置、air-gap、Maven 外部请求与 `--offline-scan` 的区别。

## 3. 发现的问题与边界

| # | 发现 | 风险/影响 | 处理 |
|---|---|---|---|
| 1 | Trivy 不是纯离线工具：首次/更新需要 DB/checks；部分功能访问 Maven/Terraform/GitHub | 离线误报失败/泄露内部网络信息 | 记录 DB/网络需求；air-gap 需预置 DB/checks/registry；`--offline-scan` 不是离线开关 |
| 2 | 默认收集匿名 telemetry，并会访问 check.trivy.dev 检查更新 | 隐私/合规/网络出口 | 安全技能建议加 `--disable-telemetry --skip-version-check`；两者独立 |
| 3 | 安装脚本/容器镜像/Docker socket 需高权限 | 供应链/主机权限风险 | 不自动安装；不把 `curl|sh` 当默认；固定 release/digest，验证签名；socket 只在受控 runner |
| 4 | 告警多、误报/UNKNOWN/无修复；仅按 severity 容易误导 | 团队疲劳/错误优先级 | 按可达性/暴露/影响/修复版本分诊；无修复单列；许可证不是法律意见 |
| 5 | `--exit-code` 语义与工具失败易混淆 | CI 误判/吞失败 | 记录退出码语义；不 `|| true`；DB/网络失败不算通过 |
| 6 | ignore/VEX 可无限隐藏风险 | 假安全 | 结构化 ignore + owner/到期/证据；不自动批量豁免 |
| 7 | 扫描报告/SBOM 含内部路径/镜像/密钥位置 | 二次泄露 | 受控存储/脱敏；不公开私有报告；密钥先轮换 |
| 8 | Trivy 不是完整 SAST/渗透测试，也不替代代码规范扫描 | 覆盖盲区 | 与 `engineering-discipline`、`software-architecture`、P0 扫描器并用，说明限制 |
| 9 | 上游许可证 Apache-2.0（与本插件 MIT 不同） | 归属/分发合规 | 不随插件分发二进制/源码；保留来源/许可说明；用户安装需遵守 Apache-2.0 |

## 4. 集成方式

- 新增 `security-assistant` 技能与 `resources/security-assistant/`（6 个文件）。
- 不新增运行时依赖、不自动下载/安装 Trivy；技能先检测 `trivy --version`，缺少时给出官方安装/签名验证建议并请用户确认。
- 与现有 P0 扫描器、架构安全设计、工程纪律、agentic 安全边界联动；不把 Trivy 输出当最终结论。
- 新增说明：README 通用层/安全助手定位、AGENTS、ARCHITECTURE、TRIGGER-MATRIX、测试。

## 5. 未采用

- Trivy 源码/测试、安装脚本、Go 模块、CI workflows、Dockerfile、helmet/插件、商业版内容。
- 自动生成/修改注入配置或豁免、自动修复/升级/提交/部署、自动扫描未授权生产集群。
- 把 `--ignore-unfixed`、`--exit-code 0`、批量 allow 当默认。

## 6. 验证

- `npm run verify`：技能注册、资源引用、打包、DSH 契约。
- `npm pack --dry-run`：包含 security-assistant 资源。
- 本地 DSH profile 加载 `security-assistant`。
- 真实 Trivy 命令验证待安装后在受控测试项目执行（当前环境未安装）。

## 7. 归属

Trivy is licensed under Apache License 2.0. 引用其文档/方法时保留原仓库链接与许可证；详见 `resources/security-assistant/SOURCES.md` 与 `NOTICE.md`。
