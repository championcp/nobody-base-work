# Deployment

## 结论

Foundation MVP 支持本地运行和 Docker Compose 模拟部署，不强依赖 Vercel 或外部云服务。默认数据库是 PostgreSQL。

## 环境变量

| 变量 | 默认值 | 用途 | 生效条件 |
| --- | --- | --- | --- |
| `APP_NAME` | `Nobody Base Work` | 应用显示名称 | 应用运行时 |
| `APP_URL` | `http://localhost:3000` | 应用访问地址 | 本地或容器运行时 |
| `DATABASE_PROVIDER` | `postgres` | 数据库 provider | Foundation MVP 仅支持 `postgres` |
| `DATABASE_URL` | `postgres://nobody:nobody@localhost:5432/nobody_base_work` | PostgreSQL 连接地址 | 本地和容器默认 |
| `AI_GATEWAY_MODE` | `mock` | AI gateway 模式 | 当前仅支持 mock |
| `AI_API_KEY` | 空 | 未来 AI 接入预留 | 当前不生效 |

## Docker Compose

```bash
docker compose up --build
```

默认启动 `postgres` 和 `web` 两个服务，数据库数据保存在 Docker volume `postgres-data`。

## 构建

```bash
pnpm install
docker compose up -d postgres
pnpm db:migrate
pnpm build
pnpm start
```

## 甲方环境部署注意事项

1. 运行环境需要 Node.js 22 或兼容版本。
2. PostgreSQL 连接必须可达。
3. 密钥必须通过环境变量注入，不得写入代码。
4. 初始化和升级必须执行 `pnpm db:migrate`，不得在甲方环境使用 `pnpm db:push`。
5. 升级前必须备份数据库。
6. 如果接入真实 AI 或平台 API，需要先完成安全边界和人工确认设计。
