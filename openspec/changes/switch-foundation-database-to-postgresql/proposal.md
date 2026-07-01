# Proposal: switch-foundation-database-to-postgresql

## 为什么要做

用户明确希望开发环境也使用 PostgreSQL，避免后续从 SQLite 迁移到 PostgreSQL 的跨数据库成本。对外定制开发更适合使用与交付环境一致的数据库。

## 解决的问题

1. 统一开发、测试和交付数据库。
2. 避免 SQLite 和 PostgreSQL 双主路径导致 schema、migration 和排查复杂化。
3. 将数据库版本管理从 `db:push` 临时推送调整为 PostgreSQL migration。
4. 为后续对外项目提供更接近真实交付环境的基础。

## 范围

1. 将 Drizzle schema 切换到 `pg-core`。
2. 将数据库 client 切换到 PostgreSQL driver。
3. 将 Docker Compose 默认数据库改为 PostgreSQL。
4. 更新 `.env.example`、README 和开发/部署/架构文档。
5. 新增 `db:migrate` 脚本。
6. 生成 PostgreSQL 初始 migration。
7. 移除 SQLite 运行依赖。
8. 补齐 PostgreSQL migration SOP、数据库模板、PR 检查项和项目级 AI skill。
9. 增强 guard，显式校验 PostgreSQL 单主数据库路径。

## 不做什么

1. 不支持 SQLite 和 PostgreSQL 双主路径。
2. 不实现 PostgreSQL 高可用、备份平台或云数据库托管。
3. 不改业务模块行为。
4. 不合并客户参考模块 PR。

## 风险

1. 本地开发需要可用 PostgreSQL，推荐使用 Docker Compose。
2. 已打开的基于 SQLite schema 的功能分支需要在本变更合并后 rebase。
