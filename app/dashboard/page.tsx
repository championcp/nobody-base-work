import { EchartsPlaceholder } from "@/src/components/charts/echarts-placeholder";
import { StatusStrip } from "@/src/components/status-strip";

const items = [
  { label: "Metric", value: "mock" },
  { label: "Report", value: "mock" },
  { label: "AI Summary", value: "mock" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-8">
      <section className="mx-auto max-w-6xl space-y-6">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">数据看板</h1>
        </div>
        <StatusStrip items={items} />
        <EchartsPlaceholder />
      </section>
    </main>
  );
}
