# SRC-0005 PostgreSQL primary database

## 来源

用户提出：开发环境也使用 PostgreSQL，并说明已有 PostgreSQL Docker 环境，不希望先用 SQLite 再做跨数据库迁移。

## 原始内容

将底座调整为单主数据库 PostgreSQL。开发环境、测试环境和交付环境都以 PostgreSQL 为准，避免 SQLite 到 PostgreSQL 的迁移成本。

## 不确定事项

1. 生产环境 PostgreSQL 的具体版本和运维方式。
2. 是否需要后续接入 CI 中的 PostgreSQL service。
