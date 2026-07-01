# Migration Verification Template

## 环境

- 分支：
- PostgreSQL 版本：
- DATABASE_URL 来源：
- OpenSpec change：

## 执行记录

```bash
docker compose up -d postgres
pnpm db:migrate
pnpm db:seed
pnpm guard
```

## 检查项

- [ ] migration 按顺序执行成功
- [ ] `drizzle/meta/_journal.json` 与 migration 文件一致
- [ ] 应用启动后关键页面或 API 可访问
- [ ] seed 数据可写入并可查询
- [ ] 无本地数据库、密钥或 `.env` 被提交

## 异常与处理

- 异常现象：
- 原因分析：
- 处理方式：
- 是否需要新增 migration：
