# DEC-0001 Architecture Boundary

## 决策

Foundation MVP 采用单体 Next.js App Router 架构，本地默认 SQLite，业务能力先建立模块骨架，不实现完整业务流程。

## 理由

1. 用户明确要求本地完整开发、测试、演示。
2. 项目目标是研发底座，不是 SaaS、微服务或低代码平台。
3. 单体结构更适合个体开发者和轻量业务系统交付。
4. SQLite 降低本地启动和演示成本。
5. 模块骨架先行可以为后续 OpenSpec 变更保留稳定边界。

## 影响

1. 第一阶段不引入多服务部署和 Kubernetes。
2. 第一阶段不接真实外部平台。
3. 第一阶段 AI 仅使用 mock。
4. 后续新增真实平台、生产数据库、AI 模型接入时必须创建新的 OpenSpec change。
