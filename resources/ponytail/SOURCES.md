# 来源与归属

- 上游仓库：https://github.com/DietrichGebert/ponytail
- 许可：MIT（见上游 LICENSE；Copyright Dietrich Gebert / contributors，按上游文件）。
- 审查 commit：`c01848810e995f356b91dfcf5d1d24fa8c5dda67`（2026-12-14）。
- 学习范围：README、AGENTS.md、skills/ponytail、ponytail-review、ponytail-audit、ponytail-debt、ponytail-gain、ponytail-help、ponytail-task-to-pr、benchmarks/README、docs/agent-portability。
- 改写：DSH `ponytail` 入口与资源均为中文重写/适配；未复制 hooks/band、宿主插件清单、commands TOML、benchmark 脚本、图片/素材。
- 未集成：Claude Code/Codex/Cursor 等 band/hooks/mode 持久化、npm 发布、自动评分板（`ponytail-gain` 基准数据只用于审查，不作为本插件收益承诺）。
- `ponytail-task-to-pr` 的 GitHub/`gh`/推送/评论流程被改写为需要明确授权的 DSH 流程；自动循环上限 10 轮，禁止自动合并。
- 审查记录：`docs/PONYTAIL-REVIEW.md`。
