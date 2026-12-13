# Python 安全与运维

## 1. P0 安全红线

- 禁 `eval`/`exec` 处理用户输入；需要表达式解析用 `ast.literal_eval`/专用解析器。
- 禁不可信来源 `pickle.load(s)`；跨信任边界用 JSON/MessagePack/Protobuf。
- YAML 用 `yaml.safe_load`；不用 `yaml.load` 无 Loader。
- `subprocess` 用列表参数 + `shell=False`；不用 `os.system`/`shell=True` 拼用户输入。
- HTTP 不 `verify=False`；不关闭 TLS 校验；不忽略证书错误。
- 密钥/密码/token 不硬编码；用环境变量/密钥管理；`.env` 不进仓库。
- SQL 用参数化/ORM；不 f-string 拼 SQL；排序/表名白名单。
- 路径用 `Path.resolve()` + 允许根目录校验，防 `../` 穿越。
- 不 `assert` 做安全校验（`-O` 会移除）；用显式异常。
- 不把用户输入当模块/属性名 `getattr`/`importlib`；需要映射用白名单。

## 2. 输入与序列化

- JSON/YAML/CSV 输入有 schema/大小/深度限制；拒绝超大 payload。
- 反序列化不构造任意类；`json.loads` 默认安全，但仍校验字段/类型。
- 上传文件校验类型/大小/文件名；存储到受控目录；不执行上传内容。
- 模板（Jinja2）自动转义；不用 `|safe` 处理用户内容；HTML 消毒。
- 正则注意 ReDoS：限制长度/复杂度，必要时用 RE2 类方案。
- XML 用 defusedxml 或禁用外部实体（按项目）。

## 3. 认证 / 授权 / 会话

- 密码用 Argon2id/bcrypt（按项目）；不 SHA256/MD5 存密码。
- 会话/令牌服务端可撤销；cookie `HttpOnly`/`Secure`/`SameSite`。
- 权限在服务端每个入口校验；不信任客户端 role/tenant_id。
- CSRF 按框架；API token 不放在 URL/日志。
- 登录限流/锁定/审计；错误不泄露用户是否存在。

## 4. 依赖与供应链

- 锁文件提交；CI 用锁文件；不 `pip install` 无版本上限的生产依赖。
- `pip-audit`/`uv audit`/项目工具进 CI；CVE 有处置记录，不永久忽略。
- 新增依赖看维护状态/许可/下载量/编译需求；避免同名抢注。
- 私有源/令牌不进 `pyproject`/pip 配置明文；用凭证助手/CI secret。
- 构建隔离；不在 setup.py 执行网络/任意代码。

## 5. 日志与可观测性

- 结构化日志（JSON/键值）；含 timestamp/level/logger/request_id/trace_id。
- 不记录密码/token/cookie/完整身份证/银行卡；敏感字段脱敏。
- 异常用 `logger.exception` 保留 traceback；不 `print` 到生产 stdout。
- 指标/追踪按项目；关键路径有延迟/错误率/队列深度。
- 健康检查区分 liveness/readiness；不泄露版本/内部细节。

## 6. 容器 / 部署 / 发布

- 多阶段构建；非 root 用户；固定基础镜像版本/摘要策略。
- 只复制必要文件；不把 `.git`/测试/密钥/缓存打进镜像。
- `PYTHONDONTWRITEBYTECODE=1`、`PYTHONUNBUFFERED=1`；信号处理优雅关闭。
- 配置通过环境/挂载；不烘焙生产密钥。
- 迁移在发布流程中显式执行；有备份/回滚。
- 发布说明：版本、迁移、配置、已知风险、回滚命令。

## 7. 检查

- [ ] 无 P0 红线；输入/反序列化/子进程/路径安全。
- [ ] 认证/授权/会话/cookie 正确；权限服务端校验。
- [ ] 依赖锁定/审计；无明文密钥。
- [ ] 日志脱敏、结构化、可追踪。
- [ ] 容器非 root/最小文件/优雅关闭。
- [ ] 迁移/发布/回滚可执行。
