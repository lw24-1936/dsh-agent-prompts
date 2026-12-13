# Python 反模式

## 1. 结构

- 把代码全放根目录/一个 `main.py`；没有包边界、无法测试/安装。
- 用 `sys.path.append` 修 import；掩盖打包问题。
- `__init__.py` 里连 DB/发网络/读密钥；import 即副作用。
- 循环 import；用 `# noqa`/延迟 import 掩盖设计问题。
- 按 `models/views/utils` 全局平铺，业务散落。

## 2. 类型/风格

- 公共函数无类型；`Any` 满天飞。
- 裸 `# type: ignore`；类型检查成摆设。
- `def f(x=[])` 可变默认参数；跨调用污染。
- 用 `assert` 做业务/安全校验；`-O` 会移除。
- 金额用 float；时间 naive；编码靠默认；路径字符串拼接。

## 3. 异常/日志

- `except:` / `except Exception: pass` 吞错。
- 捕获后不记录/不重抛/不转换；traceback 丢失。
- 到处 `raise Exception("xxx")`；没有错误码/上下文。
- 用 `print` 当日志；日志打密码/token/完整个人信息。
- 失败只返回 `None`，调用方无从区分“空”和“错”。

## 4. 异步/并发

- async 函数里 `requests`/`time.sleep`/重计算，阻塞 event loop。
- `asyncio.create_task` 后不保存/不取消；孤儿任务。
- 无超时/无背压/无界队列；内存涨。
- CPU 密集用 asyncio 假装并行。
- 共享可变全局/单例缓存无锁无上限。
- 重试非幂等操作；无 jitter 的紧密重试。

## 5. 测试

- 单元测试连真实网络/生产 DB；慢且不稳定。
- 只测 happy path；异常/边界/并发没测。
- 删断言/跳过测试/改测试迁就实现。
- 测试依赖顺序/共享状态；fixture 不清理。
- 用 mock 断言实现细节，不测行为。

## 6. Web/DB

- 路由里写业务/事务/ORM 查询；Controller 巨函数。
- 返回 ORM 对象/泄露内部字段；schema 与模型不分。
- 循环查询 N+1；无分页/无上限。
- 生产 `create_all` 代替迁移；迁移不可回滚。
- SQL f-string 拼接/排序字段来自用户。
- 信任客户端 role/tenant/price。

## 7. 数据/CLI

- 数据任务不可重跑/非幂等；输出半成品。
- 一次性读大文件进内存；无 schema/编码/时区约定。
- notebook 逻辑直接上生产，没有模块/测试。
- CLI 退出码永远 0；错误打到 stdout；import 时执行。
- 随机/采样无 seed；结果不可复现。

## 8. 安全/交付

- `eval`/`exec`/不可信 `pickle`/`yaml.load`。
- `subprocess shell=True` 拼用户输入；`os.system`。
- `verify=False`；硬编码密钥；`.env` 提交。
- 依赖无锁/不审计；CI 不跑构建/安装。
- Docker 以 root 运行、复制全仓库、烘焙密钥。
- 发布无迁移/回滚说明；测试通过就说已上线。
