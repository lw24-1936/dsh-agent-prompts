# 项目安全助手（Trivy 驱动）

> **加载场景**：依赖/容器镜像/IaC/K8s/仓库的漏洞、泄露密钥、错误配置、许可证风险扫描；PR 安全门禁、SBOM、漏洞分诊/升级计划、离线环境安全扫描；用户说「安全扫描」「Trivy」「扫一下依赖/镜像」「有没有泄露密钥」「安全助手」时。
>
> **来源**：以 [aquasecurity/trivy](https://github.com/aquasecurity/trivy)（Apache-2.0，v0.77.0，审查 commit `d44b6ba`）的方法与官方文档为安全扫描引擎；本技能是重写后的操作手册与分诊流程，不复制源码/文档。审查记录见 `docs/TRIVY-SECURITY-REVIEW.md`。

## 一、先定边界

安全助手做的是**发现 + 证据 + 可执行修复建议**，不是自动修复，也不是完整渗透测试/SAST 替代品。

1. 先确认目标与授权：只扫用户指定/有权限的仓库、目录、镜像、集群；不扫描第三方未授权资产。
2. 先检测工具：`trivy --version`。**不要自动下载/安装/执行远程脚本**；若缺少 Trivy，给出安装建议并请用户确认，或使用项目已有扫描器。
3. 不把密钥/完整敏感报告贴到聊天/外部服务；报告脱敏，只引用必要行。
4. 不自动升级依赖/改锁文件/提交/创建 PR/部署；修复需用户授权，按项目流程执行。
5. 扫描结果不是「已安全」证明；需要结合可达性、暴露面、运行时与人工判断。

## 二、选目标与扫描器

| 目标 | Trivy 子命令 | 典型检查 |
|---|---|---|
| 源码仓库/目录 | `trivy fs .` | 依赖漏洞 `vuln`、密钥 `secret`、IaC/错误配置 `misconfig` |
| 文件系统/根文件系统 | `trivy fs` / `trivy rootfs` | OS/语言依赖、密钥、配置 |
| 容器镜像 | `trivy image <ref>` | OS/语言包 CVE、镜像内密钥/错误配置 |
| IaC | `trivy config .` | Dockerfile/Terraform/K8s/CloudFormation/Helm/Ansible 等 |
| K8s 集群 | `trivy k8s cluster` | 工作负载/配置/镜像（需明确授权与 kubeconfig） |
| 远程 Git 仓库 | `trivy repo <url>` | 需网络/授权；优先本地 clone 扫描 |
| SBOM | `trivy fs --format cyclonedx ...` 或 `spdx-json` | 生成清单；不默认含漏洞 |
| 许可证 | `trivy fs --scanners license ...` | 许可证分类/风险（`--license-full` 更慢） |
| VM 镜像 | `trivy vm ...` | 需镜像文件/支持格式 |

默认组合（用户没指定时）：`--scanners vuln,secret,misconfig`；许可证单独评估。

## 三、最小安全运行步骤

1. **记录**：`trivy --version`、扫描目标、commit/tag/镜像 digest、时间、DB 更新时间。
2. **本机/CI 隐私开关**：加 `--disable-telemetry --skip-version-check`，除非组织明确允许。
3. **先跑快速基线**（不要一开始就 `--ignore-unfixed` 隐藏风险）：

```bash
# 源码/仓库：高/严重问题，结构化输出
trivy fs --scanners vuln,secret,misconfig \
  --severity HIGH,CRITICAL --exit-code 1 \
  --disable-telemetry --skip-version-check \
  --format sarif --output trivy.sarif .

# 镜像：按 digest 扫描（不要在报告里暴露 registry 凭据）
trivy image --scanners vuln,secret,misconfig \
  --severity HIGH,CRITICAL --exit-code 1 \
  --disable-telemetry --skip-version-check \
  --format sarif --output trivy-image.sarif <image@digest>

# IaC
trivy config --severity HIGH,CRITICAL --exit-code 1 \
  --disable-telemetry --skip-version-check --format sarif --output trivy-iac.sarif .
```

注意：`--exit-code 1` 在**发现符合条件的安全问题**时退出 1，不是程序错误；在 CI 中据此阻断。本地/探索性扫描可用 `--exit-code 0`，但要保留报告并明确「未阻断」。不要让 `|| true` 吞掉真正的扫描失败。

4. **需要完整风险视图时**：不要默认 `--ignore-unfixed`（只显示有修复版本的漏洞）；对「暂无修复」漏洞单独汇总，标出缓解/接受风险。
5. **大仓库/镜像**：限制范围（`--skip-dirs`/`--skip-files`）而不是跳过整个测试/构建目录导致漏报；先确认路径。用缓存目录/DB 复用。
6. **结果保存**：SARIF/JSON 到受控目录（如 `artifacts/security/`），按组织保留策略；报告中密钥只显示 masked 值，不复制完整匹配。

## 四、结果分诊（不要只按 CVE 数量）

对每条 finding 记录：

```text
ID / CVE / 规则 ID：
目标：包/镜像层/文件/资源（含行/路径）
当前版本 & 修复版本：
严重级别（Trivy 原始）：CRITICAL/HIGH/MEDIUM/LOW/UNKNOWN
可利用性/可达性：是否真实调用/暴露；外部可达？需要认证？
影响：数据/权限/可用性/供应链；是否有公开利用/EPSS（如团队采用）
修复：升级/换基镜像/配置修复/补偿控制；是否需要重新构建
决定：修复 / 缓解 / 接受（owner+到期日）/ 需更多信息
```

- 先处理外部可达 + 可被利用 + 数据/权限影响大的；不能只看 severity 标签。
- 同一 CVE 在多个包/层重复：去重但保留路径；区分 runtime 依赖与 dev/test 依赖。
- 无修复版本：不要编造补丁；提出升级/隔离/关闭服务/补偿控制，记录风险和复审日期。
- 供应链：检查镜像 digest、基础镜像、锁文件、构建来源/签名；不要只扫应用源码。
- 错误配置：按环境路径/资源/是否对外暴露判定；不是所有 HIGH 都同等风险。
- 许可证：区分政策要求，交由法务/团队决定；Trivy 分类不是法律意见。

详细模板/规则：`security-assistant/triage-and-remediation.md`。

## 五、修复与验证

1. 修复前：记录基线（commit/镜像 digest、DB 时间、扫描配置）。
2. 修复方式优先：升级到修复版本/重建镜像/修配置；避免仅升级 lockfile 而不验证构建。
3. 生成 SBOM/完成构建后**重新扫描同一目标**；对比关闭/新增/回归项。
4. 若有运行时/可达性证据，补充验证（单元/集成/e2e/启动/健康检查/CVE PoC 只可在授权隔离环境验证）。
5. 更新依赖可能引入新 CVE/兼容性问题：跑项目测试/构建/回归；记录取舍。

## 六、CI 安全门禁

- PR：`fs` 扫 `vuln,secret,misconfig`；用 `--exit-code 1` + 阈值；上传 SARIF（按平台）或归档 JSON。
- 镜像：构建后按 digest 扫；阻断 CRITICAL/HIGH；无修复项按策略处理。
- 周期任务：刷新 DB 后复扫（新 CVE 会出现在旧镜像上）；SBOM/许可证按需。
- 不要把扫描 action 写成未固定版本/未受信任来源；供应链工具自身也要固定版本/校验。
- 网络失败/DB 拉取失败不是「扫描通过」；记录失败并可重试；离线环境使用缓存/内部 DB，不假装在线正常。
- 门禁策略（阈值、忽略、VEX）变更需代码审查，不能由 agent 静默修改。

详细 CI/SBOM/供应链：`security-assistant/ci-and-supply-chain.md`。

## 七、密钥/敏感信息

- 发现密钥：**先撤销/轮换**，再清理文件/历史；仅删除当前文件不够，需评估 Git 历史/镜像层/构建缓存/日志。
- 不要把完整密钥、Authorization header、连接字符串写进报告/issue/PR/聊天；使用 `<REDACTED>` 或 masked 输出。
- 不为了确认泄露去登录真实账号/调用生产 API；用受控测试凭证。
- `.trivyignore.yaml`/allow-rule 只用于有证据的误报或接受风险；不能批量隐藏真实密钥。

## 八、豁免与 VEX

- 优先使用结构化 `.trivyignore.yaml`（ID/路径/到期/理由），而不是无期限 legacy ignore。
- 豁免必须有 owner、理由、到期日、补偿控制；定期复审。
- VEX 用于声明漏洞「不受影响/已修复/不可达」；必须有证据，不是省略扫描。
- 不要用 `--ignore-unfixed` 当作豁免系统；它只是筛选显示，不改变漏洞存在。
- 不自动生成/修改豁免；由人或明确授权后由 agent 执行。

## 九、离线/受限网络

- Trivy 首次使用需 DB（漏洞库/Java DB/检查包）；完全离线需预先在受控环境准备并同步 DB/checks，或使用内部 registry 镜像；仅 `--offline-scan` 不等于离线可用（它只禁止部分外部 API，如 Maven）。
- 用 `--skip-db-update`/`--skip-java-db-update`/`--skip-check-update` 仅在 DB 已就绪并确认新鲜度时；记录 DB 日期。
- 内网/私有 registry 认证走环境/凭证助手，不出现在命令行历史/仓库；不要上传私有镜像到公共 scanner。
- 报告里包含私有镜像/路径/包名时按内部数据管理。

## 十、与现有技能联动

- 代码级 P0 红线：继续用 `alibaba-java-standards`/`python-engineering`/`f2e-spec` 的扫描器；Trivy 补 **依赖/镜像/IaC/密钥/许可证**，不替代它们。
- 架构安全设计：`software-architecture/security-and-delivery.md`。
- 修复流程/TDD/评审：`engineering-discipline`；PR 证据：`engineering-discipline/code-review-and-pr.md`。
- Agent 工具/MCP 安全：`agentic-engineering/tools-mcp-and-security.md`。
- 结果不确定/需人工决策时问用户，不擅自扩大扫描范围/改依赖。

## 十一、快速自检

- [ ] 工具/版本/目标/commit/digest/DB 时间有记录；已授权且未越界。
- [ ] `vuln,secret,misconfig` 覆盖；许可证/SBOM 按需；错误处理不吞失败。
- [ ] `--exit-code` 与 CI 阈值一致；没有用 `--ignore-unfixed` 掩盖风险。
- [ ] 报告脱敏；密钥先轮换；私有镜像/路径受控。
- [ ] 每条 finding 有修复/缓解/接受/复审；无编造补丁。
- [ ] 修复后重扫，基线对比，测试通过；豁免有 owner/到期。
- [ ] 不复用/泄露凭证；不自动提交/推送/部署。

## 十二、资源

按需读 `security-assistant/README.md`：Trivy 工作流、分诊与修复、CI/供应链、反模式、来源。
