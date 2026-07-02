# Proposal: add-business-project-bootstrap-skill

## 为什么要做

底座已经具备业务开发规范、Git workflow、PostgreSQL migration、guard 和项目级 skill，但“如何从底座创建一个新业务项目 repo”仍主要依赖口头说明。为了让底座能稳定承接新项目，需要把业务项目创建流程固化成可执行 skill 和规范。

## 解决的问题

1. 降低从底座创建新业务项目的手工成本。
2. 避免直接复制目录导致丢失底座 Git 历史和升级路径。
3. 固化 `upstream-base` 远端策略，支持业务项目后续同步底座升级。
4. 让 AI 工具可以像使用 create 脚手架一样执行标准流程。

## 范围

1. 新增 `create-nobody-business-project` repo-local skill。
2. 新增创建业务项目的脚手架脚本。
3. 新增业务项目创建规范文档。
4. 新增业务项目初始化模板。
5. 更新 `nobody-base-work` 项目 skill、AGENTS、开发文档和 guard。
6. 更新 requirements traceability。

## 不做什么

1. 不拆分 npm package 或 monorepo package。
2. 不自动创建 GitHub 远端仓库。
3. 不自动推送新业务项目。
4. 不删除或改造现有客户参考模块。
5. 不改变当前应用运行时行为。

## 风险

1. 业务项目创建后仍需人工提供正确的远端仓库地址。
2. 如果业务项目后续大量修改底座核心文件，同步底座升级仍会产生冲突。
3. 脚手架依赖本地 `git` 可用。
