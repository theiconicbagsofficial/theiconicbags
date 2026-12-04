"use client";

import { Download, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { formatOrderDate } from "@/lib/format";

export default function AdminNewsletterPage() {
  const { newsletter } = useStore();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return newsletter.filter((sub) => !q || sub.email.toLowerCase().includes(q));
  }, [newsletter, search]);

  const handleExportCsv = () => {
    const header = "ID,Email,Subscribed Date\n";
    const rows = filtered
      .map((s) => `${s.id},"${s.email}",${s.createdAt}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "the-iconic-bags-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell
      title="Newsletter Subscribers"
      description="Email addresses collected from the storefront dispatch sign-up section."
      actions={
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] hover:bg-ink transition-colors min-h-[38px]"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download CSV</span>
        </button>
      }
    >
      <div className="space-y-5">
        <div className="bg-elevated border border-line rounded-[2px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter subscribers by email..."
              className="w-full h-10 pl-9 pr-3 bg-blush border border-line text-xs rounded-[2px]"
            />
          </div>
          <p className="text-xs font-semibold text-muted tabular-nums">
            {filtered.length} subscriber{filtered.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="bg-elevated border border-line rounded-[2px] overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-cream/60 border-b border-line text-[11px] uppercase tracking-[0.14em] text-muted">
                <th className="py-3 px-4 font-semibold">Email Address</th>
                <th className="py-3 px-4 font-semibold">Subscribed On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((sub) => (
                <tr key={sub.id} className="hover:bg-blush/50">
                  <td className="py-3 px-4 font-medium text-ink">{sub.email}</td>
                  <td className="py-3 px-4 text-xs text-muted">
                    {formatOrderDate(sub.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
