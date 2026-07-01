# DEC-0002 Git workflow

## 决策

后续业务开发默认采用 `codex/<openspec-change-id>` 分支开发，通过 PR 合并到远端 `master`。AI 工具不得未经确认直接合并远端 `master` 或执行破坏性 Git 操作。

## 理由

1. `master` 需要保持可运行、可演示、可回滚。
2. AI 工具参与开发时必须降低误提交和误合并风险。
3. 分支名与 OpenSpec change 对齐可以提升审查和追溯效率。
4. PR 模板可以把需求、规格、测试、风险统一纳入审查。

## 影响

1. 当前 Foundation MVP 建议先通过独立分支和 PR 合并为基线。
2. 后续规则增强和业务开发都应从 `master` 拉取最新基线后创建新分支。
3. 自动化 guard 和 CI 可作为后续 change 单独实现。
