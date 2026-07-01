# Design: Customer Reference Module

## 设计结论

新增一个最小客户管理参考模块，采用 `schema/types/service/repository` 分层。API route 调用 service，service 使用 Zod 校验并通过 repository 访问数据库，页面只通过 HTTP API 获取和新增客户。

## 目录和模块

```text
src/modules/customer/
├─ types.ts
├─ schema.ts
├─ service.ts
├─ repository.ts
└─ README.md

app/api/customers/route.ts
app/admin/customers/page.tsx
app/admin/customers/customer-reference-client.tsx
```

## 数据结构

新增 `customers` 表：

- `id`
- `name`
- `phone`
- `source`
- `note`
- `status`: `lead | active | inactive`
- `metadata`
- `created_at`
- `updated_at`

本阶段不增加唯一约束，避免示例数据和客户真实数据规则过早固化。

## 接口

### `GET /api/customers`

请求参数：

- `status` 可选：`lead | active | inactive`

返回结构：

```json
{
  "ok": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "phone": "string",
      "source": "string | null",
      "note": "string | null",
      "status": "lead",
      "createdAt": "string",
      "updatedAt": "string"
    }
  ]
}
```

### `POST /api/customers`

请求体：

```json
{
  "name": "张三",
  "phone": "13800138000",
  "source": "线下咨询",
  "note": "参考模块示例",
  "status": "lead"
}
```

返回结构：

```json
{
  "ok": true,
  "data": {
    "id": "string",
    "name": "张三",
    "phone": "13800138000",
    "source": "线下咨询",
    "note": "参考模块示例",
    "status": "lead",
    "createdAt": "string",
    "updatedAt": "string"
  }
}
```

## 兼容性和影响范围

这是新增模块和新增表，不改变既有 API、页面和模块行为。

## 安全边界

1. API route 使用 Zod 校验 query 和 body。
2. 页面不导入数据库 client。
3. 数据库访问只在 repository 层。
4. 不写入密钥或外部平台配置。
5. 不执行高风险外部操作。

## 测试策略

1. service 单元测试使用内存 repository。
2. API 测试使用 PostgreSQL migration 后的 `customers` 表。
3. E2E 测试访问 `/admin/customers`，验证页面和表单可见。
4. 运行 `pnpm guard`、`pnpm lint`、`pnpm typecheck`、`pnpm test`、`pnpm test:api`、`pnpm test:e2e`、`pnpm build`。

## 回滚策略

回滚代码即可移除参考模块。若本地已运行 `pnpm db:migrate`，PostgreSQL 中可能保留 `customers` 表，可通过 `pnpm db:reset` 清理本地数据库。
