import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { SideNav } from "./side-nav";

export function AppShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-border bg-white px-4 py-5 lg:block">
        <Link href="/admin" className="flex items-center gap-3 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold">Nobody Base</span>
            <span className="block text-xs text-muted-foreground">Work</span>
          </span>
        </Link>
        <div className="mt-8">
          <SideNav />
        </div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-border bg-white/95 px-5 py-4 backdrop-blur lg:hidden">
          <Link href="/admin" className="text-sm font-semibold">
            Nobody Base Work
          </Link>
        </header>
        <div className="mx-auto max-w-6xl px-5 py-8">{children}</div>
      </div>
    </div>
  );
}
