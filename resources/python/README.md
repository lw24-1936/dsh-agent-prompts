# Python 工程资源

> 按需查阅；版本以项目 `pyproject.toml` / `requires-python` / 锁文件为准。

| 文件 | 内容 | 何时读 |
|---|---|---|
| `project-layout.md` | src 布局、pyproject、依赖/锁、配置、打包/发布 | 新建项目/整理结构 |
| `typing-and-style.md` | Ruff、类型注解、数据模型、命名/风格 | 写/改代码、配 lint/type |
| `testing-and-quality.md` | pytest 分层、fixture、异步/集成、覆盖率、CI | 补测试/配门禁 |
| `web-cli-data.md` | FastAPI/Django/Flask、SQLAlchemy/Alembic、CLI、ETL、队列 | 做 API/CLI/数据任务 |
| `security-and-ops.md` | P0 安全、输入/反序列化、认证、依赖审计、日志、Docker/发布 | 安全/上线前 |
| `anti-patterns.md` | 结构/类型/异常/异步/测试/Web/数据/安全反模式 | 自查/review |
| `SOURCES.md` | 官方文档与工具链接 | 查依据 |

## 三条底线

1. **版本跟随项目**：不把 3.12/3.13 语法写进 3.10 项目；`requires-python` 是硬约束。
2. **测试真实**：单元测试不碰生产；集成测试 CI 真跑；不删断言、不跳过、不为绿改测试。
3. **不信任输入**：不用 `eval`/`exec`/不可信 `pickle`；`subprocess` 不用 `shell=True`；密钥不进代码。

## 官方入口

- [Python 文档](https://docs.python.org/3/)
- [Python Packaging User Guide](https://packaging.python.org/)
- [Ruff](https://docs.astral.sh/ruff/)
- [mypy](https://mypy.readthedocs.io/)
- [pytest](https://docs.pytest.org/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [SQLAlchemy](https://docs.sqlalchemy.org/)
- [pip-audit](https://pypi.org/project/pip-audit/)

具体 API/版本支持以对应官方文档为准。
