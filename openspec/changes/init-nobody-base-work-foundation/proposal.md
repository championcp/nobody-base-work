# Proposal: init-nobody-base-work-foundation

## 为什么创建

`nobody-base-work` 需要提供一个本地优先、轻量、可测试、可追溯的研发底座，服务于个体开发者、One Person Company、轻量业务系统、数据看板、AI 知识库和内容运营项目。

当前仓库只有 README 和 LICENSE，缺少工程结构、规格资产、需求资产、模块边界、测试和交付基础，因此需要先完成 Foundation MVP。

## 解决的问题

1. 为后续项目提供清晰稳定的工程结构。
2. 为 AI 编程工具提供可遵守的目录和协作规则。
3. 通过 OpenSpec 和 requirements 建立需求、规格、代码、测试之间的追溯关系。
4. 通过 Next.js、Drizzle、SQLite、Vitest、Playwright 建立本地可运行基础。
5. 通过 AI mock 和平台 adapter stub 明确第一阶段边界。

## 面向项目类型

- 数据统计分析类看板。
- 简单业务系统。
- AI 增强型应用。
- 个体运营者工具。

## 第一阶段范围

1. OpenSpec 初始化。
2. requirements 初始化。
3. Next.js App Router 工程基础。
4. Tailwind CSS 和 shadcn/ui 基础组件约定。
5. Drizzle + SQLite 基础 schema。
6. `/admin`、`/h5`、`/dashboard` 等占位页面。
7. 11 个基础模块的 types/schema/service/README 骨架。
8. AI Gateway mock、Tool Registry 和 Prompt/Schema 结构。
9. 平台 adapter interface、mock 和 stub。
10. Vitest、Playwright 示例测试。
11. Dockerfile、docker-compose.yml、部署文档。

## 第一阶段不做

1. 不做 SaaS 多租户。
2. 不做微服务。
3. 不做 Kubernetes。
4. 不做复杂低代码运行时。
5. 不接真实 AI 模型。
6. 不接真实第三方发布平台。
7. 不实现完整业务流程。
8. 不让 AI 默认执行高风险外部操作。
