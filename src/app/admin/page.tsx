"use client";

import {
  AlertTriangle,
  ArrowRight,
  IndianRupee,
  Package,
  Plus,
  ShoppingBag,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { StatusPill } from "@/components/ui/Primitives";
import { formatInr, formatOrderDate } from "@/lib/format";

export default function AdminDashboardPage() {
  const { orders, allProducts, contactMessages, newsletter } = useStore();

  const metrics = useMemo(() => {
    const paidOrders = orders.filter(
      (o) => o.paymentStatus === "PAID" && o.status !== "CANCELLED"
    );
    const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalAmount, 0);
    const pendingFulfilment = orders.filter(
      (o) => o.status === "CONFIRMED" || o.status === "PACKING"
    ).length;

    const uniqueCustomers = new Set(orders.map((o) => o.customerEmail.toLowerCase())).size;

    const lowStockVariants: {
      productId: string;
      productName: string;
      colorName: string;
      stock: number;
    }[] = [];

    for (const p of allProducts) {
      for (const c of p.colors) {
        if (c.stock <= 4) {
          lowStockVariants.push({
            productId: p.id,
            productName: p.name,
            colorName: c.colorName,
            stock: c.stock,
          });
        }
      }
    }

    return {
      totalRevenue,
      paidCount: paidOrders.length,
      pendingFulfilment,
      uniqueCustomers,
      lowStockVariants: lowStockVariants.sort((a, b) => a.stock - b.stock),
    };
  }, [orders, allProducts]);

  // 6-month revenue bar series grounded cleanly in sample & live mock state
  const chartMonths = useMemo(() => {
    const octRevenue = orders
      .filter((o) => o.createdAt.startsWith("2026-10") && o.paymentStatus === "PAID")
      .reduce((s, o) => s + o.totalAmount, 0);
    const novRevenue = orders
      .filter(
        (o) =>
          o.createdAt.startsWith("2026-11") &&
          o.paymentStatus === "PAID" &&
          o.status !== "CANCELLED"
      )
      .reduce((s, o) => s + o.totalAmount, 0);
    const decRevenue = orders
      .filter(
        (o) =>
          o.createdAt.startsWith("2026-12") &&
          o.paymentStatus === "PAID" &&
          o.status !== "CANCELLED"
      )
      .reduce((s, o) => s + o.totalAmount, 0);

    const series = [
      { label: "Jul (Sample)", amount: 18400 },
      { label: "Aug (Sample)", amount: 24900 },
      { label: "Sep (Sample)", amount: 21500 },
      { label: "Oct", amount: Math.max(octRevenue, 3499) },
      { label: "Nov", amount: Math.max(novRevenue, 2399) },
      { label: "Dec (Live Preview)", amount: Math.max(decRevenue, 5398) },
    ];
    const maxVal = Math.max(...series.map((d) => d.amount), 1);
    return series.map((d) => ({
      ...d,
      pct: Math.round((d.amount / maxVal) * 100),
    }));
  }, [orders]);

  return (
    <AdminShell
      title="Dashboard"
      description="Overview of prepaid sales, fulfilment queue, low-stock variants, and recent store activity."
      actions={
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] hover:bg-ink transition-colors min-h-[38px]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Handbag</span>
        </Link>
      }
    >
      <div className="space-y-8">
        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-elevated border border-line rounded-[2px] p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted uppercase tracking-wider font-semibold">
              <span>Net Prepaid Revenue</span>
              <IndianRupee className="w-4 h-4 text-berry" />
            </div>
            <p className="font-serif text-3xl text-ink tabular-nums">
              {formatInr(metrics.totalRevenue)}
            </p>
            <p className="text-xs text-muted">
              Across {metrics.paidCount} active paid orders (Free shipping)
            </p>
          </div>

          <div className="bg-elevated border border-line rounded-[2px] p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted uppercase tracking-wider font-semibold">
              <span>Orders to Dispatch</span>
              <ShoppingBag className="w-4 h-4 text-berry" />
            </div>
            <p className="font-serif text-3xl text-ink tabular-nums">
              {metrics.pendingFulfilment}
            </p>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-berry hover:underline"
            >
              <span>Process Confirmed & Packing</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="bg-elevated border border-line rounded-[2px] p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted uppercase tracking-wider font-semibold">
              <span>Catalog Silhouettes</span>
              <Package className="w-4 h-4 text-berry" />
            </div>
            <p className="font-serif text-3xl text-ink tabular-nums">
              {allProducts.filter((p) => p.isActive).length}{" "}
              <span className="text-sm font-sans text-muted font-normal">
                / {allProducts.length} total
              </span>
            </p>
            <p className="text-xs text-muted">
              {metrics.lowStockVariants.length} colour variants low or sold out
            </p>
          </div>

          <div className="bg-elevated border border-line rounded-[2px] p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted uppercase tracking-wider font-semibold">
              <span>Audience & Concierge</span>
              <Users className="w-4 h-4 text-berry" />
            </div>
            <p className="font-serif text-3xl text-ink tabular-nums">
              {newsletter.length}{" "}
              <span className="text-sm font-sans text-muted font-normal">
                subscribers
              </span>
            </p>
            <p className="text-xs text-muted">
              {metrics.uniqueCustomers} ordering customers ·{" "}
              {contactMessages.filter((m) => (m.status ?? "NEW") === "NEW").length} unread messages
            </p>
          </div>
        </div>

        {/* Chart & Low Stock Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Revenue Trend Chart */}
          <section className="lg:col-span-7 bg-elevated border border-line rounded-[2px] p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Sample Analytics Preview
                </p>
                <h2 className="font-serif text-xl text-ink">
                  Monthly Prepaid Order Revenue
                </h2>
              </div>
              <Link
                href="/admin/orders/bills"
                className="text-xs font-semibold text-berry underline underline-offset-4 hover:text-ink"
              >
                Monthly Bills
              </Link>
            </div>

            <div className="h-56 flex items-end gap-3 sm:gap-5 pt-6 px-2 border-b border-line pb-4">
              {chartMonths.map((m) => (
                <div
                  key={m.label}
                  className="flex-1 flex flex-col items-center justify-end h-full gap-2"
                >
                  <span className="text-[10px] font-semibold text-muted tabular-nums">
                    {formatInr(m.amount)}
                  </span>
                  <div className="w-full max-w-[44px] flex-1 flex items-end">
                    <div
                      className="w-full bg-berry/90 hover:bg-ink transition-colors rounded-t-[2px]"
                      style={{ height: `${Math.max(12, m.pct)}%` }}
                      title={`${m.label}: ${formatInr(m.amount)}`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-6 gap-2 text-center text-[11px] font-medium text-muted">
              {chartMonths.map((m) => (
                <span key={m.label} className="truncate">
                  {m.label.replace(" (Sample)", "").replace(" (Live Preview)", "*")}
                </span>
              ))}
            </div>
          </section>

          {/* Low-Stock Shades */}
          <section className="lg:col-span-5 bg-elevated border border-line rounded-[2px] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-berry" />
                <h2 className="font-serif text-xl text-ink">Stock Attention</h2>
              </div>
              <Link
                href="/admin/products"
                className="text-xs font-semibold text-berry underline"
              >
                Manage All
              </Link>
            </div>

            {metrics.lowStockVariants.length === 0 ? (
              <p className="text-sm text-muted py-6 text-center">
                All handbag variants are well stocked.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {metrics.lowStockVariants.slice(0, 6).map((item) => (
                  <li
                    key={`${item.productId}-${item.colorName}`}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/admin/products/${item.productId}`}
                        className="font-medium text-ink hover:text-berry truncate block"
                      >
                        {item.productName}
                      </Link>
                      <p className="text-xs text-muted">{item.colorName}</p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-[2px] shrink-0 ${
                        item.stock === 0
                          ? "bg-ink text-blush"
                          : "bg-cream border border-berry/40 text-berry"
                      }`}
                    >
                      {item.stock === 0 ? "Sold Out" : `${item.stock} left`}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Recent Orders Table */}
        <section className="bg-elevated border border-line rounded-[2px] overflow-hidden">
          <div className="px-6 py-4 border-b border-line flex items-center justify-between gap-2">
            <h2 className="font-serif text-xl text-ink">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-xs font-semibold uppercase tracking-wider text-berry hover:underline"
            >
              View All Orders
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-cream/60 border-b border-line text-[11px] uppercase tracking-[0.14em] text-muted">
                  <th className="py-3 px-4 font-semibold">Order #</th>
                  <th className="py-3 px-4 font-semibold">Date</th>
                  <th className="py-3 px-4 font-semibold">Customer</th>
                  <th className="py-3 px-4 font-semibold">Total</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {orders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="hover:bg-blush/60">
                    <td className="py-3 px-4 font-semibold text-ink tabular-nums">
                      {order.orderNumber}
                    </td>
                    <td className="py-3 px-4 text-xs text-muted">
                      {formatOrderDate(order.createdAt)}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-ink">{order.customerName}</p>
                      <p className="text-xs text-muted">{order.shippingAddress.city}</p>
                    </td>
                    <td className="py-3 px-4 font-semibold text-ink tabular-nums">
                      {formatInr(order.totalAmount)}
                    </td>
                    <td className="py-3 px-4">
                      <StatusPill status={order.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-xs font-semibold text-berry underline underline-offset-4 hover:text-ink"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
