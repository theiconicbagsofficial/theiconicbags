"use client";

import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Package,
  Truck,
  XCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { StatusPill } from "@/components/ui/Primitives";
import { formatInr, formatOrderDate } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

const STEPS: { status: OrderStatus; label: string }[] = [
  { status: "PENDING", label: "Placed" },
  { status: "CONFIRMED", label: "Confirmed" },
  { status: "PACKING", label: "Packing" },
  { status: "SHIPPED", label: "Shipped" },
  { status: "DELIVERED", label: "Delivered" },
];

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const { orders, cancelOrder } = useStore();
  const [confirmCancel, setConfirmCancel] = useState(false);

  const order = orders.find(
    (o) => o.id === params.id || o.orderNumber === params.id
  );

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-ink">Order not found</h1>
        <Link
          href="/account"
          className="inline-flex items-center justify-center min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-widest rounded-[2px]"
        >
          Back to Account
        </Link>
      </div>
    );
  }

  const canCancel =
    order.status === "PENDING" ||
    order.status === "CONFIRMED" ||
    order.status === "PACKING";

  const stepIndex = STEPS.findIndex((s) => s.status === order.status);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <Link
            href="/account"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted hover:text-ink mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Orders</span>
          </Link>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="font-serif text-3xl text-ink">
              Order {order.orderNumber}
            </h1>
            <StatusPill status={order.status} />
          </div>
          <p className="text-xs text-muted mt-1">
            Placed on {formatOrderDate(order.createdAt)} · Invoice{" "}
            {order.invoiceNumber}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Link
            href={`/account/orders/${order.id}/invoice`}
            className="min-h-[44px] px-5 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.15em] rounded-[2px] inline-flex items-center gap-2 hover:bg-ink transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>View Plain Invoice</span>
          </Link>
        </div>
      </div>

      {/* Progress Tracker or Cancelled Banner */}
      <div className="bg-elevated border border-line rounded-[2px] p-6 space-y-5">
        <h2 className="font-serif text-xl text-ink">Fulfilment Status</h2>

        {order.status === "CANCELLED" ? (
          <div className="p-4 bg-cream border border-berry/40 rounded-[2px] flex items-start gap-3">
            <XCircle className="w-5 h-5 text-berry shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <p className="font-semibold text-ink">Order Cancelled</p>
              <p className="text-xs text-muted">
                This order was cancelled prior to shipment.
                {order.refundStatus === "PROCESSED"
                  ? ` Full prepaid refund of ${formatInr(
                      order.refundedAmount ?? order.totalAmount
                    )} has been initiated to the original payment method.`
                  : ""}
              </p>
            </div>
          </div>
        ) : (
          <ol className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {STEPS.map((s, idx) => {
              const active = idx <= stepIndex;
              return (
                <li
                  key={s.status}
                  className={`p-3.5 border rounded-[2px] text-center space-y-1.5 ${
                    active
                      ? "bg-cream border-berry text-ink"
                      : "bg-blush border-line text-muted"
                  }`}
                >
                  <div className="flex justify-center">
                    {active ? (
                      <CheckCircle2 className="w-4 h-4 text-berry" />
                    ) : (
                      <Package className="w-4 h-4 text-muted" />
                    )}
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider">
                    {s.label}
                  </p>
                </li>
              );
            })}
          </ol>
        )}

        {order.trackingNumber && (
          <div className="p-4 bg-cream border border-line rounded-[2px] flex items-center justify-between gap-4 flex-wrap text-sm">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-berry" />
              <span>
                Courier: <strong className="text-ink">{order.courierName}</strong>
              </span>
            </div>
            <p className="text-xs">
              Tracking Number:{" "}
              <strong className="font-mono tracking-wider text-ink">
                {order.trackingNumber}
              </strong>
            </p>
          </div>
        )}

        {/* Cancel Unshipped Order Controls */}
        {canCancel && (
          <div className="pt-4 border-t border-line">
            {confirmCancel ? (
              <div className="p-4 bg-cream border border-berry rounded-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-ink">
                  Confirm cancellation of <strong>{order.orderNumber}</strong>?
                  In preview mode, stock is restored and a full refund is logged.
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      cancelOrder(order.id);
                      setConfirmCancel(false);
                    }}
                    className="min-h-[40px] px-4 bg-berry text-blush text-xs font-semibold uppercase tracking-wider rounded-[2px]"
                  >
                    Confirm Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(false)}
                    className="min-h-[40px] px-4 border border-line bg-blush text-xs font-semibold uppercase tracking-wider rounded-[2px]"
                  >
                    Keep Order
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmCancel(true)}
                className="min-h-[42px] px-4 border border-line bg-blush text-xs font-semibold uppercase tracking-wider text-ink hover:border-berry hover:text-berry rounded-[2px]"
              >
                Cancel Unshipped Order
              </button>
            )}
          </div>
        )}
      </div>

      {/* Items & Delivery Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-elevated border border-line rounded-[2px] divide-y divide-line">
          <div className="p-5">
            <h2 className="font-serif text-xl text-ink">Items Ordered</h2>
          </div>
          {order.items.map((item) => (
            <div key={item.id} className="p-5 flex items-center gap-4">
              <div className="relative w-16 h-20 bg-cream border border-line rounded-[2px] overflow-hidden shrink-0">
                <Image
                  src={item.imageUrl}
                  alt={item.productName}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.productSlug}`}
                  className="font-medium text-ink hover:text-berry block"
                >
                  {item.productName}
                </Link>
                <p className="text-xs text-muted mt-0.5">
                  Shade: {item.colorName} · Qty {item.quantity} ×{" "}
                  {formatInr(item.unitPrice)}
                </p>
              </div>
              <p className="font-semibold text-ink tabular-nums">
                {formatInr(item.lineTotal)}
              </p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-elevated border border-line p-6 rounded-[2px] space-y-3 text-sm">
            <h2 className="font-serif text-xl text-ink border-b border-line pb-2.5">
              Payment Summary
            </h2>
            <div className="flex justify-between text-muted">
              <span>Items Total</span>
              <span className="tabular-nums text-ink">{formatInr(order.subtotal)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-muted">
                <span>Discount</span>
                <span className="tabular-nums">- {formatInr(order.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span className="font-semibold text-berry">Free</span>
            </div>
            <div className="pt-2.5 border-t border-line flex justify-between font-bold text-ink text-base">
              <span>Total Paid</span>
              <span className="tabular-nums">{formatInr(order.totalAmount)}</span>
            </div>
            <p className="text-xs text-muted pt-1">
              Method: Prepaid via Razorpay{" "}
              {order.paymentReference ? `(${order.paymentReference})` : ""}
            </p>
          </div>

          <div className="bg-elevated border border-line p-6 rounded-[2px] space-y-2 text-sm">
            <h2 className="font-serif text-xl text-ink border-b border-line pb-2.5">
              Delivery Address
            </h2>
            <p className="font-semibold text-ink">{order.shippingAddress.fullName}</p>
            <p className="text-muted text-xs">{order.shippingAddress.phone}</p>
            <p className="text-muted leading-relaxed">
              {order.shippingAddress.line1}
              {order.shippingAddress.line2 ? `, ${order.shippingAddress.line2}` : ""}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state} —{" "}
              {order.shippingAddress.pincode}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
