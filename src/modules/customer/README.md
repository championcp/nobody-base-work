# customer

Customer Reference Module 是底座中的示例级业务模块，用于展示如何按标准流程开发一个轻量业务能力。

## 做什么

1. 客户列表。
2. 新增客户。
3. 客户状态：`lead`、`active`、`inactive`。
4. 字段：姓名、手机号、来源、备注、状态。
5. Zod 校验、service 层、repository 层、API、管理端页面和测试。

## 不做什么

1. 不做完整 CRM。
2. 不做客户跟进记录。
3. 不做权限和用户体系。
4. 不做导入导出。
5. 不做商机、订单和销售漏斗。
6. 不做自动化触达。

## 文件

- `types.ts`：类型定义。
- `schema.ts`：Zod schema。
- `service.ts`：业务规则和输入校验。
- `repository.ts`：Drizzle 数据访问。
- `README.md`：模块边界说明。
