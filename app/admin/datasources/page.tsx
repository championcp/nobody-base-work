const sources = [
  "Excel",
  "CSV",
  "JSON",
  "Database",
  "API",
];

export default function DataSourcesPage() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-muted-foreground">Datasource</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">数据来源</h1>
      </section>
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {sources.map((source) => (
          <div key={source} className="rounded-md border border-border bg-white p-4">
            <p className="text-sm font-semibold">{source}</p>
            <p className="mt-2 text-sm text-muted-foreground">pending</p>
          </div>
        ))}
      </section>
    </main>
  );
}
