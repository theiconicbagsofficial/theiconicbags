"use client";

import { ArrowLeft, FileText, Save, Truck, XCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { StatusPill } from "@/components/ui/Primitives";
import { formatInr, formatOrderDate } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

const ORDER_FLOW: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PACKING",
  "SHIPPED",
  "DELIVERED",
];

export default function AdminOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const { orders, updateOrderStatus, updateOrderDetails, showToast } = useStore();
  const order = orders.find((o) => o.id === params.id || o.orderNumber === params.id);

  const [courierName, setCourierName] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [adminNotes, setAdminNotes] = useState("");

  useEffect(() => {
    if (!order) return;
    setCourierName(order.courierName ?? "Delhivery Surface");
    setTrackingNumber(order.trackingNumber ?? "");
    setCustomerName(order.customerName);
    setCustomerEmail(order.customerEmail);
    setCustomerPhone(order.customerPhone);
    setLine1(order.shippingAddress.line1);
    setCity(order.shippingAddress.city);
    setStateName(order.shippingAddress.state);
    setPincode(order.shippingAddress.pincode);
    setAdminNotes(order.adminNotes ?? "");
  }, [order]);

  if (!order) {
    return (
      <AdminShell title="Order Not Found">
        <div className="bg-elevated border border-line rounded-[2px] p-10 text-center space-y-4">
          <p className="text-sm text-muted">Order not found in preview state.</p>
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

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courierName.trim() || !trackingNumber.trim()) {
      showToast("Enter both courier partner and tracking number.", "error");
      return;
    }
    updateOrderStatus(order.id, "SHIPPED", {
      courierName: courierName.trim(),
      trackingNumber: trackingNumber.trim(),
    });
  };

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    updateOrderDetails(order.id, {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress: {
        ...order.shippingAddress,
        fullName: customerName,
        phone: customerPhone,
        line1,
        city,
        state: stateName,
        pincode,
      },
      adminNotes,
    });
  };

  const canCancel =
    order.status === "PENDING" ||
    order.status === "CONFIRMED" ||
    order.status === "PACKING";

  return (
    <AdminShell
      title={`Order ${order.orderNumber}`}
      description={`Placed ${formatOrderDate(order.createdAt)} · Plain Invoice ${order.invoiceNumber}`}
      actions={
        <Link
          href={`/admin/orders/${order.id}/invoice`}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] hover:bg-ink transition-colors min-h-[38px]"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Print Plain Invoice</span>
        </Link>
      }
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted hover:text-ink"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Orders</span>
          </Link>
          <StatusPill status={order.status} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Status Workflow + Items + Timeline */}
          <div className="lg:col-span-7 space-y-6">
            {/* Fulfilment Actions */}
            <section className="bg-elevated border border-line rounded-[2px] p-6 space-y-5">
              <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
                Order Status & Fulfilment Flow
              </h2>

              <div className="flex items-center gap-2 flex-wrap">
                {ORDER_FLOW.map((st) => {
                  const active = order.status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      disabled={order.status === "CANCELLED" || active}
                      onClick={() => updateOrderStatus(order.id, st)}
                      className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border rounded-[2px] transition-colors ${
                        active
                          ? "bg-berry text-blush border-berry"
                          : "bg-blush text-ink border-line hover:border-berry disabled:opacity-40"
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}

                {canCancel && (
                  <button
                    type="button"
                    onClick={() => updateOrderStatus(order.id, "CANCELLED")}
                    className="ml-auto px-3.5 py-2 border border-berry text-berry bg-cream hover:bg-berry hover:text-blush text-xs font-semibold uppercase tracking-wider rounded-[2px] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Cancel & Refund</span>
                  </button>
                )}
              </div>

              {order.status === "CANCELLED" && (
                <div className="p-3.5 bg-cream border border-berry/40 rounded-[2px] text-xs text-ink">
                  Cancelled prior to dispatch · Prepaid Refund{" "}
                  {order.refundStatus === "PROCESSED"
                    ? `of ${formatInr(order.refundedAmount ?? order.totalAmount)} recorded`
                    : "pending"}
                  .
                </div>
              )}

              {/* Courier Dispatch Form */}
              {order.status !== "CANCELLED" && (
                <form
                  onSubmit={handleDispatch}
                  className="pt-4 border-t border-line grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                >
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                      Courier Partner
                    </label>
                    <input
                      type="text"
                      value={courierName}
                      onChange={(e) => setCourierName(e.target.value)}
                      placeholder="e.g. Delhivery Surface"
                      className="w-full h-10 px-3 bg-blush border border-line text-xs rounded-[2px]"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                      Tracking Number
                    </label>
                    <input
                      type="text"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      placeholder="e.g. DLV268810294IN"
                      className="w-full h-10 px-3 bg-blush border border-line text-xs font-mono rounded-[2px]"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <button
                      type="submit"
                      className="w-full h-10 px-3 bg-berry text-blush text-xs font-semibold uppercase tracking-wider rounded-[2px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap hover:bg-ink transition-colors"
                    >
                      <Truck className="w-3.5 h-3.5 shrink-0" />
                      <span>Mark Shipped</span>
                    </button>
                  </div>
                </form>
              )}
            </section>

            {/* Line Items */}
            <section className="bg-elevated border border-line rounded-[2px] p-6 space-y-4">
              <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
                Ordered Items ({order.items.length})
              </h2>
              <div className="divide-y divide-line">
                {order.items.map((item) => (
                  <div key={item.id} className="py-3 flex items-center gap-4">
                    <div className="relative w-14 h-16 bg-cream border border-line rounded-[2px] overflow-hidden shrink-0">
                      <Image
                        src={item.imageUrl}
                        alt={item.productName}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink">
                        {item.productName}
                      </p>
                      <p className="text-xs text-muted">
                        {item.colorName} · Qty {item.quantity} ×{" "}
                        {formatInr(item.unitPrice)}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-ink tabular-nums">
                      {formatInr(item.lineTotal)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-line space-y-1.5 text-sm tabular-nums">
                <div className="flex justify-between text-muted">
                  <span>Shipping</span>
                  <span className="font-semibold text-berry">Free</span>
                </div>
                <div className="flex justify-between text-base font-bold text-ink">
                  <span>Total Paid (Prepaid {order.paymentStatus})</span>
                  <span>{formatInr(order.totalAmount)}</span>
                </div>
              </div>
            </section>

            {/* Timeline */}
            <section className="bg-elevated border border-line rounded-[2px] p-6 space-y-4">
              <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
                Activity Timeline
              </h2>
              <ol className="space-y-2.5 text-xs">
                {order.statusHistory.map((ev, i) => (
                  <li
                    key={`${ev.status}-${i}`}
                    className="flex items-start justify-between gap-3 py-2 border-b border-line/60 last:border-b-0"
                  >
                    <div>
                      <span className="font-semibold text-ink uppercase tracking-wider">
                        {ev.status}
                      </span>
                      <p className="text-muted mt-0.5">{ev.label}</p>
                    </div>
                    <span className="text-muted tabular-nums shrink-0">
                      {formatOrderDate(ev.timestamp)}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right: Edit Contact / Address + Internal Notes */}
          <form
            onSubmit={handleSaveDetails}
            className="lg:col-span-5 bg-elevated border border-line rounded-[2px] p-6 space-y-4"
          >
            <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
              Customer Contact & Notes
            </h2>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                Recipient Name
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full h-10 px-3 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full h-10 px-3 bg-blush border border-line text-xs rounded-[2px]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full h-10 px-3 bg-blush border border-line text-xs rounded-[2px] tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                Delivery Address Line 1
              </label>
              <input
                type="text"
                required
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                className="w-full h-10 px-3 bg-blush border border-line text-xs rounded-[2px]"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-10 px-2.5 bg-blush border border-line text-xs rounded-[2px]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                  State
                </label>
                <input
                  type="text"
                  required
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full h-10 px-2.5 bg-blush border border-line text-xs rounded-[2px]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                  Pincode
                </label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full h-10 px-2.5 bg-blush border border-line text-xs rounded-[2px] tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                Internal Admin Notes
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Private dispatch or buyer notes (not printed on customer invoice)"
                className="w-full p-3 bg-blush border border-line text-xs rounded-[2px]"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-ink transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Contact Details & Notes</span>
            </button>
          </form>
        </div>
      </div>
    </AdminShell>
  );
}
