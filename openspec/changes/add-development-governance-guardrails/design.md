# Design: Development Governance Guardrails

## 设计结论

通过“文档 SOP + 模板 + guard 脚本 + 验证命令”四层机制固化开发流程，确保 AI 工具在后续业务开发中有明确输入、输出和自动化检查。

## 目录和模块

新增或更新：

- `docs/development-lifecycle.md`
- `docs/checklists/development-checklist.md`
- `docs/checklists/review-checklist.md`
- `templates/openspec-change/`
- `templates/requirement/`
- `templates/module/`
- `templates/api/`
- `templates/tests/`
- `scripts/guard-development-flow.ts`
- `tests/unit/guard-development-flow.test.ts`

## Guard 检查项

`pnpm guard` 检查：

1. 关键治理文件存在。
2. `package.json` 包含 `guard`、`verify`、`verify:full`。
3. requirements 目录和 traceability 基础结构存在。
4. OpenSpec change 包含 proposal、design、tasks、specs。
5. 模块目录包含 types、schema、service、README。
6. API route 使用 Zod parse 或 safeParse。
7. 页面和组件不导入数据库相关依赖。
8. 模板文件完整。

## 数据结构

无数据库变更。

## 接口

无接口变更。

## 安全边界

1. guard 阻止 UI 层导入数据库能力。
2. 文档继续要求外部输入使用 Zod 校验。
3. 不新增任何密钥或外部服务配置。
4. 不放宽 AI 高风险操作和 Git 破坏性操作限制。

## 测试策略

1. `tests/unit/guard-development-flow.test.ts` 验证当前仓库通过 guard。
2. 运行 `pnpm guard`。
3. 运行 `pnpm lint`、`pnpm typecheck`、`pnpm test`、`pnpm build`。

## 回滚策略

如 guard 规则影响后续开发，可通过后续 OpenSpec change 调整检查项。回滚本变更不影响已存在业务代码和数据库。
