# Design: add-business-project-base-sync-skill

## 设计结论

新增 `skills/update-nobody-business-project-base`，并提供 `sync-base.mjs` 作为低自由度执行入口。AI 通过 skill 将用户提示中的目标版本解析为 `--target-ref`，脚本负责检查业务项目状态、fetch `upstream-base`、解析目标 ref、创建同步分支并执行 merge。

## 目录和模块

涉及：

- `skills/update-nobody-business-project-base/SKILL.md`
- `skills/update-nobody-business-project-base/scripts/sync-base.mjs`
- `skills/update-nobody-business-project-base/agents/openai.yaml`
- `docs/business-project-bootstrap.md`
- `docs/development-lifecycle.md`
- `scripts/guard-development-flow.ts`
- `package.json`
- `requirements/*`
- `openspec/changes/add-business-project-base-sync-skill/*`

## 数据结构

无数据库变更。

## 接口

无应用接口变更。

新增本地脚本命令：

```bash
pnpm project:sync-base -- --target-ref master
```

参数：

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `--target-ref` | `master` | 底座目标分支、tag、版本号或 commit ref |
| `--remote` | `upstream-base` | 底座 remote 名称 |
| `--start-branch` | `master` | 创建同步分支前切换到的业务项目起点分支 |
| `--sync-branch` | 自动生成 | 同步分支名 |
| `--dry-run` | false | 只输出计划，不修改分支 |
| `--no-pull-origin` | false | 不从 `origin/<start-branch>` 快进起点分支 |

兼容性：不修改现有脚手架参数；新增 package script 不影响现有命令。

## 安全边界

1. 工作区不干净时脚本停止。
2. 缺少 `upstream-base` 时脚本停止。
3. 目标 ref 不能解析时脚本停止。
4. 同步始终在 `codex/sync-base-*` 分支上执行。
5. merge 冲突时保留冲突现场并退出非零状态。
6. 不执行 `reset --hard`、`checkout --`、`clean`、force push 等破坏性命令。

## 测试策略

1. 校验新 skill 结构。
2. 执行 `pnpm project:sync-base -- --help`。
3. 执行 `pnpm project:sync-base -- --dry-run --target-ref master`。
4. 运行 `pnpm guard`。
5. 运行 `pnpm verify`。

## 回滚策略

回滚本 change 即移除新增 skill、脚本、package script、guard 检查、文档和追溯记录。本变更不涉及数据回滚。
