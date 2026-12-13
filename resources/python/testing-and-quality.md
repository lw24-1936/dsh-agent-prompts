# Python 测试与质量

> 测试框架以项目为准；典型 pytest + pytest-cov + pytest-asyncio/anyio。

## 1. 分层

```text
tests/
  conftest.py
  unit/          纯逻辑，无网络/DB/真实文件系统
  integration/   真实 DB/HTTP/队列/容器，带 marker
  e2e/           关键用户路径（按项目）
```

- 单元测试快、确定；集成测试可重复、CI 真跑。
- 不把集成测试伪装成单元测试；不在单元测试里连生产/共享环境。
- 新增 bug 先写失败测试，再修。
- 不删断言/不 skip/不为绿改测试。

## 2. pytest 基础

```python
import pytest

@pytest.mark.parametrize(("raw", "expected"), [("1", 1), (" 2 ", 2)])
def test_parse_int(raw: str, expected: int) -> None:
    assert parse_int(raw) == expected

def test_rejects_empty() -> None:
    with pytest.raises(ValueError, match="empty"):
        parse_int("")
```

- `conftest.py` 放共享 fixture；fixture 用 `yield` 清理。
- `tmp_path` 写临时文件；`monkeypatch` 改环境/属性；`capsys` 查输出。
- 异常测试用 `pytest.raises(..., match=...)`，不只看类型。
- 参数化覆盖边界/空/超长/编码/时区；不要复制 20 个测试函数。
- 异步测试用 `pytest-asyncio`/`anyio` 的既有配置；不手写 event loop。
- 时间/随机/网络要可控：注入 clock/seed/fake client。

## 3. fixture 与隔离

- 数据库：每个测试事务回滚或独立 schema；不共享可变全局状态。
- HTTP：用 respx/httpx MockTransport/responses 等（按项目）；不打真实外网。
- 文件：`tmp_path`；不写仓库根目录。
- 环境变量：`monkeypatch.setenv`；测试后自动恢复。
- 容器：testcontainers 或项目 compose；CI 真跑，不静默 skip。
- 测试顺序无关；不依赖上一个测试的残留。

## 4. 覆盖率与属性测试

- 覆盖率看关键路径/分支，不追 100%；新增逻辑应有覆盖。
- `pytest --cov=<package> --cov-report=term-missing`；CI 可设阈值，但不为数字写无意义断言。
- Hypothesis 适合解析/序列化/边界；固定 `derandomize`/seed 便于复现。
- 性能测试单独 marker，不进普通单测；基准用 pytest-benchmark（按项目）。

## 5. CI 质量门禁

```bash
ruff format --check .
ruff check .
mypy src
pytest -m "not integration"
pytest -m integration
python -m build
pip-audit
```

- 命令按项目；没有的工具不硬加。
- 矩阵覆盖目标 Python 版本/OS（库尤其）。
- 缓存依赖，不缓存密钥；失败保留日志/报告。
- 构建产物安装到干净环境再跑 smoke。

## 6. 检查

- [ ] 单元/集成分层；单元不碰网络/生产 DB。
- [ ] 新增逻辑有测试；异常/边界有覆盖。
- [ ] fixture 清理；测试顺序无关；时间/随机可控。
- [ ] CI 跑 lint/format/type/test/build/audit。
- [ ] 没有删断言/跳过测试/伪造通过。
