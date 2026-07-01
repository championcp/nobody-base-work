# Deployment

## 结论

Foundation MVP 支持本地运行和 Docker Compose 模拟部署，不强依赖 Vercel 或外部云服务。默认数据库是 SQLite。

## 环境变量

| 变量 | 默认值 | 用途 | 生效条件 |
| --- | --- | --- | --- |
| `APP_NAME` | `Nobody Base Work` | 应用显示名称 | 应用运行时 |
| `APP_URL` | `http://localhost:3000` | 应用访问地址 | 本地或容器运行时 |
| `DATABASE_PROVIDER` | `sqlite` | 数据库 provider | Foundation MVP 仅支持 `sqlite` |
| `DATABASE_URL` | `file:./data/dev.db` | SQLite 数据库路径 | 本地和容器默认 |
| `POSTGRES_URL` | 空 | PostgreSQL 预留连接 | 当前不生效 |
| `AI_GATEWAY_MODE` | `mock` | AI gateway 模式 | 当前仅支持 mock |
| `AI_API_KEY` | 空 | 未来 AI 接入预留 | 当前不生效 |

## Docker Compose

```bash
docker compose up --build
```

默认挂载 `./data` 保存 SQLite 数据文件。

## 构建

```bash
pnpm install
pnpm build
pnpm start
```

## 甲方环境部署注意事项

1. 运行环境需要 Node.js 22 或兼容版本。
2. SQLite 数据文件目录必须可写。
3. 密钥必须通过环境变量注入，不得写入代码。
4. 如果切换 PostgreSQL，需要先完成新的 OpenSpec change。
5. 如果接入真实 AI 或平台 API，需要先完成安全边界和人工确认设计。
