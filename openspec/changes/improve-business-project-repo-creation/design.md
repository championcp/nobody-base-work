# Design: improve-business-project-repo-creation

## 设计结论

在现有脚手架能力基础上补齐 GitHub repo 创建 SOP。创建项目时继续使用 `pnpm project:create -- --create-remote --push`；项目已创建后，skill 和文档提供 `gh repo create`、初始化提交、推送和 remote 校验命令。脚本只增强 `PROJECT_BOOTSTRAP.md` 的提示内容，不改变参数兼容性。

## 目录和模块

涉及：

- `skills/create-nobody-business-project/SKILL.md`
- `skills/create-nobody-business-project/scripts/create-business-project.mjs`
- `docs/business-project-bootstrap.md`
- `templates/business-project/bootstrap-plan.md`
- `requirements/*`
- `openspec/changes/improve-business-project-repo-creation/*`

## 数据结构

无数据库变更。

## 接口

无应用接口变更。脚手架命令参数保持兼容，不新增必填参数。

## 安全边界

1. GitHub repo 创建和 push 属于外部写操作，只有用户明确要求创建 repo、创建仓库、自动建仓或传入 `--create-remote` 时才执行。
2. 默认可见性仍为 `private`。
3. 不处理 GitHub token，不读取或写入密钥。
4. 不删除或覆盖 `upstream-base`。

## 测试策略

1. 执行 `pnpm project:create -- --help`。
2. 执行远端创建 dry-run，确认输出包含 GitHub repo 创建和 push 计划。
3. 执行 `pnpm guard`。
4. 执行 `pnpm lint`、`pnpm typecheck`、`pnpm test` 和 `pnpm build`。

## 回滚策略

回滚本 change 即恢复 skill、文档、脚本生成内容、模板、requirements 和 OpenSpec 文件。本变更不涉及数据回滚。
