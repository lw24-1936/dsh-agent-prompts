# Python 类型与风格

> 工具以项目 `pyproject.toml` 为准；典型组合 Ruff + mypy/pyright + pytest。

## 1. 格式化与 lint

- Ruff 可同时 format/lint；不要同时跑 Black + Ruff format 互相打架。
- 行宽/目标版本从配置读；`target-version` 与 `requires-python` 一致。
- 规则集按项目；新增规则先修到通过，或逐条记录豁免，不全局关闭。
- import 排序交给 Ruff/isort；不手写长 import 块。
- 不在代码里用 `# noqa` 掩盖一堆问题；必要时写 `# noqa: CODE` + 原因。

## 2. 类型注解

```python
from __future__ import annotations

from collections.abc import Iterable, Sequence
from dataclasses import dataclass
from typing import Protocol, TypedDict

@dataclass(frozen=True, slots=True)
class User:
    id: int
    name: str

class UserRepo(Protocol):
    def get(self, user_id: int) -> User | None: ...

def names(users: Iterable[User]) -> list[str]:
    return [u.name for u in users]
```

- 公共 API 必须有参数/返回类型；内部短函数可推断。
- 用 `collections.abc` 的 `Iterable`/`Sequence`/`Mapping` 做输入，返回具体类型。
- `Protocol` 做结构化接口；ABC 只在需要显式继承/共享实现时用。
- `TypedDict` 表示外部 JSON/配置；`dataclass` 表示内部数据；不要混用。
- `Enum` 表示有限状态；字符串枚举继承 `str, Enum` 时注意序列化。
- `Literal`/`TypeGuard`/`@overload` 收窄；`Any` 只出现在边界并注释。
- 旧版本 Python 用 `Optional`/`List`/`Dict`；不要写不支持的 `X | Y`。
- `# type: ignore[code]` 必须限定 code + 原因；不要裸 ignore。
- 变异/不可变：默认 `frozen=True`；需要修改时明确。

## 3. 数据与模型

- 不用可变默认参数：`def f(items: list[str] | None = None)`。
- 金额用 `Decimal`，不用 float；时间用 timezone-aware datetime。
- 路径用 `Path`；编码显式 `encoding="utf-8"`；换行/CSV 用 `newline=""`。
- 序列化/反序列化有 schema（Pydantic/dataclass/TypedDict）；不 hand-parse 大 JSON。
- ID/枚举/状态用明确类型，不用裸 str/int 满天飞。

## 4. 代码风格

- 函数短、单一职责；嵌套 ≤3 层；早返回代替深 else。
- 命名：`snake_case` 函数/变量，`PascalCase` 类，`UPPER_SNAKE` 常量，`_private` 内部。
- 不用 `from module import *`；不用通配符导出。
- 异常/日志/资源见主技能；风格不覆盖正确性。
- 注释解释“为什么”，不重复代码；公共函数 docstring 写参数/返回/异常（项目风格）。
- 测试命名 `test_<behavior>_<condition>`；fixture 名语义化。

## 5. 类型检查落地

- 新项目可 `strict = true`；存量项目先 `disallow_untyped_defs` 等渐进，不一次性全红。
- 第三方无 stub 时用 `types-*` 包或局部 `Protocol` 包装；不 `ignore_missing_imports` 全开。
- CI 跑 `ruff check`、`ruff format --check`、`mypy`/`pyright`、`pytest`；本地 pre-commit 可选。
- 类型错误不靠 `cast` 糊；必要时在边界 `cast` + 校验。

## 6. 检查

- [ ] 格式化/lint/类型检查配置与 `requires-python` 一致。
- [ ] 公共接口有类型；无裸 `Any`/裸 ignore。
- [ ] 无可变默认参数；金额/时间/路径/编码正确。
- [ ] import 无副作用；无通配符导入。
- [ ] CI 跑 lint/format/type/test。
