# Python 工程实践

> **加载场景**：新建/修改/review Python 项目；设计包结构、pyproject、类型、异常/日志、asyncio/并发、CLI/Web/数据任务；补 pytest、打包、CI、安全加固；排查导入/依赖/异步/性能问题时。
>
> **版本原则**：以项目 `pyproject.toml` 的 `requires-python`、锁文件和现有工具为准。`match`（3.10+）、`TaskGroup`/`ExceptionGroup`/`tomllib`（3.11+）、PEP 695 `type`（3.12+）等按项目版本条件使用；不要求升级，不凭记忆写版本。

## 一、先读项目，再落代码

按顺序读：`pyproject.toml`、锁文件（uv.lock/poetry.lock/requirements*.txt）、`src/` 或包目录、`tests/`、`ruff`/`mypy`/`pytest` 配置、CI、`Dockerfile`、迁移脚本。

判断：

- 打包/依赖管理用 uv、Poetry、Hatch、Pipenv 还是 pip-tools？跟随项目，不引入第二套。
- 是库/CLI、Web API、数据/ETL、还是脚本集合？这决定入口、测试与部署方式。
- 类型检查是 mypy 还是 pyright？严格度如何？没有就按项目条件补，不盲目 `--strict` 全仓库。
- 异步框架、ORM、迁移、配置、日志是否已有统一方案？优先复用。
- 目标 Python 版本是什么？低于 3.10 时不要写 `match`/`X | Y` 类型语法。

## 二、项目结构

推荐 `src` 布局（库/应用都适用）：

```text
pyproject.toml
README.md
src/<package>/
  __init__.py
  __main__.py          # CLI 入口（可选）
  domain/              # 纯业务：模型/规则/异常
  services/            # 用例编排
  adapters/            # DB/HTTP/队列/第三方
  config.py
tests/
  unit/
  integration/
scripts/
```

- 按业务能力/功能切片，不按 `models/views/utils` 全局平铺；依赖方向：adapters → services → domain，domain 不 import 框架/DB。
- 不为简单脚本强上 DDD；复杂度值得才拆 domain/service/adapter。
- `__init__.py` 只做导出/版本，不在 import 时连 DB/发网络/读环境密钥。
- 配置集中在 `config.py`（pydantic-settings / dataclass / os.environ 按项目）；启动时校验，缺失即失败。
- 禁止 `sys.path.append`/隐式相对导入；用包安装/`PYTHONPATH`/项目工具解决。
- 测试目录镜像源码结构；集成测试与单元测试分开 marker。

详细：`python/project-layout.md`。

## 三、类型与风格

- 格式化/lint 用项目已有 Ruff/Black/Flake8；不混用多套。Ruff 默认行宽以配置为准（常见 88/100）。
- 公共函数/方法/模块级变量加类型；内部短函数可推断。避免 `Any` 蔓延；必须用时限定边界并注释原因。
- 用内置泛型 `list[str]`/`dict[str, int]`、`X | None`（3.10+）；旧版本用 `Optional`/`List`。
- 数据载体优先 `@dataclass(frozen=True, slots=True)`、`TypedDict`、`NamedTuple`、`Enum`；行为与数据分开。
- 接口用 `Protocol`（结构化）或 ABC（显式继承）；不要为每个类造 ABC。
- `Literal`/`TypeGuard`/`@overload` 用于收窄；不要用 `# type: ignore` 掩盖错误，必要时写 `# type: ignore[code]` + 原因。
- 可变默认值禁止 `def f(x=[])`；用 `None` + 内部创建。
- 路径用 `pathlib.Path`；编码显式 `encoding="utf-8"`；时间用 timezone-aware `datetime`。
- 字符串拼接/日志用参数化，不用 `%`/f-string 拼 SQL/命令。

详细：`python/typing-and-style.md`。

## 四、异常、日志、边界

- 自定义异常继承项目基类（如 `AppError`），携带稳定 `code`/上下文；不要到处 `raise Exception("...")`。
- 捕获具体异常；`except Exception` 只在边界（任务/请求/CLI 顶层）记录并转换；禁止 `except: pass`。
- 重新抛出用 `raise ... from e` 保留 cause；不要吞掉 traceback。
- 库代码不 `print`；用 `logging.getLogger(__name__)`，应用层统一配置；敏感字段脱敏。
- 日志带 request_id/trace_id/user_id（按项目）；错误日志含操作、输入摘要、异常；不记录密码/token/完整身份证。
- 资源用 `with`/`async with`；文件/连接/锁必须释放；超时/重试/幂等明确。
- 输入边界：空值、超长、编码、时区、金额精度、分页上限、路径穿越。

## 五、异步与并发

- I/O 密集优先 asyncio；CPU 密集用多进程/原生扩展，不用 async 假装并行。
- 不在 async 函数里做阻塞 I/O/`time.sleep`/重计算；用 `asyncio.to_thread` 或专用线程池，并说明边界。
- 并发任务用 `asyncio.TaskGroup`（3.11+）或 `gather`；处理取消/超时/部分失败，不留下孤儿任务。
- 共享可变状态加锁/队列/不可变数据；避免全局单例缓存无上限。
- 线程池/进程池有界；队列有背压；关闭时优雅停止。
- 重试只对幂等操作；指数退避 + jitter；区分可重试/不可重试。
- 数据库/HTTP 客户端连接池大小与超时显式配置；不要在请求里创建客户端。

## 六、测试

- pytest；`tests/unit` 纯逻辑，`tests/integration` 才碰 DB/网络/文件系统/容器。
- fixture 管资源，`yield` 清理；`tmp_path` 管临时文件；`monkeypatch` 管环境/函数替换。
- `@pytest.mark.parametrize` 覆盖边界；异常用 `pytest.raises(..., match=...)`。
- 异步测试用项目已有 `pytest-asyncio`/anyio 配置；不要手写 event loop。
- 单元测试不依赖真实网络/生产 DB；集成测试用 testcontainers/临时实例，CI 真跑，不静默 skip。
- 覆盖率看关键路径，不追求数字；新增 bug 先写失败测试。
- 属性测试（Hypothesis）用于解析/序列化/边界，按项目条件引入。
- 不删断言、不 `skip`、不为绿改测试；测试通过不等于已上线。

详细：`python/testing-and-quality.md`。

## 七、Web / CLI / 数据任务

- **Web**：FastAPI/Django/Flask 按项目；请求/响应 schema 与 ORM 模型分离；校验在边界；错误统一映射；事务在 service/use-case。
- **DB**：SQLAlchemy 2.x / Django ORM 按项目；迁移用 Alembic/Django migrations；生产不用 `create_all` 代替迁移；避免 N+1。
- **CLI**：`argparse`/Typer/Click 按项目；`__main__.py` 可运行；退出码 0/非 0 明确；错误到 stderr；不在 import 时执行。
- **数据/ETL**：输入输出路径/编码/schema 显式；幂等/可重跑；大数据用生成器/分块；记录行数/校验和；随机种子固定；notebook 不替代可测试模块。
- **任务队列**：Celery/RQ/Dramatiq/arq 按项目；任务幂等、可重试、有超时；不要在任务里持有请求上下文。

详细：`python/web-cli-data.md`。

## 八、打包、安全、交付

- `pyproject.toml` 用 PEP 621 `[project]`；构建后端按项目（hatchling/setuptools/uv_build）；版本单一来源。
- 依赖分组：运行时/开发/测试/文档；锁文件提交；不在库的运行时依赖里放测试工具。
- 构建 `python -m build` 产 wheel/sdist；安装到干净环境验证；CLI entry point 可运行。
- 安全：禁 `eval`/`exec` 处理不可信输入；`pickle` 只用于可信数据；YAML 用 `safe_load`；`subprocess` 用列表参数、`shell=False`；`requests` 不 `verify=False`；密钥走环境/密钥管理。
- 依赖审计（pip-audit/uv audit/项目工具）进 CI；不盲目忽略 CVE。
- Docker：多阶段、非 root、固定基础镜像摘要/版本策略、只复制必要文件、健康检查。
- CI：lint/format check/type/test/build/audit 矩阵；缓存依赖但不缓存密钥。
- 日志/指标/追踪按项目；错误有上下文；发布说明写清迁移/配置/回滚。

详细：`python/security-and-ops.md`；反模式：`python/anti-patterns.md`。

## 九、P0 红线

- 禁 `eval`/`exec` 处理用户输入。
- 禁不可信来源 `pickle.load(s)`/`yaml.load`（无 SafeLoader）。
- 禁 `subprocess` `shell=True`/`os.system` 拼用户输入。
- 禁 `verify=False`/关闭 TLS 校验。
- 禁硬编码密码/token/私钥。
- 禁裸 `except:`/`except Exception: pass` 吞错。
- 禁可变默认参数导致跨调用污染。
- 禁在库 import 时执行网络/DB/文件写入等副作用。

## 十、自检

- [ ] `requires-python` 与项目工具已读；没有使用高于目标版本的语法。
- [ ] 结构/依赖方向清楚；没有循环依赖/import 副作用。
- [ ] 公共接口有类型；Ruff/格式化/类型检查通过。
- [ ] 异常/日志/超时/重试/资源释放明确；无吞错/敏感日志。
- [ ] async 无阻塞调用；并发有界、可取消、可关闭。
- [ ] 单元/集成测试分层；新增逻辑有测试；CI 真跑。
- [ ] CLI/Web/数据入口可运行；配置/密钥/迁移有说明。
- [ ] 构建/安装/审计通过；Docker/发布/回滚可执行。
- [ ] 没有 P0 红线；依赖/许可/安全风险已记录。
