# Architecture

## 结论

Foundation MVP 使用本地优先的单体 Next.js App Router 架构。当前目标是建立可运行、可测试、可追溯的底座，而不是实现完整业务系统。

## 分层

1. `app/`：页面、布局、API route。
2. `src/components/`：可复用 UI、导航、表格和图表占位组件。
3. `src/framework/`：配置、数据库、权限、审计、文件、认证、工具。
4. `src/modules/`：业务模块边界，每个模块有 types/schema/service/README。
5. `src/ai/`：AI mock gateway、tool registry、prompts、schemas。
6. `src/platform/`：平台 adapter 抽象和 mock/stub。
7. `requirements/` 与 `openspec/`：需求和规格治理资产。

## 请求流

页面层只负责展示和调用 API/action。业务逻辑进入 service 层，service 层负责 Zod 校验、业务规则和数据访问编排。数据库 schema 和 client 位于 `src/framework/db`。

## 数据库

本地默认 SQLite：

```env
DATABASE_PROVIDER=sqlite
DATABASE_URL=file:./data/dev.db
```

生产 PostgreSQL 仅预留：

```env
POSTGRES_URL=
```

启用 PostgreSQL 前必须新增 OpenSpec change，明确 schema、迁移、部署和回滚方案。

## AI 边界

`src/ai` 当前只提供 mock 能力。Tool Registry 预留以下工具：

- `search_knowledge`
- `analyze_dataset`
- `generate_content`
- `summarize_dashboard`
- `create_requirement_item`

AI 不得直接发布内容、删除数据、执行任意 SQL 或绕过人工确认。

## 平台边界

`src/platform` 当前只提供 adapter 抽象、mock 和 stub。微信、支付宝、钉钉等真实平台接入必须在后续 change 中单独设计。小红书等内容平台不得默认实现非官方自动发布。

## 风险

1. 当前数据库 client 只面向 Node runtime，不应在前端组件中导入。
2. 当前 AI 和平台能力都是 mock/stub，不具备真实外部调用能力。
3. PostgreSQL 仅配置预留，不是已验证生产实现。
