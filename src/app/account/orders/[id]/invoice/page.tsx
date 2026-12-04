"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PlainInvoiceDocument } from "@/components/PlainInvoiceDocument";
import { useStore } from "@/components/StoreProvider";

export default function PlainInvoicePage() {
  const params = useParams<{ id: string }>();
  const { orders, settings } = useStore();

  const order = orders.find(
    (o) => o.id === params.id || o.orderNumber === params.id
  );

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-ink">Invoice not found</h1>
        <Link
          href="/account"
          className="inline-flex items-center justify-center min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-widest rounded-[2px]"
        >
          Back to Account
        </Link>
      </div>
    );
  }

  return (
    <PlainInvoiceDocument
      order={order}
      settings={settings}
      backHref={`/account/orders/${order.id}`}
      backLabel={`Back to Order ${order.orderNumber}`}
    />
  );
}
