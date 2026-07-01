"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { Button } from "@/src/components/ui/button";

type CustomerStatus = "lead" | "active" | "inactive";

type Customer = {
  id: string;
  name: string;
  phone: string;
  source: string | null;
  note: string | null;
  status: CustomerStatus;
};

const statusLabels: Record<CustomerStatus, string> = {
  lead: "线索",
  active: "成交",
  inactive: "停用",
};

const initialForm = {
  name: "",
  phone: "",
  source: "",
  note: "",
  status: "lead" as CustomerStatus,
};

export function CustomerReferenceClient() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const totalLabel = useMemo(() => `${customers.length} 条客户记录`, [customers]);

  async function fetchCustomers() {
    const response = await fetch("/api/customers");
    const payload = (await response.json()) as { data?: Customer[] };
    return payload.data ?? [];
  }

  async function loadCustomers() {
    setLoading(true);
    setMessage("");
    try {
      setCustomers(await fetchCustomers());
    } catch {
      setMessage("客户数据暂时无法加载，请确认已运行 pnpm db:migrate。");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let ignore = false;

    fetchCustomers()
      .then((data) => {
        if (!ignore) {
          setCustomers(data);
        }
      })
      .catch(() => {
        if (!ignore) {
          setMessage("客户数据暂时无法加载，请确认已运行 pnpm db:migrate。");
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function submitCustomer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          source: form.source || undefined,
          note: form.note || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error("create_failed");
      }

      const payload = (await response.json()) as { data: Customer };
      setCustomers((current) => [payload.data, ...current]);
      setForm(initialForm);
      setMessage("客户已创建。");
    } catch {
      setMessage("创建失败，请检查输入或数据库状态。");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
      <form
        onSubmit={submitCustomer}
        className="space-y-4 rounded-md border border-border bg-white p-5"
      >
        <div>
          <h2 className="text-base font-semibold">新增客户</h2>
          <p className="mt-1 text-sm text-muted-foreground">最小表单，仅用于参考实现。</p>
        </div>

        <label className="block text-sm font-medium">
          姓名
          <input
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="mt-2 h-10 w-full rounded-md border border-border px-3 text-sm"
            placeholder="张三"
          />
        </label>

        <label className="block text-sm font-medium">
          手机号
          <input
            required
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            className="mt-2 h-10 w-full rounded-md border border-border px-3 text-sm"
            placeholder="13800138000"
          />
        </label>

        <label className="block text-sm font-medium">
          来源
          <input
            value={form.source}
            onChange={(event) => setForm({ ...form, source: event.target.value })}
            className="mt-2 h-10 w-full rounded-md border border-border px-3 text-sm"
            placeholder="线下咨询"
          />
        </label>

        <label className="block text-sm font-medium">
          状态
          <select
            value={form.status}
            onChange={(event) =>
              setForm({ ...form, status: event.target.value as CustomerStatus })
            }
            className="mt-2 h-10 w-full rounded-md border border-border px-3 text-sm"
          >
            <option value="lead">线索</option>
            <option value="active">成交</option>
            <option value="inactive">停用</option>
          </select>
        </label>

        <label className="block text-sm font-medium">
          备注
          <textarea
            value={form.note}
            onChange={(event) => setForm({ ...form, note: event.target.value })}
            className="mt-2 min-h-24 w-full rounded-md border border-border px-3 py-2 text-sm"
            placeholder="补充说明"
          />
        </label>

        <Button type="submit" disabled={submitting}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          {submitting ? "提交中" : "创建客户"}
        </Button>
      </form>

      <div className="rounded-md border border-border bg-white">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="text-base font-semibold">客户列表</h2>
            <p className="mt-1 text-sm text-muted-foreground">{totalLabel}</p>
          </div>
          <Button type="button" variant="secondary" size="sm" onClick={loadCustomers}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            刷新
          </Button>
        </div>

        {message ? (
          <p className="border-b border-border px-5 py-3 text-sm text-muted-foreground">
            {message}
          </p>
        ) : null}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-secondary text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">姓名</th>
                <th className="px-5 py-3 font-medium">手机号</th>
                <th className="px-5 py-3 font-medium">来源</th>
                <th className="px-5 py-3 font-medium">状态</th>
                <th className="px-5 py-3 font-medium">备注</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-muted-foreground">
                    加载中
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-muted-foreground">
                    暂无客户
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr key={customer.id} className="border-t border-border">
                    <td className="px-5 py-3 font-medium">{customer.name}</td>
                    <td className="px-5 py-3">{customer.phone}</td>
                    <td className="px-5 py-3">{customer.source ?? "-"}</td>
                    <td className="px-5 py-3">{statusLabels[customer.status]}</td>
                    <td className="px-5 py-3">{customer.note ?? "-"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
