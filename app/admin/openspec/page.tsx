import { StatusStrip } from "@/src/components/status-strip";

const items = [
  { label: "Change", value: "init-nobody-base-work-foundation" },
  { label: "Proposal", value: "完成" },
  { label: "Design", value: "完成" },
  { label: "Tasks", value: "待验证" },
];

export default function OpenSpecPage() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-muted-foreground">OpenSpec</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">规格治理</h1>
      </section>
      <StatusStrip items={items} />
    </main>
  );
}
