# Design: nobody-base-work Foundation

## 技术架构

Foundation MVP 采用单体 Next.js App Router 架构：

- `app/` 承载页面与 API route。
- `src/framework/` 承载底座级能力，例如配置、数据库、审计、权限、文件和工具。
- `src/modules/` 承载业务模块边界，每个模块至少包含 `types.ts`、`schema.ts`、`service.ts`、`README.md`。
- `src/ai/` 承载 AI mock gateway、tool registry、prompt 和 schema。
- `src/platform/` 承载平台 adapter 抽象、mock 与各平台 stub。

## 目录结构

```text
app/
src/
  framework/
  modules/
  ai/
  platform/
  components/
  lib/
requirements/
openspec/
docs/
tests/
scripts/
templates/
```

## 模块分层

1. 页面层：展示、导航、调用 API/action。
2. service 层：校验输入、执行业务规则、编排数据访问。
3. schema/types 层：维护 Zod schema 和 TypeScript 类型。
4. framework 层：数据库、配置、审计、权限、文件等公共能力。
5. AI/platform 层：只提供 mock 与接口边界。

## 数据库策略

- 本地默认 SQLite，使用 `DATABASE_URL=file:./data/dev.db`。
- Drizzle schema 定义基础表：`projects`、`requirements`、`requirement_sources`、`decisions`、`tasks`、`files`、`audit_logs`。
- 通过 `DATABASE_PROVIDER=sqlite` 明确 Foundation MVP 默认 provider。
- `POSTGRES_URL` 仅作为未来生产部署预留，不在第一阶段启用。

## 安全边界

1. 平台密钥、AI Key、数据库连接不得进入前端。
2. 所有外部输入使用 Zod 校验。
3. 高风险外部操作必须预留人工确认。
4. 修改操作应预留 audit log。
5. 不直接执行 AI 生成的任意 SQL。
6. 自然语言查数未来必须通过受控查询工具实现。

## AI 协作边界

第一阶段只实现 mock：

- LLM Gateway mock。
- Tool Registry 初始注册项。
- Prompt Templates。
- Tool Input/Output Schema。
- Human Confirmation Hook 接口。

AI 可以生成草稿和建议，但不能默认对外发布、删除数据、执行任意 SQL 或绕过人工确认。

## OpenSpec 与 requirements 的关系

- `requirements/raw/` 保存原始需求材料。
- `requirements/parsed/` 保存结构化需求。
- `requirements/decisions/` 保存产品和架构决策。
- `requirements/traceability.md` 追踪需求、OpenSpec、代码、测试之间的关系。
- `openspec/changes/*` 承载变更提案、设计、任务和正式规格。

## 本地开发与甲方部署关系

Foundation MVP 以本地 SQLite 和 `pnpm dev` 为默认路径，同时提供 Dockerfile 与 Docker Compose 作为甲方环境部署模拟。未来甲方部署可以替换数据库 provider 和运行环境，但不得要求强依赖 Vercel 或外部云服务。
