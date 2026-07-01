# REQ-0002 Git workflow governance

## 目标

固化 `nobody-base-work` 的 Git 操作流程，使后续 AI 参与业务开发时遵循分支开发、PR 审查、测试验证和追溯记录。

## 功能需求

1. 明确 `master` 是稳定基线。
2. 明确默认不直接在 `master` 开发。
3. 明确 AI 工具默认使用 `codex/` 分支前缀。
4. 明确提交前检查 diff、状态、测试和敏感文件。
5. 明确 PR 内容要求。
6. 明确未经确认不得合并远端 `master`。
7. 明确禁止默认执行破坏性 Git 命令。

## 验收口径

1. `AGENTS.md` 包含 Git 工作流规则。
2. `docs/git-workflow.md` 存在并可直接执行。
3. `.github/pull_request_template.md` 存在。
4. OpenSpec change 和 traceability 已更新。
