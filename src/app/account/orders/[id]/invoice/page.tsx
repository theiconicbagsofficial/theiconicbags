"use client";

import { ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/components/StoreProvider";
import { formatInr, formatOrderDate, rupeesInWords } from "@/lib/format";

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      {/* Screen-only Action Bar */}
      <div className="flex items-center justify-between gap-4 no-print">
        <Link
          href={`/account/orders/${order.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted hover:text-ink min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Order {order.orderNumber}</span>
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="min-h-[44px] px-5 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center gap-2 hover:bg-ink transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save Invoice</span>
        </button>
      </div>

      {/* Plain Invoice Sheet */}
      <article className="bg-white text-[#141210] border border-[#d6cfc2] p-6 sm:p-12 rounded-[2px] shadow-sm space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-[#d6cfc2] pb-6">
          <div className="space-y-1">
            <h1 className="font-serif text-3xl tracking-wide uppercase text-[#141210]">
              Invoice
            </h1>
            <p className="text-sm font-semibold text-[#141210] pt-1">
              {settings.businessName}
            </p>
            <p className="text-xs text-[#5E584F]">
              {settings.address}
            </p>
            <p className="text-xs text-[#5E584F]">
              Email: {settings.contactEmail} · Phone: {settings.contactPhone}
              {settings.isPreviewSampleContact ? " (Sample Placeholder)" : ""}
            </p>
          </div>

          <div className="text-left sm:text-right text-xs space-y-1.5 tabular-nums">
            <p>
              <span className="text-[#5E584F] uppercase tracking-wider">
                Invoice Number:{" "}
              </span>
              <strong className="text-[#141210]">{order.invoiceNumber}</strong>
            </p>
            <p>
              <span className="text-[#5E584F] uppercase tracking-wider">
                Invoice Date:{" "}
              </span>
              <strong className="text-[#141210]">
                {formatOrderDate(order.createdAt)}
              </strong>
            </p>
            <p>
              <span className="text-[#5E584F] uppercase tracking-wider">
                Order Number:{" "}
              </span>
              <strong className="text-[#141210]">{order.orderNumber}</strong>
            </p>
            <p>
              <span className="text-[#5E584F] uppercase tracking-wider">
                Payment:{" "}
              </span>
              <strong className="text-[#141210]">
                Prepaid Online ({order.paymentStatus})
              </strong>
            </p>
          </div>
        </div>

        {/* Customer & Delivery Address */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="space-y-1">
            <p className="uppercase tracking-[0.16em] text-[#5E584F] font-semibold">
              Billed & Delivered To
            </p>
            <p className="text-sm font-semibold text-[#141210]">
              {order.shippingAddress.fullName}
            </p>
            <p className="text-[#5E584F] leading-relaxed">
              {order.shippingAddress.line1}
              {order.shippingAddress.line2 ? `, ${order.shippingAddress.line2}` : ""}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state} —{" "}
              {order.shippingAddress.pincode}
            </p>
            <p className="text-[#5E584F]">
              Phone: {order.shippingAddress.phone} · Email: {order.customerEmail}
            </p>
          </div>

          {order.trackingNumber && (
            <div className="space-y-1 sm:text-right">
              <p className="uppercase tracking-[0.16em] text-[#5E584F] font-semibold">
                Dispatch Details
              </p>
              <p className="text-[#141210]">Courier: {order.courierName}</p>
              <p className="text-[#5E584F] font-mono">
                Tracking: {order.trackingNumber}
              </p>
            </div>
          )}
        </div>

        {/* Line Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-y border-[#141210] text-[11px] uppercase tracking-[0.14em] text-[#5E584F]">
                <th className="py-3 pr-4 font-semibold">Item</th>
                <th className="py-3 px-4 font-semibold">Shade</th>
                <th className="py-3 px-4 font-semibold text-right">Qty</th>
                <th className="py-3 px-4 font-semibold text-right">Unit Price</th>
                <th className="py-3 pl-4 font-semibold text-right">Line Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5dfd3]">
              {order.items.map((item) => (
                <tr key={item.id} className="tabular-nums">
                  <td className="py-3.5 pr-4 font-medium text-[#141210]">
                    {item.productName}
                  </td>
                  <td className="py-3.5 px-4 text-[#5E584F]">{item.colorName}</td>
                  <td className="py-3.5 px-4 text-right">{item.quantity}</td>
                  <td className="py-3.5 px-4 text-right">
                    {formatInr(item.unitPrice)}
                  </td>
                  <td className="py-3.5 pl-4 text-right font-semibold">
                    {formatInr(item.lineTotal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals & Amount in Words */}
        <div className="border-t border-[#141210] pt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
          <div className="sm:col-span-7 text-xs space-y-1">
            <p className="uppercase tracking-[0.14em] text-[#5E584F] font-semibold">
              Amount in Words
            </p>
            <p className="text-sm font-medium text-[#141210]">
              {rupeesInWords(order.totalAmount)}
            </p>
          </div>

          <div className="sm:col-span-5 space-y-2 text-sm tabular-nums">
            <div className="flex justify-between text-[#5E584F]">
              <span>Subtotal</span>
              <span>{formatInr(order.subtotal)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-[#5E584F]">
                <span>Discount</span>
                <span>- {formatInr(order.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5E584F]">
              <span>Shipping</span>
              <span className="font-medium text-[#141210]">Free</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#141210] border-t border-[#d6cfc2] pt-2.5">
              <span>Total Paid</span>
              <span>{formatInr(order.totalAmount)}</span>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-[#5E584F] border-t border-[#e5dfd3] pt-4 text-center">
          This is a computer-generated invoice for your order with {settings.businessName}.
        </p>
      </article>
    </div>
  );
}
