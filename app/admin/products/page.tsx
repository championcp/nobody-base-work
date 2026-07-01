import { DataTablePlaceholder } from "@/src/components/tables/data-table-placeholder";

const rows = [
  { id: "PROD-001", title: "咨询服务", status: "draft" },
  { id: "PROD-002", title: "软件产品", status: "draft" },
];

export default function ProductsPage() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-muted-foreground">Product</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">产品管理</h1>
      </section>
      <DataTablePlaceholder rows={rows} />
    </main>
  );
}
