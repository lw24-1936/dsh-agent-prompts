# CI、SBOM 与供应链

## 1. PR / CI 门禁

- PR：`trivy fs --scanners vuln,secret,misconfig --severity HIGH,CRITICAL --exit-code 1 --format sarif --output artifacts/security/trivy.sarif .`
- 镜像构建后：按 digest 扫（不要用可变的 `latest` 作为基线）；阻断阈值与团队风险策略一致。
- 定期（每日/每周）重扫锁定镜像：DB 更新会让旧镜像出现新漏洞。
- 上传 SARIF 到代码扫描/安全平台（权限最小）；报告可能含内部路径/包名，使用受控制品存储与保留期。
- DB 下载失败/超时/认证失败 ≠ 通过：作业应失败/为「未知」，网络错误可有限重试；不要自动忽略 scanner 错误。
- 扫描器自身：固定 Trivy/action 版本（或 digest），验证来源/签名；不使用 `npx -y`/未锁定的 `latest` 作为生产门禁。
- 门禁策略（severity、ignore、VEX、豁免）变更走代码审查；agent 不静默改策略。

## 2. 输出与 SBOM

```bash
# SARIF 给代码扫描平台
trivy fs --format sarif -o trivy.sarif .

# 生成 CycloneDX SBOM（默认不含漏洞；需要 BOV 加 --scanners vuln）
trivy fs --format cyclonedx -o sbom.cdx.json .

# SPDX
trivy fs --format spdx-json -o sbom.spdx.json .
```

- SBOM 记录的是「扫描到的包」，不是全部运行时资产/完整性证明；版本/路径/生成器/时间要记录。
- SBOM 与漏洞报告关联：用 SBOM 追踪新 CVE 影响范围；不要把 SBOM 当许可或安全证书。
- 私有镜像/内部包名/路径属于敏感元数据，SBOM 放受控仓库/制品库。

## 3. 供应链信任

- 固定基础镜像 digest；优先最小/受支持/定期更新的镜像；非 root/最小权限运行。
- 完整性：镜像 digest、制品校验；如采用签名/来源证明（cosign/SLSA/SBOM attestation），验证后再部署。
- 构建环境隔离：CI 最小 token 权限；不把生产密钥放入 PR 构建；第三方 action/script 固定版本并审查。
- 依赖：锁定/可复现构建；关注传递依赖与构建工具链，不只直接依赖。
- 发布：安全扫描通过不是唯一门禁；仍需测试/评审/回滚计划。
- 工具 SBOM/许可证：Trivy 自身/第三方许可证按组织政策评估；Apache-2.0 需保留 NOTICE/许可。

## 4. 缓存/并发/离线

- 本地默认 cache（BoltDB）是单进程锁；并发 CI 任务用独立 cache 或 `--cache-backend memory`/受控 Redis。
- 缓存会过期：定期更新 DB；记录所用 DB 日期/来源。
- 离线：预先同步 DB/checks 或自建 registry；用内部镜像/允许列表；`--offline-scan` 只限制部分外部 API，不等于离线就绪。
- 不要为了速度跳过 secret/misconfig；可分开扫描/分批并保留报告。

## 5. 容器/集群扫描边界

- 扫描容器引擎 socket 等同授予高权限；只在受控主机/专用 runner；不要把 socket 挂进不可信镜像。
- 扫描 K8s 需 kubeconfig 权限；只读角色优先；结果包含集群/namespace/workload 敏感信息，按内部数据管理。
- 不自动删除/改集群工作负载；发现→报告→人工审批→变更。

## 6. 检查

- [ ] PR/镜像/定时重扫门禁有阈值/exit code；失败/网络错误不算通过。
- [ ] scanner/action 固定版本/来源；无未审远程脚本。
- [ ] SARIF/SBOM/报告受控；私有元数据不外泄。
- [ ] 供应链 digest/权限/密钥/回滚有考虑。
- [ ] 缓存/DB 新鲜度/并发/离线有策略。
