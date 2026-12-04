"use client";

import { Mail, Phone, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { formatInr, formatOrderDate } from "@/lib/format";

interface CustomerRow {
  email: string;
  name: string;
  phone: string;
  city: string;
  state: string;
  orderCount: number;
  totalSpent: number;
  lastOrderAt: string;
  lastOrderId: string;
  lastOrderNumber: string;
}

export default function AdminCustomersPage() {
  const { orders, customer } = useStore();
  const [search, setSearch] = useState("");

  const customers = useMemo(() => {
    const map = new Map<string, CustomerRow>();

    for (const order of orders) {
      const key = order.customerEmail.toLowerCase();
      const existing = map.get(key);
      const isActivePaid = order.paymentStatus === "PAID" && order.status !== "CANCELLED";

      if (!existing) {
        map.set(key, {
          email: order.customerEmail,
          name: order.customerName,
          phone: order.customerPhone,
          city: order.shippingAddress.city,
          state: order.shippingAddress.state,
          orderCount: 1,
          totalSpent: isActivePaid ? order.totalAmount : 0,
          lastOrderAt: order.createdAt,
          lastOrderId: order.id,
          lastOrderNumber: order.orderNumber,
        });
      } else {
        existing.orderCount += 1;
        if (isActivePaid) existing.totalSpent += order.totalAmount;
        if (order.createdAt > existing.lastOrderAt) {
          existing.lastOrderAt = order.createdAt;
          existing.lastOrderId = order.id;
          existing.lastOrderNumber = order.orderNumber;
        }
      }
    }

    if (customer && !map.has(customer.email.toLowerCase())) {
      map.set(customer.email.toLowerCase(), {
        email: customer.email,
        name: customer.name,
        phone: customer.phone,
        city: customer.addresses[0]?.city ?? "—",
        state: customer.addresses[0]?.state ?? "",
        orderCount: 0,
        totalSpent: 0,
        lastOrderAt: "",
        lastOrderId: "",
        lastOrderNumber: "No orders yet",
      });
    }

    const q = search.trim().toLowerCase();
    return Array.from(map.values()).filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.city.toLowerCase().includes(q)
    );
  }, [orders, customer, search]);

  return (
    <AdminShell
      title="Customers"
      description="Directory of ordering customers, locations, order totals, and latest orders."
    >
      <div className="space-y-5">
        <div className="bg-elevated border border-line rounded-[2px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers by name, email, phone, or city..."
              className="w-full h-10 pl-9 pr-3 bg-blush border border-line text-xs rounded-[2px]"
            />
          </div>
          <p className="text-xs font-semibold text-muted tabular-nums">
            {customers.length} customer record{customers.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="bg-elevated border border-line rounded-[2px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-cream/60 border-b border-line text-[11px] uppercase tracking-[0.14em] text-muted">
                  <th className="py-3 px-4 font-semibold">Customer</th>
                  <th className="py-3 px-4 font-semibold">Contact</th>
                  <th className="py-3 px-4 font-semibold">Location</th>
                  <th className="py-3 px-4 font-semibold">Orders</th>
                  <th className="py-3 px-4 font-semibold">Lifetime Paid</th>
                  <th className="py-3 px-4 font-semibold text-right">Latest Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {customers.map((c) => (
                  <tr key={c.email} className="hover:bg-blush/60">
                    <td className="py-3.5 px-4 font-medium text-ink">{c.name}</td>
                    <td className="py-3.5 px-4 text-xs text-muted space-y-0.5">
                      <p className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-berry" />
                        <span>{c.email}</span>
                      </p>
                      <p className="flex items-center gap-1.5 tabular-nums">
                        <Phone className="w-3.5 h-3.5 text-berry" />
                        <span>{c.phone}</span>
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-ink">
                      {c.city}
                      {c.state ? `, ${c.state}` : ""}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-ink tabular-nums">
                      {c.orderCount}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-berry tabular-nums">
                      {formatInr(c.totalSpent)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-xs">
                      {c.lastOrderId ? (
                        <Link
                          href={`/admin/orders/${c.lastOrderId}`}
                          className="text-berry font-semibold underline underline-offset-4 hover:text-ink"
                        >
                          {c.lastOrderNumber} · {formatOrderDate(c.lastOrderAt)}
                        </Link>
                      ) : (
                        <span className="text-muted">Registered only</span>
                      )}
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
