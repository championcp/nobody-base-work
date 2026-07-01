# REQ-0005 PostgreSQL primary database

## 目标

将底座数据库主路径从 SQLite 默认切换为 PostgreSQL 单主数据库。

## 功能需求

1. Drizzle schema 使用 PostgreSQL core。
2. 数据库 client 使用 PostgreSQL driver。
3. `.env.example` 默认使用 PostgreSQL。
4. Docker Compose 提供 PostgreSQL 服务。
5. package scripts 提供 `db:migrate`。
6. 生成并提交 PostgreSQL migration。
7. 文档说明 `db:push` 仅用于本地临时验证。

## 非功能需求

1. 不保留 SQLite 作为一等主路径。
2. 不新增复杂数据库运维组件。
3. 不改变现有业务页面和 API 行为。

## 验收口径

1. PostgreSQL migration 可执行。
2. `pnpm guard` 通过。
3. `pnpm lint` 通过。
4. `pnpm typecheck` 通过。
5. `pnpm test` 通过。
6. `pnpm build` 通过。
