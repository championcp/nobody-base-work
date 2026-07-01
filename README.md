# Nobody Base Work

`nobody-base-work` 是面向 One Person Company、个体开发者、轻量业务系统、数据看板、AI 知识库和内容运营场景的本地优先研发底座。

本仓库当前处于 Foundation MVP 阶段，只提供可运行工程骨架、规格资产、需求资产、模块边界、AI mock 层、平台 adapter mock、示例测试和本地交付配置，不实现完整业务系统。

## 技术栈

- Next.js App Router
- TypeScript
- pnpm
- Tailwind CSS
- shadcn/ui 基础组件约定
- Drizzle ORM
- PostgreSQL 单主数据库
- Zod
- TanStack Table
- Apache ECharts
- Vitest
- Playwright
- Docker Compose
- OpenSpec

## 快速开始

```bash
pnpm install
docker compose up -d postgres
pnpm db:migrate
pnpm db:seed
pnpm dev
```

访问：

- `/admin`
- `/admin/requirements`
- `/admin/openspec`
- `/admin/customers`
- `/admin/datasources`
- `/admin/dashboard`
- `/admin/products`
- `/admin/content`
- `/h5`
- `/dashboard`

## 常用命令

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm test:api
pnpm test:e2e
pnpm build
```

## 目录说明

- `openspec/`：规格驱动研发资产，后续重大改动必须先创建 change。
- `requirements/`：原始需求、结构化需求、决策记录和追溯矩阵。
- `app/`：Next.js App Router 页面与 API。
- `src/framework/`：配置、数据库、权限、审计、文件等底座能力。
- `src/modules/`：业务模块骨架，业务逻辑不得绕过 service 层。
- `src/modules/customer/`：客户管理参考模块，用于示范标准业务开发闭环。
- `src/ai/`：AI gateway、tool registry、prompt、schema 的 mock 结构。
- `src/platform/`：平台 adapter 抽象和 mock/stub。
- `tests/`：单元、API、E2E 示例测试。
- `docs/`：架构、开发、部署文档。

## 当前边界

- 不做 SaaS 多租户。
- 不做微服务和 Kubernetes 起步。
- 不做复杂低代码运行时。
- 不接真实 AI 模型。
- 不接真实第三方发布平台。
- 不允许 AI 默认执行高风险外部操作。

更多设计说明见 `docs/architecture.md` 和 `docs/deployment.md`。
