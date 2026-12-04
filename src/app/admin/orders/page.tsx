"use client";

import { CheckSquare, FileText, PackageCheck, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { StatusPill } from "@/components/ui/Primitives";
import { formatInr, formatOrderDate } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

const STATUS_TABS: { value: "ALL" | OrderStatus; label: string }[] = [
  { value: "ALL", label: "All Orders" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "PACKING", label: "Packing" },
  { value: "SHIPPED", label: "Shipped" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "PENDING", label: "Pending" },
  { value: "CANCELLED", label: "Cancelled" },
];

export default function AdminOrdersPage() {
  const { orders, bulkMarkPacking } = useStore();
  const [statusFilter, setStatusFilter] = useState<"ALL" | OrderStatus>("ALL");
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "ALL" && o.status !== statusFilter) return false;
      if (
        q &&
        !o.orderNumber.toLowerCase().includes(q) &&
        !o.invoiceNumber.toLowerCase().includes(q) &&
        !o.customerName.toLowerCase().includes(q) &&
        !o.customerEmail.toLowerCase().includes(q) &&
        !o.customerPhone.includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, statusFilter, search]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllConfirmed = () => {
    const confirmedIds = filteredOrders
      .filter((o) => o.status === "CONFIRMED")
      .map((o) => o.id);
    setSelectedIds(confirmedIds);
  };

  const handleBulkPacking = () => {
    bulkMarkPacking(selectedIds);
    setSelectedIds([]);
  };

  return (
    <AdminShell
      title="Orders & Dispatch"
      description="Inspect prepaid orders, move confirmed orders into packing, record courier tracking details, and view plain invoices."
      actions={
        <Link
          href="/admin/orders/bills"
          className="inline-flex items-center gap-1.5 px-4 py-2 border border-berry bg-cream text-ink text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] hover:bg-berry hover:text-blush transition-colors min-h-[38px]"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Monthly Bills</span>
        </Link>
      }
    >
      <div className="space-y-5">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 flex-wrap">
          {STATUS_TABS.map((tab) => {
            const count =
              tab.value === "ALL"
                ? orders.length
                : orders.filter((o) => o.status === tab.value).length;
            const active = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] border rounded-[2px] transition-colors ${
                  active
                    ? "bg-berry text-blush border-berry"
                    : "bg-elevated text-ink border-line hover:border-berry"
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Search & Bulk Select Action Bar */}
        <div className="bg-elevated border border-line rounded-[2px] p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by IB- order #, invoice #, customer name, or mobile..."
              className="w-full h-10 pl-9 pr-3 bg-blush border border-line text-xs rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={selectAllConfirmed}
              className="h-10 px-3.5 border border-line bg-blush text-xs font-semibold text-ink hover:border-berry rounded-[2px] inline-flex items-center gap-1.5"
            >
              <CheckSquare className="w-3.5 h-3.5 text-berry" />
              <span>Select Confirmed</span>
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={handleBulkPacking}
              className={`h-10 px-4 text-xs font-semibold uppercase tracking-wider rounded-[2px] inline-flex items-center gap-1.5 transition-colors ${
                selectedIds.length > 0
                  ? "bg-berry text-blush hover:bg-ink"
                  : "bg-cream text-muted border border-line cursor-not-allowed"
              }`}
            >
              <PackageCheck className="w-3.5 h-3.5" />
              <span>Move Selected to Packing ({selectedIds.length})</span>
            </button>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-elevated border border-line rounded-[2px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-cream/60 border-b border-line text-[11px] uppercase tracking-[0.14em] text-muted">
                  <th className="py-3 px-4 w-10">Pick</th>
                  <th className="py-3 px-4 font-semibold">Order / Invoice</th>
                  <th className="py-3 px-4 font-semibold">Customer & City</th>
                  <th className="py-3 px-4 font-semibold">Items</th>
                  <th className="py-3 px-4 font-semibold">Prepaid Total</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-sm text-muted">
                      No matching orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const selectable = order.status === "CONFIRMED";
                    const checked = selectedIds.includes(order.id);
                    return (
                      <tr key={order.id} className="hover:bg-blush/60">
                        <td className="py-3.5 px-4">
                          <input
                            type="checkbox"
                            disabled={!selectable}
                            checked={checked}
                            onChange={() => toggleSelect(order.id)}
                            aria-label={`Select order ${order.orderNumber}`}
                            className="w-4 h-4 accent-berry disabled:opacity-35"
                          />
                        </td>
                        <td className="py-3.5 px-4 tabular-nums">
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className="font-semibold text-ink hover:text-berry block"
                          >
                            {order.orderNumber}
                          </Link>
                          <span className="text-[11px] text-muted">
                            {order.invoiceNumber} · {formatOrderDate(order.createdAt)}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-medium text-ink">{order.customerName}</p>
                          <p className="text-xs text-muted">
                            {order.shippingAddress.city}, {order.shippingAddress.state} ·{" "}
                            {order.customerPhone}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-muted">
                          {order.items.map((item) => (
                            <p key={item.id}>
                              {item.quantity} × {item.productName} ({item.colorName})
                            </p>
                          ))}
                        </td>
                        <td className="py-3.5 px-4 tabular-nums">
                          <p className="font-semibold text-ink">
                            {formatInr(order.totalAmount)}
                          </p>
                          <span className="text-[10px] uppercase tracking-wider text-muted">
                            {order.paymentStatus} · Free Ship
                          </span>
                        </td>
                        <td className="py-3.5 px-4 space-y-1">
                          <StatusPill status={order.status} />
                          {order.trackingNumber && (
                            <p className="text-[11px] text-muted font-mono">
                              {order.courierName}: {order.trackingNumber}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                          <Link
                            href={`/admin/orders/${order.id}/invoice`}
                            className="text-xs font-medium text-muted hover:text-ink underline underline-offset-4"
                          >
                            Invoice
                          </Link>
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className="inline-flex items-center px-3 py-1.5 bg-cream border border-berry/40 text-xs font-semibold text-ink hover:bg-berry hover:text-blush rounded-[2px] transition-colors"
                          >
                            Manage
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
