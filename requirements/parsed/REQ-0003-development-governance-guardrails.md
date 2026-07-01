# REQ-0003 Development governance guardrails

## 目标

将开发流程和规范固化为可执行、可复用、可审查的底座资产，降低后续 AI 业务开发失控风险。

## 功能需求

1. 提供完整开发生命周期 SOP。
2. 提供开发和评审 checklist。
3. 提供 OpenSpec change 模板。
4. 提供 requirements 模板。
5. 提供 module 模板。
6. 提供 API 和 tests 模板。
7. 提供 `pnpm guard` 规范检查脚本。
8. 提供 `pnpm verify` 和 `pnpm verify:full` 标准验证命令。
9. guard 至少检查 OpenSpec、requirements、模块骨架、API Zod、UI 数据库边界、模板完整性。

## 非功能需求

1. 不新增依赖。
2. 不改变数据库结构。
3. 不实现具体业务功能。
4. 保持与既有 Git workflow 兼容。

## 验收口径

1. `pnpm guard` 通过。
2. `pnpm lint` 通过。
3. `pnpm typecheck` 通过。
4. `pnpm test` 通过。
5. `pnpm build` 通过。
6. traceability 已记录本次 change。
