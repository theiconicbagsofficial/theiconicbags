"use client";

import { CheckCircle2, FileText, PackageCheck, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useStore } from "@/components/StoreProvider";
import { formatInr, formatOrderDate } from "@/lib/format";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");
  const { orders } = useStore();

  const order = orders.find((o) => o.orderNumber === orderNumber) ?? orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-ink mb-3">Order confirmed</h1>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center px-6 py-3 bg-berry text-blush text-xs font-semibold uppercase tracking-widest rounded-[2px]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6">
        <div className="flex items-start gap-4 pb-6 border-b border-line">
          <div className="w-12 h-12 bg-berry text-blush rounded-[2px] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Order Confirmed · Preview Mode
            </p>
            <h1 className="font-serif text-3xl text-ink mt-1">
              Thank you, {order.customerName}
            </h1>
            <p className="text-sm text-muted mt-1.5">
              Your prepaid order <strong className="text-ink">{order.orderNumber}</strong>{" "}
              was confirmed on {formatOrderDate(order.createdAt)}.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
          <div className="bg-blush border border-line p-4 rounded-[2px] space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              Order Details
            </p>
            <p className="text-ink font-semibold">{order.orderNumber}</p>
            <p className="text-muted text-xs">Invoice: {order.invoiceNumber}</p>
            <p className="text-muted text-xs">Payment: Prepaid (Simulated)</p>
          </div>
          <div className="bg-blush border border-line p-4 rounded-[2px] space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              Shipping Destination
            </p>
            <p className="text-ink font-medium">{order.shippingAddress.fullName}</p>
            <p className="text-muted text-xs">
              {order.shippingAddress.line1}, {order.shippingAddress.city},{" "}
              {order.shippingAddress.state} — {order.shippingAddress.pincode}
            </p>
          </div>
        </div>

        <div className="border border-line rounded-[2px] divide-y divide-line">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="p-4 flex items-center justify-between gap-4 text-sm"
            >
              <div>
                <p className="font-medium text-ink">{item.productName}</p>
                <p className="text-xs text-muted">
                  {item.colorName} · Qty {item.quantity}
                </p>
              </div>
              <p className="font-semibold text-ink tabular-nums">
                {formatInr(item.lineTotal)}
              </p>
            </div>
          ))}
          <div className="p-4 bg-cream/60 space-y-1.5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span className="font-semibold text-berry">Free</span>
            </div>
            <div className="flex justify-between font-bold text-ink text-base">
              <span>Total Paid</span>
              <span className="tabular-nums">{formatInr(order.totalAmount)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <Link
            href={`/account/orders/${order.id}`}
            className="min-h-[44px] px-4 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-ink transition-colors"
          >
            <PackageCheck className="w-4 h-4" />
            <span>View Order</span>
          </Link>
          <Link
            href={`/account/orders/${order.id}/invoice`}
            className="min-h-[44px] px-4 border border-berry bg-blush text-ink text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-cream transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Plain Invoice</span>
          </Link>
          <Link
            href="/shop"
            className="min-h-[44px] px-4 border border-line bg-elevated text-ink text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-cream transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Keep Shopping</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-3xl mx-auto px-4 py-16 text-sm text-muted">
          Loading confirmation...
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
