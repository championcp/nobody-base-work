# nobody-base-work Project

## 项目定位

`nobody-base-work` 是面向 One Person Company、个体开发者、轻量业务系统、数据看板、AI 知识库和内容运营场景的本地优先研发底座。

它不是 SaaS 平台、复杂 ERP、低代码平台或微服务系统。

## 目标

1. 支持本地完整开发、测试、演示。
2. 支持未来部署到甲方提供的运行环境。
3. 支持 H5-first 的多端页面。
4. 支持数据统计分析类看板项目。
5. 支持简单业务系统项目。
6. 支持 AI 增强能力的接口和边界设计。
7. 支持个体运营能力的模块骨架。
8. 使用 OpenSpec 管控底座开发过程。
9. 使用 requirements 保存需求资产和追溯关系。
10. 对 Codex、Claude Code、Trae、WorkBuddy 等 AI 编程工具友好。

## 技术约束

- 使用 Next.js App Router、TypeScript、pnpm、Tailwind CSS。
- 使用 Drizzle ORM，SQLite 作为本地默认数据库。
- 预留 PostgreSQL 生产部署能力，但 Foundation MVP 不启用 PostgreSQL 实现。
- 使用 Zod 校验所有外部输入。
- 使用 Vitest 和 Playwright 建立测试基础。
- 不引入微服务、Kubernetes、复杂低代码运行时或强云依赖。

## 协作约束

所有重大能力开发必须先建立 OpenSpec change，再落地代码，并同步更新 requirements 追溯矩阵。
