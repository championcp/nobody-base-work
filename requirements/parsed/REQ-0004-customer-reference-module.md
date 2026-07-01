# REQ-0004 Customer reference module

## 目标

在底座中提供一个最小客户管理参考模块，作为后续定制开发的标准样板。

## 功能需求

1. 提供 `customers` 数据库表。
2. 提供 customer 模块的 types、schema、service、repository 和 README。
3. 支持客户列表。
4. 支持新增客户。
5. 客户状态包括 `lead`、`active`、`inactive`。
6. 客户字段包括姓名、手机号、来源、备注、状态。
7. 提供 `/api/customers` API。
8. 提供 `/admin/customers` 页面。
9. 提供 service、API 和 E2E 测试。
10. 更新 traceability。

## 非功能需求

1. 页面不得直接访问数据库。
2. API 输入必须使用 Zod 校验。
3. service 必须可单元测试。
4. 模块必须标注为 reference module，不得暗示完整 CRM。

## 边界

### 做

1. 最小客户列表和新增。
2. 开发链路参考样板。

### 不做

1. 客户跟进记录。
2. 权限和用户体系。
3. 导入导出。
4. 商机、订单、销售漏斗。
5. 自动化触达。

## 验收口径

1. `pnpm db:migrate` 通过。
2. `pnpm guard` 通过。
3. `pnpm lint` 通过。
4. `pnpm typecheck` 通过。
5. `pnpm test` 通过。
6. `pnpm test:api` 通过。
7. `pnpm test:e2e` 通过。
8. `pnpm build` 通过。
