# DEC-0005 PostgreSQL primary database

## 决策

底座采用 PostgreSQL 作为开发、测试和交付的单主数据库。SQLite 不再作为默认数据库路径。

## 理由

1. 对外定制开发更接近真实交付环境。
2. 避免 SQLite 和 PostgreSQL 双主 schema/migration 维护成本。
3. 避免后续跨数据库迁移。
4. PostgreSQL 更适合权限、审计、复杂查询、JSON 和后续 AI 分析场景。

## 影响

1. 本地开发需要 PostgreSQL，可使用 Docker Compose。
2. 数据库结构变更必须生成并提交 PostgreSQL migration。
3. 已基于 SQLite schema 的分支需要 rebase 后调整。
