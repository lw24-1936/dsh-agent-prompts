# Trivy 工作流

## 1. 安装（需要用户确认）

Trivy 是独立安全扫描器，不由插件自动安装/运行。官方方式：

- Windows：从 [GitHub Releases](https://github.com/aquasecurity/trivy/releases) 下载 `trivy_<version>_windows-64bit.zip`，解压后把 `trivy.exe` 放受控目录；加入 PATH 或全路径调用。
- macOS/Linux：官方包管理器（Homebrew、RPM/DEB 仓库）或 GitHub Releases 解压二进制。
- 容器：官方 `aquasec/trivy` / `ghcr.io/aquasecurity/trivy`；需要扫描 host 镜像时通常挂载容器引擎 socket（高权限，确认风险）。
- 不默认 `curl ... | sh` / `npx -y` / 未固定版本；用锁定的 release + 校验/签名，CI 固定 action/镜像版本。

验证（官方）：

```bash
# release asset + sigstore bundle（cosign v3；v2 ≥2.4 加 --new-bundle-format）
cosign verify-blob trivy_0.71.0_Linux-64bit.tar.gz \
  --bundle trivy_0.71.0_Linux-64bit.tar.gz.sigstore.json \
  --certificate-oidc-issuer=https://token.actions.githubusercontent.com \
  --certificate-identity 'https://github.com/aquasecurity/trivy/.github/workflows/reusable-release.yaml@refs/tags/v0.71.0'
```

（示例来自官方文档，实际 tag/asset 替换为所选 release；不要照抄旧版本号。）

## 2. 子命令与默认扫描器

```bash
trivy version

# 源码/目录：依赖 + 密钥 + 错误配置（常用）
trivy fs --scanners vuln,secret,misconfig .

# 只依赖漏洞；--ignore-unfixed 仅显示有修复版本的漏洞（不是默认！）
trivy fs --scanners vuln --severity HIGH,CRITICAL .
trivy fs --scanners vuln --ignore-unfixed .

# IaC 专用
trivy config .

# 镜像
trivy image <repo>:<tag>
trivy image --scanners vuln,secret,misconfig <repo>@sha256:<digest>

# Kubernetes（需明确授权/kubeconfig）
trivy k8s --report summary cluster

# 远程 repo（需网络/授权）
trivy repo <url>
```

说明：secret 扫描默认开启；用 `--scanners` 显式组合按需。`--scanners license` 有独立行为，见下。

## 3. 退出码与过滤

- 默认情况下即使发现漏洞也可能退出 0；`--exit-code 1` 表示「发现任何匹配的安全问题」时退出 1（不是执行失败）。
- `--severity HIGH,CRITICAL` 过滤展示/触发阈值；CI 必须同时考虑阈值和 exit code。
- `--ignore-unfixed` 只显示已修复漏洞；它不会让漏洞消失，也不等于风险接受。
- `--skip-files`/`--skip-dirs` 控制扫描范围（支持 glob，`scan.skip-files`/`scan.skip-dirs` 可写 config）；不要跳过整个依赖锁文件/生产目录。
- 结果过滤/抑制（`.trivyignore`/`.trivyignore.yaml`/VEX）属于风险接受，需 owner/证据/到期，见 `triage-and-remediation.md`。

示例安全命令：

```bash
trivy fs --scanners vuln,secret,misconfig \
  --severity HIGH,CRITICAL --exit-code 1 \
  --disable-telemetry --skip-version-check \
  --format sarif --output artifacts/security/trivy.sarif .
```

（`artifacts/security/` 需先创建/在 .gitignore 中；报告可能含内部路径/包名，按数据策略处理。）

## 4. 报告

- `--format table` 默认；`--format json` 适合自动化；`--format sarif`（SARIF 2.1.0）适合 GitHub/SonarQube 等；`-o/--output` 写文件。
- `--list-all-pkgs`（按需）输出全部包；SBOM：`trivy fs --format cyclonedx -o sbom.cdx.json .` 或 `--format spdx-json`。默认 cyclonedx 不包含漏洞；要 BOV 需显式 `--scanners vuln`。
- `trivy convert` 可在 JSON/table/CycloneDX 等格式间转换。
- 报告是敏感数据：可能含包名/路径/镜像/密钥位置；不提交生产报告到公共仓库。

## 5. 数据库与网络

- Trivy 首次漏洞/检查扫描会下载/更新 DB（漏洞库、Java DB、Checks Bundle）；常规需要网络。
- `--skip-db-update` / `--skip-java-db-update` / `--skip-check-update` 仅在 DB 已准备且确认新鲜时用；记录 DB 日期。
- `--db-repository` / `--java-db-repository` / `--checks-bundle-repository` 指向内部镜像；会覆盖默认仓库列表（要保留默认需显式加入）。
- `--offline-scan` 只避免外部 API（如 Maven 依赖识别），**不等于完全离线**；真正 air-gap 需预置 DB/checks/registry，参见官方 air-gap 文档。
- 默认会检查更新（`check.trivy.dev`）并收集匿名 telemetry；安全/隐私敏感环境加 `--skip-version-check --disable-telemetry`。禁用 telemetry 不会自动禁用版本检查，需两个 flag。
- 缓存：`--cache-dir` 指定目录；`trivy clean --scan-cache` 清扫描缓存；并发本地缓存（BoltDB）有锁限制，CI 可考虑 memory backend/隔离 cache。不要把缓存当永远新鲜。

## 6. 许可证

- `trivy image --scanners license --severity UNKNOWN,HIGH,CRITICAL alpine:3.15`
- `--license-full` 扩展扫描源码/文档/许可证文件（昂贵）；普通许可证扫描关注包许可证，默认按包管理器覆盖。
- 分类来自 Google License Classification；UNKNOWN 需人工查；不是法律意见。
