import { DataTablePlaceholder } from "@/src/components/tables/data-table-placeholder";

const rows = [
  { id: "SRC-0001", title: "初始启动提示词", status: "raw" },
  { id: "REQ-0001", title: "Foundation MVP", status: "parsed" },
  { id: "DEC-0001", title: "架构边界", status: "accepted" },
];

export default function RequirementsPage() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-muted-foreground">Requirements</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">需求资产</h1>
      </section>
      <DataTablePlaceholder rows={rows} />
    </main>
  );
}
