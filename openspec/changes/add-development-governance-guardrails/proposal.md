# Proposal: add-development-governance-guardrails

## 为什么要做

Foundation MVP 已经具备基础规则、Git workflow 和模块骨架，但后续业务开发仍可能因为 AI 工具自由发挥而出现流程漂移，例如遗漏 OpenSpec、缺少 traceability、页面直接访问数据库、未使用模板、缺少验证命令。

因此需要把开发流程和规范固化为 SOP、模板和可执行 guard。

## 解决的问题

1. 将业务开发生命周期写成明确 SOP。
2. 为 OpenSpec、requirements、module、API、tests 提供模板。
3. 提供 `pnpm guard` 检查关键规范。
4. 提供 `pnpm verify` 和 `pnpm verify:full` 作为标准验证入口。
5. 将开发和评审 checklist 固化到仓库。

## 范围

1. 新增开发生命周期文档。
2. 新增开发和评审 checklist。
3. 新增模板目录内容。
4. 新增开发流程 guard 脚本和测试。
5. 更新 `AGENTS.md`、`docs/development.md` 和 `package.json`。
6. 更新需求资产和追溯矩阵。

## 不做什么

1. 不引入新依赖。
2. 不引入 CI 平台配置。
3. 不改变数据库结构。
4. 不实现具体业务功能。
5. 不放宽已有 Git workflow。

## 风险

1. guard 检查过严可能影响后续特殊场景，需要通过新 OpenSpec change 调整。
2. 模板无法覆盖所有业务细节，仍需人工审查和 PR 说明。
