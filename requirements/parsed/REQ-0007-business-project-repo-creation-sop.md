# REQ-0007 Business project repo creation SOP

## 目标

把新业务项目的 GitHub repo 创建、`origin` 配置、初始化提交和推送流程固化到业务项目创建 skill 和文档中，降低创建后补远端仓库的操作不确定性。

## 功能需求

1. skill 必须明确支持两种 GitHub repo 创建路径：创建项目时自动创建，以及项目已创建后补建 repo。
2. skill 必须说明何时推导 `--create-remote`、`--visibility`、`--repo-owner` 和 `--push`。
3. 文档必须给出 `gh repo create`、`git remote -v`、初始化提交和推送的可执行命令。
4. `PROJECT_BOOTSTRAP.md` 必须在未配置 `origin` 时提示后补 GitHub repo 的命令。
5. 追溯矩阵必须记录本次能力固化和验证命令。

## 非功能需求

1. 不新增依赖。
2. 不修改数据库结构。
3. 不改变现有项目创建命令的兼容性。
4. 不在用户未明确要求时执行 GitHub 写操作。

## 边界

### 做

1. 更新 repo-local skill、业务项目创建文档、初始化清单生成内容和模板。
2. 补充 OpenSpec change 和 traceability。

### 不做

1. 不自动为已有 `gaokao` 项目创建 GitHub repo。
2. 不默认推送业务项目远端。
3. 不引入 GitHub API 依赖，继续使用现有 `gh` CLI 路径。

## 验收口径

1. `pnpm project:create -- --help` 可用。
2. `pnpm project:create -- --dry-run --target ../gaokao-doc-check --project-name gaokao-doc-check --display-name "高考志愿检查" --create-remote --visibility private --push` 输出远端创建和推送计划。
3. `pnpm guard` 通过。
4. `pnpm lint`、`pnpm typecheck`、`pnpm test` 和 `pnpm build` 通过。
