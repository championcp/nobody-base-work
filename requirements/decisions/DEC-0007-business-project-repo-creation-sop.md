# DEC-0007 Business project repo creation SOP

## 决策

在 `create-nobody-business-project` skill 中固化 GitHub repo 创建 SOP：创建项目时可以通过脚本的 `--create-remote --push` 完成自动建仓和推送；项目已创建后，则通过 `gh repo create <repo> --source . --remote origin`、初始化提交和 `git push -u origin <branch>` 完成补建。所有 GitHub 写操作必须由用户明确授权。

## 理由

1. 现有脚本已经支持自动建远端仓库，但 skill 对“项目已创建后如何补建 repo”的操作路径不够明确。
2. `origin` 和 `upstream-base` 的职责不同，固化命令能减少把业务仓库错误配置到底座 remote 的风险。
3. GitHub 仓库创建和推送属于外部写操作，应继续保持显式授权边界。

## 影响

1. AI 工具在创建业务项目时可以更稳定地判断是否启用远端创建模式。
2. 新项目生成的 `PROJECT_BOOTSTRAP.md` 会包含补建 GitHub repo 的命令。
3. 不影响现有 `pnpm project:create` 参数兼容性。

## 备选方案

1. 只在回答中说明命令：成本低，但无法沉淀到后续业务项目创建流程。
2. 新增 GitHub API 集成：能力更强，但会引入依赖、鉴权和安全边界复杂度，当前不需要。
