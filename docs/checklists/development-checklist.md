# Development Checklist

## 开发前

- [ ] 已阅读相关 `requirements/`。
- [ ] 已阅读相关 `openspec/`。
- [ ] 涉及数据库结构时已阅读 `docs/database-migrations.md`。
- [ ] 涉及创建新业务项目时已阅读 `docs/business-project-bootstrap.md`。
- [ ] AI 工具执行业务开发时已阅读 `skills/nobody-base-work/SKILL.md`。
- [ ] 已确认是否需要新 OpenSpec change。
- [ ] 已运行 `git status --short --branch`。
- [ ] 已从最新 `master` 创建 `codex/<change-id>` 分支。

## 开发中

- [ ] 使用模板创建新增需求、规格、模块、API 或测试。
- [ ] 页面只负责展示和调用 API/action。
- [ ] 业务规则位于 service 层。
- [ ] 外部输入使用 Zod 校验。
- [ ] 未在 UI 或页面中直接访问数据库。
- [ ] 未写死密钥、连接信息或外部平台凭据。
- [ ] 创建新业务项目时已保留 `upstream-base` remote。
- [ ] 数据库结构变更已生成并提交 migration。
- [ ] 数据库结构变更已使用 PostgreSQL 执行 `pnpm db:migrate`。
- [ ] 数据库结构变更已补充回滚策略。
- [ ] 未把 `pnpm db:push` 作为正式部署或升级命令。

## 开发后

- [ ] OpenSpec tasks 已更新。
- [ ] `requirements/traceability.md` 已更新。
- [ ] `pnpm guard` 已通过。
- [ ] `pnpm lint` 已通过。
- [ ] `pnpm typecheck` 已通过。
- [ ] `pnpm test` 已通过。
- [ ] 必要时 `pnpm test:api` 已通过。
- [ ] 必要时 `pnpm test:e2e` 已通过。
- [ ] `pnpm build` 已通过。

## PR 前

- [ ] 已检查 `git diff`。
- [ ] 未提交 `.env`、密钥、本地数据库、构建产物、测试产物。
- [ ] PR 描述填写完整。
- [ ] 风险和未完成事项已说明。
