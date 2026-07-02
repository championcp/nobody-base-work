# REQ-0006 Business project bootstrap skill

## 目标

固化从 `nobody-base-work` 创建新业务项目 repo 的标准流程，让 AI 工具可以通过 repo-local skill 和脚本按规范完成项目脚手架初始化。

## 功能需求

1. 提供创建业务项目的 repo-local skill。
2. 提供可执行脚本，从底座创建新的业务项目目录。
3. 创建业务项目时保留 `upstream-base` 远端，用于后续同步底座升级。
4. 支持配置新项目 package name、显示名称和业务项目 origin remote。
5. 支持从自然语言提示中推导项目名称、中文显示名和默认目标目录。
6. 支持在明确要求创建 repo 时通过 `gh` 创建 GitHub 远端仓库。
7. 支持远端创建模式下提交并推送初始化后的业务项目。
8. 生成业务项目初始化后的下一步清单。
9. 固化业务项目创建规范文档。
10. 更新现有项目 skill，使 AI 工具能路由到新建项目脚手架 skill。
11. 更新 guard，确保脚手架 skill、脚本、规范和模板不被遗漏。

## 非功能需求

1. 不自动推送业务项目远端。
2. 不自动合并或修改远端 `master`。
3. 不引入新依赖。
4. 不要求当前阶段完成 npm package 或 monorepo package 拆分。
5. 不删除客户参考模块或底座治理资产。
6. 不在未明确要求创建 repo 时执行外部 GitHub 写操作。

## 验收口径

1. `create-nobody-business-project` skill 通过 `quick_validate.py`。
2. 脚手架脚本支持 `--help` 和实际创建临时业务项目。
3. 脚手架脚本支持 `--create-remote`、`--visibility`、`--repo-owner` 和 `--push` 参数。
4. `pnpm project:create -- --help` 可用。
5. `pnpm guard` 通过。
6. `pnpm lint` 通过。
7. `pnpm typecheck` 通过。
8. `pnpm test` 通过。
9. `pnpm build` 通过。
