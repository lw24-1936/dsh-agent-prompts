# 安全助手资源（Trivy）

> 以 Trivy v0.77.0 / commit `d44b6ba` 的官方文档与行为为准（审查日期 2026-12-19，Apache-2.0）。本目录是改写后的操作手册；示例版本/参数按项目实际安装版本调整。

| 文件 | 何时读 |
|---|---|
| `trivy-workflows.md` | 各目标扫描命令、安装、数据库、网络/离线、报告 |
| `triage-and-remediation.md` | 严重级别、可达性、修复/接受风险、VEX/ignore、密钥 |
| `ci-and-supply-chain.md` | CI 门禁、SARIF、SBOM、供应链、缓存、私有镜像 |
| `anti-patterns.md` | 安全反模式/常见错误 |
| `SOURCES.md` | 来源与归属 |

与现有技能：`alibaba-java-standards`/`python-engineering`/`f2e-spec` 的 P0 扫描是代码规范层；`software-architecture` 管安全设计；本技能管依赖/镜像/IaC/密钥/许可证与修复闭环。
