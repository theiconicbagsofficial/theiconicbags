"use client";

import { AlertCircle, CheckCircle2, Package, Search, Truck } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { SectionHeader, StatusPill } from "@/components/ui/Primitives";
import { formatInr, formatOrderDate } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";

const TRACKING_STEPS: { status: OrderStatus; label: string }[] = [
  { status: "PENDING", label: "Placed" },
  { status: "CONFIRMED", label: "Confirmed" },
  { status: "PACKING", label: "Packing" },
  { status: "SHIPPED", label: "Shipped" },
  { status: "DELIVERED", label: "Delivered" },
];

export default function TrackOrderPage() {
  const { isPreview, orders } = useStore();
  const [orderNum, setOrderNum] = useState("");
  const [contact, setContact] = useState("");
  const [matched, setMatched] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  const runLookup = (numVal: string, contactVal: string) => {
    const cleanNum = numVal.trim().toUpperCase();
    const cleanContact = contactVal.trim().toLowerCase();
    const found = orders.find(
      (o) =>
        o.orderNumber.toUpperCase() === cleanNum &&
        (o.customerEmail.toLowerCase() === cleanContact ||
          o.customerPhone.replace(/\D/g, "") === cleanContact.replace(/\D/g, ""))
    );
    setMatched(found ?? null);
    setSearched(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(orderNum, contact);
  };

  const stepIndex = matched
    ? TRACKING_STEPS.findIndex((s) => s.status === matched.status)
    : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <SectionHeader
        eyebrow="Order Lookup"
        title="Track Your Order"
        description="Enter your order number (for example IB-26-00002) and the email or mobile number used at checkout."
      />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-8 space-y-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-5">
            <label htmlFor="trk-num" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Order Number *
            </label>
            <input
              id="trk-num"
              type="text"
              required
              value={orderNum}
              onChange={(e) => setOrderNum(e.target.value)}
              placeholder="e.g. IB-26-00002"
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm uppercase rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>
          <div className="sm:col-span-5">
            <label htmlFor="trk-contact" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Email or Phone *
            </label>
            <input
              id="trk-contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="demo@theiconicbags.example"
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full h-11 px-4 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] hover:bg-ink transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track</span>
            </button>
          </div>
        </form>

        {isPreview && (
          <div className="pt-4 border-t border-line flex items-center gap-2 flex-wrap text-xs">
            <span className="text-muted font-medium">Preview quick-fill:</span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  setOrderNum(o.orderNumber);
                  setContact(o.customerEmail);
                  runLookup(o.orderNumber, o.customerEmail);
                }}
                className="px-2.5 py-1.5 bg-cream border border-line hover:border-berry text-ink rounded-[2px] transition-colors"
              >
                {o.orderNumber} ({o.status})
              </button>
            ))}
          </div>
        )}
      </div>

      {searched && !matched && (
        <div
          role="alert"
          className="bg-elevated border border-berry p-6 rounded-[2px] flex items-center gap-3 text-sm text-ink"
        >
          <AlertCircle className="w-5 h-5 text-berry shrink-0" />
          <span>
            No matching order was found for those details. Please double-check your order number and email or phone.
          </span>
        </div>
      )}

      {matched && (
        <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-line">
            <div>
              <p className="text-xs text-muted">
                Placed on {formatOrderDate(matched.createdAt)} · {matched.items.length}{" "}
                {matched.items.length === 1 ? "item" : "items"}
              </p>
              <h2 className="font-serif text-2xl text-ink mt-0.5">
                Order {matched.orderNumber}
              </h2>
            </div>
            <StatusPill status={matched.status} />
          </div>

          {matched.status === "CANCELLED" ? (
            <div className="p-4 bg-cream border border-line rounded-[2px] text-sm text-ink space-y-1">
              <p className="font-semibold">Order Cancelled</p>
              <p className="text-xs text-muted">
                This order was cancelled before shipment.
                {matched.refundStatus === "PROCESSED"
                  ? ` Prepaid refund of ${formatInr(matched.refundedAmount ?? matched.totalAmount)} recorded.`
                  : ""}
              </p>
            </div>
          ) : (
            <ol className="grid grid-cols-5 gap-2">
              {TRACKING_STEPS.map((s, idx) => {
                const done = idx <= stepIndex;
                return (
                  <li
                    key={s.status}
                    className={`p-3 border rounded-[2px] text-center space-y-1.5 ${
                      done
                        ? "bg-cream border-berry text-ink"
                        : "bg-blush border-line text-muted"
                    }`}
                  >
                    <div className="flex justify-center">
                      {done ? (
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

          {matched.trackingNumber && (
            <div className="p-4 bg-cream border border-line rounded-[2px] flex items-center justify-between gap-4 flex-wrap text-sm">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-berry shrink-0" />
                <span>
                  Courier: <strong className="text-ink">{matched.courierName}</strong>
                </span>
              </div>
              <p className="text-xs text-ink">
                Tracking ID:{" "}
                <strong className="font-mono tracking-wider">{matched.trackingNumber}</strong>
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-4 pt-2 border-t border-line flex-wrap">
            <p className="text-sm font-semibold text-ink tabular-nums">
              Total Paid: {formatInr(matched.totalAmount)} (Free Shipping)
            </p>
            <Link
              href={`/account/orders/${matched.id}`}
              className="text-xs font-semibold uppercase tracking-wider text-berry underline underline-offset-4 hover:text-ink"
            >
              View Full Order & Invoice
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
