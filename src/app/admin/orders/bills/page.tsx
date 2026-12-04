"use client";

import { ArrowLeft, Download, Printer } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { formatInr, formatOrderDate } from "@/lib/format";

export default function AdminMonthlyBillsPage() {
  const { orders } = useStore();
  const [selectedMonth, setSelectedMonth] = useState<string>("ALL");

  const paidOrders = useMemo(
    () =>
      orders.filter((o) => o.paymentStatus === "PAID" || o.paymentStatus === "REFUNDED"),
    [orders]
  );

  const monthOptions = useMemo(() => {
    const set = new Set<string>();
    for (const o of paidOrders) {
      set.add(o.createdAt.slice(0, 7));
    }
    return Array.from(set).sort().reverse();
  }, [paidOrders]);

  const visibleOrders = useMemo(
    () =>
      selectedMonth === "ALL"
        ? paidOrders
        : paidOrders.filter((o) => o.createdAt.startsWith(selectedMonth)),
    [paidOrders, selectedMonth]
  );

  const netPaidTotal = useMemo(
    () =>
      visibleOrders
        .filter((o) => o.status !== "CANCELLED")
        .reduce((sum, o) => sum + o.totalAmount, 0),
    [visibleOrders]
  );

  const handleDownloadCsv = () => {
    const header = [
      "Invoice Number",
      "Order Number",
      "Date",
      "Customer",
      "City",
      "State",
      "Status",
      "Payment Status",
      "Shipping",
      "Total Paid (INR)",
    ];
    const rows = visibleOrders.map((o) => [
      o.invoiceNumber,
      o.orderNumber,
      formatOrderDate(o.createdAt),
      `"${o.customerName.replace(/"/g, '""')}"`,
      `"${o.shippingAddress.city.replace(/"/g, '""')}"`,
      `"${o.shippingAddress.state.replace(/"/g, '""')}"`,
      o.status,
      o.paymentStatus,
      "Free",
      String(o.totalAmount),
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `the-iconic-bags-monthly-bills-${selectedMonth}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell
      title="Monthly Plain Bills Summary"
      description="Download or print monthly plain billing statements (IB/ invoice numbers, itemized prepaid totals)."
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-berry bg-cream text-ink text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] hover:bg-berry hover:text-blush transition-colors min-h-[38px]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CSV</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] hover:bg-ink transition-colors min-h-[38px]"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Summary</span>
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted hover:text-ink"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Orders</span>
          </Link>

          <div className="flex items-center gap-2">
            <label htmlFor="bills-month" className="text-xs font-semibold text-muted">
              Filter Month:
            </label>
            <select
              id="bills-month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="h-10 px-3 bg-elevated border border-line text-xs rounded-[2px]"
            >
              <option value="ALL">All Months ({paidOrders.length} bills)</option>
              {monthOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-elevated border border-line rounded-[2px] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-4">
            <div>
              <h2 className="font-serif text-2xl text-ink">
                Plain Billing Statement ({selectedMonth === "ALL" ? "All Records" : selectedMonth})
              </h2>
              <p className="text-xs text-muted">
                Plain commercial invoices issued by The Iconic Bags · Shipping free on all orders
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                Net Active Collected Total
              </p>
              <p className="font-serif text-2xl text-berry tabular-nums">
                {formatInr(netPaidTotal)}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-y border-line text-[11px] uppercase tracking-[0.14em] text-muted bg-cream/50">
                  <th className="py-3 px-4 font-semibold">Invoice #</th>
                  <th className="py-3 px-4 font-semibold">Order #</th>
                  <th className="py-3 px-4 font-semibold">Date</th>
                  <th className="py-3 px-4 font-semibold">Customer</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Amount Paid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visibleOrders.map((o) => (
                  <tr key={o.id} className="tabular-nums">
                    <td className="py-3 px-4 font-medium text-ink">
                      <Link
                        href={`/admin/orders/${o.id}/invoice`}
                        className="text-berry underline underline-offset-4 hover:text-ink"
                      >
                        {o.invoiceNumber}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-xs text-muted">{o.orderNumber}</td>
                    <td className="py-3 px-4 text-xs text-muted">
                      {formatOrderDate(o.createdAt)}
                    </td>
                    <td className="py-3 px-4">
                      {o.customerName} ({o.shippingAddress.city})
                    </td>
                    <td className="py-3 px-4 text-xs">
                      {o.status} ({o.paymentStatus})
                    </td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {formatInr(o.totalAmount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
