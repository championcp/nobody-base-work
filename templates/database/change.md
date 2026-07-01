# Database Change Template

## 背景

- Requirement:
- OpenSpec change:
- Decision:

## 变更内容

- 表：
- 字段：
- 索引 / 约束：
- 数据迁移：

## 兼容性

- 是否破坏旧数据：
- 是否影响已有 API：
- 是否需要灰度或分阶段上线：

## Migration

- Drizzle schema 文件：
- Migration 文件：
- 生成命令：`pnpm db:generate`
- 应用命令：`pnpm db:migrate`

## 验证

- [ ] 已审查 migration SQL
- [ ] `docker compose up -d postgres`
- [ ] `pnpm db:migrate`
- [ ] `pnpm db:seed`（如适用）
- [ ] `pnpm guard`
- [ ] 相关单元 / API / E2E 测试

## 回滚

- 备份策略：
- 回滚方式：
- 数据恢复风险：
