# Python 项目结构与打包

> 版本以项目 `requires-python` 与打包工具为准；不硬绑 uv/Poetry/Hatch。

## 1. 推荐结构

```text
project/
├── pyproject.toml
├── README.md
├── LICENSE
├── .gitignore
├── .env.example
├── src/<package>/
│   ├── __init__.py
│   ├── __main__.py
│   ├── config.py
│   ├── domain/
│   ├── services/
│   ├── adapters/
│   └── cli.py
├── tests/
│   ├── conftest.py
│   ├── unit/
│   └── integration/
├── scripts/
└── docs/
```

- 库/应用都用 `src` 布局，避免“当前目录恰好能 import”的假通过。
- 包名小写、短、无连字符；模块名不与标准库冲突。
- `domain` 不 import 框架/DB/HTTP；`services` 编排用例；`adapters` 实现外部边界。
- `__init__.py` 不做重活；需要导出就显式 `__all__`。
- 测试镜像源码；`tests/conftest.py` 只放共享 fixture。

## 2. pyproject.toml

```toml
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "my-package"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["httpx>=0.27"]

[project.optional-dependencies]
dev = ["pytest", "ruff", "mypy", "pip-audit"]

[project.scripts]
my-cli = "my_package.cli:main"

[tool.ruff]
line-length = 100
target-version = "py311"

[tool.mypy]
python_version = "3.11"
strict = true

[tool.pytest.ini_options]
testpaths = ["tests"]
addopts = "-ra"
markers = ["integration: needs external services"]
```

- 构建后端按项目已有；不要为了“新”换后端。
- 版本单一来源：`__version__` 或 `importlib.metadata`，不要三处手写。
- 依赖有上下界/理由；锁文件提交；库的运行时依赖尽量少。
- `requires-python` 是所有语法/类型决策的依据。
- CLI entry point 指向 `main()`，`__main__.py` 调它。

## 3. 依赖与虚拟环境

- uv：`uv sync`/`uv run`/`uv lock`；Poetry：`poetry install`/`lock`；pip-tools：`pip-compile`；按项目。
- 不在仓库提交 `.venv/`；不把全局 site-packages 当运行环境。
- 开发/测试/文档依赖用 optional groups，不塞运行时。
- 新增依赖前说明：维护状态、许可、体积/编译需求、替代方案。
- CI 与本地用同一锁文件/解析策略；不手工改锁文件。

## 4. 配置与环境

- `.env.example` 列键名/说明，不放真实值；`.env` 进 `.gitignore`。
- 配置用 pydantic-settings / dataclass + `os.environ`；启动时校验类型/必填/范围。
- 配置对象不可变；不要在模块 import 时读环境并连接外部。
- 本地/测试/生产环境分离；默认值安全（不默认生产 DB/关闭鉴权）。

## 5. 打包与发布

```bash
python -m build
python -m pip install dist/*.whl
python -m pytest
```

- 检查 wheel 内容：只包含包/必要数据，不夹带测试/密钥/缓存。
- 安装到干净虚拟环境验证 import/CLI。
- 版本遵循 SemVer；破坏性变更写迁移说明。
- PyPI 发布用 API token/Trusted Publishing；不把 token 写进仓库。
- Docker：多阶段、非 root、`PYTHONDONTWRITEBYTECODE=1`/`PYTHONUNBUFFERED=1`、只复制必要文件、健康检查。

## 6. 检查

- [ ] `src` 布局；import 不依赖当前目录。
- [ ] `pyproject` 有 `requires-python`、依赖分组、工具配置。
- [ ] 版本单一来源；构建/安装/CLI 可运行。
- [ ] 配置启动时校验；密钥不在仓库。
- [ ] 锁文件提交；CI 用锁文件。
- [ ] wheel 不含测试/密钥/缓存。
