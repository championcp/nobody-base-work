# Design: Git Workflow Governance

## 设计结论

Git 流程以文档规则和 PR 模板先固化，后续再通过 guard 脚本和 CI 进一步自动化阻断。

## 流程

```text
requirements / openspec
  -> codex/<change-id> branch
  -> implementation
  -> local verification
  -> commit
  -> push branch
  -> PR to master
  -> review / checks
  -> merge after approval
```

## 分支策略

- `master`：远端稳定基线。
- `codex/<change-id>`：AI 工具默认开发分支。
- 其他分支前缀仅在用户明确要求时使用。

## 提交策略

提交必须小步、聚焦、可审查。提交前必须检查 diff、测试结果和敏感文件。

## PR 策略

PR 必须包含：

1. 关联需求与 OpenSpec。
2. 变更内容。
3. 接口、配置、数据库影响。
4. 验证结果。
5. 风险和未完成事项。
6. AI 协作检查。

## 安全边界

AI 工具不得默认执行破坏性 Git 命令，不得强推，不得未经确认合并远端 `master`。
