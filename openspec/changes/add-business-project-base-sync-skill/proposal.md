# Proposal: add-business-project-base-sync-skill

## 为什么要做

业务项目从底座创建后，需要持续同步 `nobody-base-work` 的升级。当前文档已有手工 merge SOP，但缺少可由 AI 稳定触发和执行的 repo-local skill。用户希望通过“更新底座到远端 master 分支的版本”这类提示，让 AI 直接把业务项目同步到指定底座分支、tag 或版本号。

## 解决的问题

1. 降低业务项目同步底座的操作成本。
2. 固化 `upstream-base`、同步分支、merge 和验证流程。
3. 避免误在业务项目 `master` 直接 merge 或误用 `origin` 作为底座来源。
4. 让 AI 能识别自然语言中的目标底座 ref。

## 范围

1. 新增 `update-nobody-business-project-base` skill。
2. 新增底座同步脚本和 package script。
3. 更新业务项目创建/同步文档。
4. 更新 guard、requirements、OpenSpec 和 traceability。

## 不做什么

1. 不实际同步 `gaokao` 项目。
2. 不自动解决冲突。
3. 不自动推送业务项目远端。
4. 不新增依赖或数据库结构。

## 风险

1. 业务项目存在未提交改动时，同步会被阻塞。
2. merge 可能产生冲突，需要人工或后续明确指令处理。
3. 已创建的业务项目需要先合入新底座能力后才具备该 skill。
