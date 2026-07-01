# Design: PostgreSQL First Database

## 设计结论

底座采用 PostgreSQL 作为单主数据库。SQLite 不再作为默认开发、测试或交付路径。正式数据库结构变更通过 Drizzle migration 管理。

## 目录和模块

涉及：

- `src/framework/db/schema.ts`
- `src/framework/db/client.ts`
- `drizzle/`
- `drizzle.config.ts`
- `scripts/migrate.ts`
- `scripts/seed.ts`
- `scripts/reset-db.ts`
- `docker-compose.yml`
- `.env.example`

## 数据结构

现有基础表迁移到 PostgreSQL schema：

- `projects`
- `requirements`
- `requirement_sources`
- `decisions`
- `tasks`
- `files`
- `audit_logs`

字段语义保持不变。JSON 字段使用 `jsonb`，时间字段使用 `timestamp with time zone`。

## 接口

无业务接口变更。

## 配置

默认配置：

```env
DATABASE_PROVIDER=postgres
DATABASE_URL=postgres://nobody:nobody@localhost:5432/nobody_base_work
```

Docker Compose 提供 `postgres` 服务，默认用户名、密码和数据库名均用于本地开发，不应用于生产。

## Migration 策略

1. `pnpm db:generate` 生成 PostgreSQL migration。
2. `pnpm db:migrate` 执行 migration。
3. `pnpm db:push` 仅允许本地临时验证。
4. migration 文件必须提交 Git。

## 安全边界

1. 数据库连接只通过环境变量注入。
2. 前端不得读取数据库连接信息。
3. 生产或甲方环境升级前必须备份数据库。

## 测试策略

1. 使用 Docker Compose PostgreSQL 验证 migration。
2. 运行 `pnpm guard`。
3. 运行 `pnpm lint`。
4. 运行 `pnpm typecheck`。
5. 运行 `pnpm test`。
6. 运行 `pnpm build`。

## 回滚策略

如需回滚到旧代码，必须恢复对应 PostgreSQL 数据备份。SQLite 不是本变更后的回滚目标。
