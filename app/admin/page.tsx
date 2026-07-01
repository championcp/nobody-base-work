import { StatusStrip } from "@/src/components/status-strip";

const foundationItems = [
  { label: "需求资产", value: "已初始化" },
  { label: "OpenSpec", value: "初始 change" },
  { label: "数据库", value: "PostgreSQL schema" },
  { label: "AI", value: "Mock gateway" },
];

export default function AdminPage() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-muted-foreground">Foundation MVP</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">管理工作台</h1>
      </section>

      <StatusStrip items={foundationItems} />

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          ["研发治理", "requirements / openspec / traceability"],
          ["业务骨架", "modules / services / schemas"],
          ["交付基础", "tests / docker / deployment"],
        ].map(([title, value]) => (
          <div key={title} className="rounded-md border border-border bg-white p-5">
            <h2 className="text-base font-semibold">{title}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{value}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
