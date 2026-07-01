import { DataTablePlaceholder } from "@/src/components/tables/data-table-placeholder";

const rows = [
  { id: "CNT-001", title: "公众号选题", status: "idea" },
  { id: "CNT-002", title: "小红书草稿", status: "draft" },
];

export default function ContentPage() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-muted-foreground">Content</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">内容运营</h1>
      </section>
      <DataTablePlaceholder rows={rows} />
    </main>
  );
}
