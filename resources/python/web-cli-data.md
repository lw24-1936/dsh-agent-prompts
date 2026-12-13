# Python Web / CLI / 数据任务

> 框架按项目：FastAPI / Django / Flask、SQLAlchemy / Django ORM、argparse / Typer / Click、pandas / Polars。不要默认引入某框架。

## 1. Web API

- 请求/响应 schema 与 ORM 模型分离；schema 做校验/序列化。
- 路由薄：解析/校验 → service/use-case → 返回；业务规则在 service/domain。
- 错误统一映射：4xx 输入/权限，5xx 未预期；生产不返回堆栈/SQL。
- 事务在 service/use-case 边界；不要把长事务包住外部 HTTP/队列。
- 分页有上限/稳定排序；写接口考虑幂等/并发/重复提交。
- 依赖注入/配置显式；不在请求里 new DB/HTTP 客户端。
- 鉴权/权限在服务端；不信任客户端 role/price/id。
- OpenAPI/文档与实现同步；破坏性变更写迁移。

## 2. 数据库 / ORM

- SQLAlchemy 2.x 用 `select()`/Session 上下文；Django ORM 用 `select_related`/`prefetch_related` 防 N+1。
- 迁移用 Alembic/Django migrations；生产不用 `create_all` 代替迁移。
- 事务边界明确；失败回滚；不吞 `IntegrityError`。
- 查询只取需要列；大结果分页/流式；避免在循环里查询。
- 连接池/超时显式；连接必须关闭。
- 测试用真实 DB/容器，不用 SQLite 冒充生产特性（除非项目明确）。

## 3. CLI

- 入口 `main() -> int`，`__main__.py` 调 `raise SystemExit(main())`。
- argparse/Typer/Click 按项目；子命令/帮助/版本清晰。
- 退出码：0 成功，1 业务失败，2 用法错误（按项目约定）。
- 错误到 stderr；正常数据到 stdout；支持 `--json` 时保持机器可读。
- 不在 import 时执行；不在库代码 `print`。
- 长任务有进度/日志/中断处理；支持 dry-run（适用时）。

## 4. 数据 / ETL

- 输入/输出路径、编码、schema、分隔符显式；不靠当前目录。
- 幂等/可重跑；输出先写临时文件再原子替换。
- 大数据用生成器/分块/列式；不一次性 `read_csv` 进内存。
- 记录输入行数/输出行数/丢弃行/校验和；失败可定位。
- 时间/时区/金额精度统一；空值/重复/异常 schema 有策略。
- 随机/采样固定 seed；notebook 只做探索，生产逻辑进模块 + 测试。
- pandas 避免 `SettingWithCopyWarning`/链式赋值；Polars 按项目。
- 数据文件不提交大二进制；用 DVC/对象存储/样本 fixture（按项目）。

## 5. 任务/队列

- Celery/RQ/Dramatiq/arq 按项目；任务参数可序列化、幂等、有超时。
- 重试只对可重试错误；退避 + 最大次数；死信/告警。
- 不把请求对象/DB session 传进任务；任务自己建资源。
- 优雅关闭；任务可取消/可观测。

## 6. 检查

- [ ] Web 路由薄、schema/ORM 分离、错误映射统一。
- [ ] 事务/连接/分页/鉴权正确；无 N+1。
- [ ] CLI 入口/退出码/输出/stderr 正确。
- [ ] 数据任务幂等、可重跑、有计数/校验。
- [ ] 任务队列幂等/重试/超时/关闭明确。
