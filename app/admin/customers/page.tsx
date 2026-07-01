import { CustomerReferenceClient } from "./customer-reference-client";

export default function CustomersPage() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-muted-foreground">Reference Module</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">
          客户管理参考模块
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
          这是底座内置的业务开发样板，用于展示需求、OpenSpec、数据库、service、API、页面、测试和追溯矩阵的完整闭环。
        </p>
      </section>
      <CustomerReferenceClient />
    </main>
  );
}
