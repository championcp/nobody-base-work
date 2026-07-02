# REQ-0008 Business project base sync skill

## 目标

提供可复用的 repo-local skill 和脚本，让业务项目可以通过自然语言把底座同步到 `upstream-base` 的指定分支、tag、版本号或 commit ref。

## 功能需求

1. 提供 `update-nobody-business-project-base` skill。
2. 提供确定性同步脚本，用于检查业务项目 Git 状态、fetch `upstream-base`、创建同步分支并 merge 指定底座 ref。
3. 支持从提示词推导目标 ref，例如“远端 master 分支”映射为 `upstream-base/master`。
4. 支持指定 branch、tag、版本号或 commit ref。
5. 同步前必须检查工作区是否干净、`upstream-base` 是否存在、目标 ref 是否能解析。
6. 同步时必须创建 `codex/sync-base-*` 分支，不默认直接在 `master` 上 merge。
7. 同步冲突时必须停止并保留 Git 冲突现场，不自动解决。
8. 文档必须说明在业务项目中运行该 skill 的 SOP 和验证命令。
9. guard 必须检查新增 skill 和脚本存在。

## 非功能需求

1. 不新增依赖。
2. 不修改数据库结构。
3. 不自动推送业务项目远端。
4. 不自动合并业务项目 PR。
5. 不执行破坏性 Git 命令。

## 边界

### 做

1. 新增 repo-local skill、脚本、package script、文档和 guard 检查。
2. 更新 requirements、OpenSpec 和 traceability。

### 不做

1. 不在本 change 中实际更新 `gaokao` 项目的底座。
2. 不自动解决 merge conflict。
3. 不实现语义化版本服务，版本号仅作为 Git ref/tag 解析。

## 验收口径

1. `quick_validate.py skills/update-nobody-business-project-base` 通过。
2. `pnpm project:sync-base -- --help` 可用。
3. `pnpm project:sync-base -- --dry-run --target-ref master` 可输出同步计划。
4. `pnpm guard` 通过。
5. `pnpm verify` 通过。
