# DEC-0008 Business project base sync skill

## 决策

新增 `update-nobody-business-project-base` repo-local skill，并提供 `project:sync-base` 脚本作为确定性入口。脚本默认从业务项目 `master` 创建 `codex/sync-base-*` 分支，fetch `upstream-base` 后 merge 指定底座 ref。冲突由开发者按业务项目规则处理，AI 不自动解决或推送。

## 理由

1. 底座同步是高风险 Git 操作，需要固定检查顺序和失败条件。
2. 使用 `upstream-base` 保留底座升级路径，避免误把业务仓库 `origin` 当成底座来源。
3. 独立同步分支能降低直接污染业务项目 `master` 的风险。
4. 分支、tag、版本号和 commit ref 都可以归一到 Git ref 解析，不需要额外版本服务。

## 影响

1. 新业务项目会继承底座同步 skill 和脚本。
2. 已存在业务项目需要先同步一次底座，才能获得该 skill。
3. 业务项目同步底座后仍需运行数据库迁移、guard 和 verify。

## 备选方案

1. 仅在文档中记录手工命令：实现简单，但 AI 执行时仍容易遗漏前置检查。
2. 直接在 skill 中写 Git 命令、不提供脚本：灵活但重复性差，冲突和 ref 解析更容易出错。
3. 自动推送和创建 PR：效率更高，但当前阶段风险较大，应由后续 change 单独评估。
