# Git Workflow

## 结论

`nobody-base-work` 的 Git 流程默认采用分支开发、PR 审查、合并到 `master` 的方式。AI 工具不得直接把本地改动推送或合并到远端 `master`，除非用户明确授权。

当前 Foundation MVP 应先作为基线提交到独立分支，通过 PR 合并到远端 `master`。后续业务开发和规则固化都应在该基线之上继续创建新的 OpenSpec change 和分支。

## 分支规则

1. `master` 是远端稳定基线分支。
2. 禁止默认直接在 `master` 上开发。
3. AI 工具创建分支默认使用 `codex/` 前缀。
4. 分支名优先与 OpenSpec change id 对齐。

示例：

```bash
git switch master
git pull --ff-only
git switch -c codex/add-customer-management
```

## 开发前检查

每次修改前必须执行：

```bash
git status --short --branch
```

检查内容：

1. 当前分支是否正确。
2. 是否存在用户未提交改动。
3. 是否需要先创建或更新 OpenSpec change。
4. 是否需要先更新 requirements。

如果发现无关未提交改动，不得擅自回滚或覆盖。

## 提交规则

提交前必须执行：

```bash
git status --short
git diff
```

必须确认：

1. 只包含本次任务相关改动。
2. 不包含 `.env`、密钥、数据库本地文件、构建产物、测试报告产物。
3. OpenSpec tasks 已更新。
4. `requirements/traceability.md` 已更新。
5. 必要测试已运行。

提交信息默认使用中文：

```text
<type>: <摘要>
```

常用 type：

- `feat`：新增功能。
- `fix`：修复问题。
- `docs`：文档和规则。
- `test`：测试。
- `refactor`：不改变行为的重构。
- `chore`：工程配置和维护。

示例：

```text
docs: 固化 Git 工作流规则
```

## PR 规则

PR 默认合并到 `master`。创建 PR 前必须确认：

1. 已关联 requirements 和 OpenSpec change。
2. 已列出主要改动。
3. 已列出验证命令和结果。
4. 已列出风险、兼容性影响和未完成事项。
5. 涉及接口、配置、数据库、AI、平台接入时已说明影响范围。

PR 在检查未完成前应保持 draft 状态。检查完成后再标记为 ready。

## 合并规则

1. 未经用户确认，AI 工具不得合并 PR。
2. 合并前必须确认目标分支是 `master`。
3. 合并前必须确认 CI 或本地等价检查通过。
4. 合并后应同步本地 `master`，再开始下一项开发。

## 禁止操作

除非用户明确要求，不得执行：

```bash
git reset --hard
git checkout -- <path>
git clean -fd
git push --force
git branch -D <branch>
```

如果确实需要破坏性操作，必须先说明影响范围、备份方式和恢复路径。

## Foundation MVP 基线建议

当前仓库存在大量未提交的初始化改动。建议下一步操作：

```bash
git switch -c codex/init-nobody-base-work-foundation
git status --short
pnpm lint
pnpm typecheck
pnpm test
pnpm build
git add <本次初始化相关文件>
git commit -m "feat: 初始化 Nobody Base Work Foundation MVP"
git push -u origin codex/init-nobody-base-work-foundation
```

然后创建 PR，base 选择 `master`。PR 合并后，后续规则增强或业务开发都从新的 `master` 基线创建分支。
