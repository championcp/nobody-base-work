type StatusStripItem = {
  label: string;
  value: string;
};

export function StatusStrip({ items }: Readonly<{ items: StatusStripItem[] }>) {
  return (
    <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-md border border-border bg-white p-4">
          <p className="text-xs font-medium uppercase text-muted-foreground">
            {item.label}
          </p>
          <p className="mt-2 text-base font-semibold">{item.value}</p>
        </div>
      ))}
    </section>
  );
}
