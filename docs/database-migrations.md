# Database Migrations

## 结论

本底座只保留 PostgreSQL 单主数据库路径。所有正式数据库结构变更必须通过 Drizzle migration 管理，migration 文件必须提交到 Git。`pnpm db:push` 只能用于本地临时验证，不能作为交付、部署或甲方环境升级命令。

## 适用范围

以下变更必须走本流程：

1. 新增、删除或修改表、字段、索引、约束。
2. 修改字段类型、默认值、枚举范围或可空性。
3. 修改 seed 依赖的数据结构。
4. 引入影响查询语义的数据迁移。

## 开发流程

1. 阅读并更新对应 `requirements/`、`openspec/changes/<change-id>/`。
2. 从最新 `master` 创建 `codex/<change-id>` 分支。
3. 修改 `src/framework/db/schema.ts`，保持 schema 使用 `drizzle-orm/pg-core`。
4. 执行 `pnpm db:generate` 生成 migration。
5. 人工审查 `drizzle/*.sql`，确认没有误删表、误删字段或非预期数据破坏。
6. 启动本地 PostgreSQL：`docker compose up -d postgres`。
7. 执行 `pnpm db:migrate` 验证 migration 可应用。
8. 必要时执行 `pnpm db:seed`，再运行改动范围匹配的测试。
9. 更新 `requirements/traceability.md` 和 OpenSpec tasks。
10. PR 中说明数据库影响、升级验证、回滚策略和残余风险。

## Migration 文件规则

1. 已合并到 `master` 的 migration 不得重写或重排。
2. 尚未合并的同一分支 migration 如需调整，可以重新生成，但必须重新验证。
3. 业务数据修复优先写成新的 migration 或受控脚本，不得在 PR 说明中要求人工执行未审查 SQL。
4. 不得提交本地数据库文件、备份文件、`.env` 或生产连接信息。
5. 数据库访问仍只能位于 `src/framework/db` 或 service 层，UI 和页面不得直接访问数据库。

## 常用命令

| 命令 | 用途 | 交付约束 |
| --- | --- | --- |
| `pnpm db:generate` | 根据 Drizzle schema 生成 migration | 数据库结构变更必须执行 |
| `pnpm db:migrate` | 应用 `drizzle/` 下 migration | 本地、测试和正式升级使用 |
| `pnpm db:seed` | 写入本地基础 seed 数据 | 只用于开发和测试 |
| `pnpm db:push` | 直接同步 schema 到数据库 | 仅本地临时验证，不得交付 |
| `pnpm db:reset` | 删除本地已知表并重置 migration 记录 | 仅本地开发使用 |

## 回滚原则

1. 正式环境执行 migration 前必须先备份数据库。
2. 已上线变更优先用新的 forward migration 修正。
3. 需要回滚代码时，必须同时确认数据库版本；SQLite 不是回滚目标。
4. 涉及破坏性字段删除、类型收窄或数据清洗时，PR 必须给出恢复方案。

## 验收口径

数据库结构变更完成前，至少满足：

1. `drizzle/` 下存在对应 migration SQL。
2. `pnpm db:migrate` 在 PostgreSQL 上通过。
3. `pnpm guard` 通过 PostgreSQL 单主数据库检查。
4. PR 模板中的数据库影响、验证和回滚项已填写。
