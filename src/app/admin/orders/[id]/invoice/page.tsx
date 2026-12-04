"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { PlainInvoiceDocument } from "@/components/PlainInvoiceDocument";
import { useStore } from "@/components/StoreProvider";

export default function AdminOrderInvoicePage() {
  const params = useParams<{ id: string }>();
  const { orders, settings } = useStore();
  const order = orders.find((o) => o.id === params.id || o.orderNumber === params.id);

  if (!order) {
    return (
      <AdminShell title="Invoice Not Found">
        <div className="bg-elevated border border-line rounded-[2px] p-10 text-center space-y-4">
          <p className="text-sm text-muted">Order not found.</p>
          <Link
            href="/admin/orders"
            className="inline-flex items-center justify-center min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-widest rounded-[2px]"
          >
            Back to Orders
          </Link>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell title={`Invoice ${order.invoiceNumber}`}>
      <PlainInvoiceDocument
        order={order}
        settings={settings}
        backHref={`/admin/orders/${order.id}`}
        backLabel={`Back to Order ${order.orderNumber}`}
      />
    </AdminShell>
  );
}
