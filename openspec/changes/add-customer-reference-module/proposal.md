# Proposal: add-customer-reference-module

## 为什么要做

当前底座已经具备工程、规范、模板和 guard，但还缺少一个完整参考业务模块来证明后续定制开发应如何落地。客户管理是轻量业务系统中常见且边界清晰的场景，适合作为示例级模块验证完整闭环。

## 解决的问题

1. 为后续业务开发提供可复制的标准实现样板。
2. 验证 requirements、OpenSpec、数据库 schema、service、API、页面、测试和 traceability 的全链路。
3. 展示页面不直接访问数据库、业务逻辑进入 service、外部输入使用 Zod 校验的标准做法。

## 范围

1. 新增 Customer Reference Module。
2. 新增 `customers` PostgreSQL 表。
3. 新增 `/admin/customers` 管理端页面。
4. 新增 `/api/customers` API。
5. 新增 service、API、E2E 测试。
6. 更新导航、README、traceability。

## 不做什么

1. 不做完整 CRM。
2. 不做客户跟进记录。
3. 不做权限和用户体系。
4. 不做导入导出。
5. 不做销售漏斗、商机、订单和自动化触达。
6. 不接外部平台或 AI 自动推荐。

## 风险

1. 该模块仅是参考样板，不应被包装成底座默认完整业务能力。
2. 数据库新增表需要运行 `pnpm db:migrate` 后本地可用。
