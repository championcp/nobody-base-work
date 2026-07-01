import Link from "next/link";
import { Button } from "@/src/components/ui/button";

export default function H5Page() {
  return (
    <main className="min-h-screen bg-background px-5 py-6">
      <section className="mx-auto flex max-w-md flex-col gap-5">
        <div>
          <p className="text-sm font-medium text-muted-foreground">H5 First</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">H5 工作台</h1>
        </div>
        <div className="rounded-md border border-border bg-white p-5">
          <p className="text-base font-semibold">Nobody Base Work</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            移动端入口已预留，后续承载客户侧页面、内容页和轻量业务流程。
          </p>
        </div>
        <Button asChild>
          <Link href="/admin">进入管理端</Link>
        </Button>
      </section>
    </main>
  );
}
