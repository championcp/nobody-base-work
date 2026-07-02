# Review Checklist

## 需求与规格

- [ ] 变更是否有对应 requirements。
- [ ] 重大变更是否有 OpenSpec change。
- [ ] tasks 是否与实际改动一致。
- [ ] traceability 是否更新。
- [ ] 创建新业务项目时是否遵循 `docs/business-project-bootstrap.md`。

## 架构

- [ ] 页面是否只负责展示和调用。
- [ ] 业务逻辑是否在 service 层。
- [ ] 数据结构是否在 schema/types 管理。
- [ ] 数据库结构变更是否包含 migration。
- [ ] 数据库结构变更是否遵循 `docs/database-migrations.md`。
- [ ] PR 是否说明数据库升级验证和回滚策略。
- [ ] 数据库访问是否没有进入 UI 层。
- [ ] 是否避免无必要重构。

## 安全

- [ ] 外部输入是否 Zod 校验。
- [ ] 是否没有提交密钥和本地环境文件。
- [ ] 高风险操作是否保留人工确认。
- [ ] AI 是否没有直接执行任意 SQL 或发布操作。

## 测试

- [ ] service 测试是否覆盖关键规则。
- [ ] API 测试是否覆盖新增接口。
- [ ] 页面变更是否有 E2E 或可接受的验证说明。
- [ ] `pnpm guard` 是否通过。
- [ ] `pnpm verify` 或等价命令是否通过。
