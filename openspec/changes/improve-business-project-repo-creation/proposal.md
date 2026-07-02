# Proposal: improve-business-project-repo-creation

## 为什么要做

业务项目创建后，使用者仍需要手动判断如何在 GitHub 上创建业务 repo、如何配置 `origin`、如何保留 `upstream-base`。虽然脚本已经支持 `--create-remote`，但 skill 对“创建后补建 repo”的 SOP 不够明确，容易造成操作分散。

## 解决的问题

1. 固化业务项目 GitHub repo 创建命令。
2. 明确 `origin` 和 `upstream-base` 的职责边界。
3. 让 AI 工具在用户明确要求建仓时可以直接执行标准流程。

## 范围

1. 更新 `skills/create-nobody-business-project/SKILL.md`。
2. 更新 `docs/business-project-bootstrap.md`。
3. 更新脚本生成的 `PROJECT_BOOTSTRAP.md` 内容。
4. 更新 `templates/business-project/bootstrap-plan.md`。
5. 更新 requirements、OpenSpec 和 traceability。

## 不做什么

1. 不新增依赖。
2. 不修改数据库结构。
3. 不自动为已有业务项目创建 GitHub repo。
4. 不默认推送业务项目远端。

## 风险

1. `gh repo create` 依赖本地 GitHub CLI 已安装并认证。
2. 如果用户没有明确仓库 owner，自动创建会使用当前 `gh` 认证用户。
