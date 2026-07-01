import { EchartsPlaceholder } from "@/src/components/charts/echarts-placeholder";

export default function AdminDashboardPage() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-muted-foreground">Analytics</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">看板配置</h1>
      </section>
      <EchartsPlaceholder />
    </main>
  );
}
