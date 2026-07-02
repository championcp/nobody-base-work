## 关联需求与规格

- Requirement:
- OpenSpec change:
- Decision:

## 变更内容

-

## 接口 / 配置 / 数据库影响

- 接口变更：
- 配置变更：
- 数据库变更：
  - [ ] 无数据库结构变更
  - [ ] 已提交 Drizzle migration
  - [ ] 已在 PostgreSQL 执行 `pnpm db:migrate`
  - [ ] 已说明回滚策略
  - [ ] 未将 `pnpm db:push` 作为交付或升级命令
- 兼容性影响：

## 验证结果

- [ ] `pnpm lint`
- [ ] `pnpm typecheck`
- [ ] `pnpm test`
- [ ] `pnpm test:api`
- [ ] `pnpm test:e2e`
- [ ] `pnpm build`

## 风险与未完成事项

-

## AI 协作检查

- [ ] 已阅读相关 `requirements/` 与 `openspec/`
- [ ] 已更新 OpenSpec tasks
- [ ] 已更新 `requirements/traceability.md`
- [ ] 创建新业务项目时已遵循 `docs/business-project-bootstrap.md`
- [ ] 未绕过 service 层写业务逻辑
- [ ] 未在 UI 中直接写数据库查询
- [ ] 数据库变更已遵循 `docs/database-migrations.md`
- [ ] 未提交密钥、本地数据库、构建产物或测试产物
