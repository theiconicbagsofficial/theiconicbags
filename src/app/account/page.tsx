"use client";

import {
  FileText,
  LogOut,
  MapPin,
  Package,
  Plus,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { SectionHeader, StatusPill } from "@/components/ui/Primitives";
import { formatInr, formatOrderDate, lookupPreviewPincode } from "@/lib/format";

type TabId = "orders" | "addresses" | "profile";

export default function AccountPage() {
  const {
    customer,
    orders,
    isPreview,
    loginDemoCustomer,
    logoutCustomer,
    updateCustomerProfile,
    addCustomerAddress,
    deleteCustomerAddress,
    setDefaultCustomerAddress,
    cancelOrder,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<TabId>("orders");
  const [nameInput, setNameInput] = useState(
    customer?.name.replace(" (Demo Customer)", "") ?? ""
  );
  const [phoneInput, setPhoneInput] = useState(customer?.phone ?? "");

  // New Address Form
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrName, setAddrName] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [addrPincode, setAddrPincode] = useState("");
  const [addrLine1, setAddrLine1] = useState("");
  const [addrCity, setAddrCity] = useState("");
  const [addrState, setAddrState] = useState("");

  if (!customer) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 sm:py-24">
        <div className="bg-elevated border border-line rounded-[2px] p-8 text-center space-y-5">
          <div className="w-12 h-12 mx-auto bg-cream border border-line rounded-[2px] flex items-center justify-center">
            <User className="w-5 h-5 text-berry" />
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Client Account
            </p>
            <h1 className="font-serif text-3xl text-ink">
              Sign in to view your orders
            </h1>
            <p className="text-sm text-muted">
              Track shipments, download plain invoices, manage addresses, and
              review delivered handbags.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            {isPreview && (
              <button
                type="button"
                onClick={loginDemoCustomer}
                className="min-h-[46px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-ink transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Sign In as Demo Customer</span>
              </button>
            )}
            <Link
              href="/login"
              className="min-h-[46px] px-6 border border-berry bg-blush text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center hover:bg-cream transition-colors"
            >
              Sign In with Email
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !/^[6-9]\d{9}$/.test(phoneInput.trim())) {
      showToast("Enter your full name and a valid 10-digit mobile number.", "error");
      return;
    }
    updateCustomerProfile({ name: nameInput, phone: phoneInput });
  };

  const handleNewPinChange = (val: string) => {
    const clean = val.replace(/\D/g, "").slice(0, 6);
    setAddrPincode(clean);
    if (clean.length === 6) {
      const res = lookupPreviewPincode(clean);
      if (res.valid) {
        setAddrCity(res.city ?? "");
        setAddrState(res.state ?? "");
      }
    }
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    const pinCheck = lookupPreviewPincode(addrPincode);
    if (!pinCheck.valid) {
      showToast(pinCheck.message ?? "Enter a valid 6-digit Indian pincode.", "error");
      return;
    }
    addCustomerAddress({
      label: addrLabel.trim() || "Home",
      fullName: addrName.trim() || customer.name,
      phone: addrPhone.trim() || customer.phone,
      line1: addrLine1.trim(),
      city: addrCity.trim(),
      state: addrState.trim(),
      pincode: addrPincode.trim(),
      isDefault: customer.addresses.length === 0,
    });
    setShowAddAddress(false);
    setAddrLine1("");
    setAddrPincode("");
    setAddrCity("");
    setAddrState("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-1">
            Welcome Back
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-ink">
            {customer.name}
          </h1>
          <p className="text-sm text-muted mt-1">{customer.email}</p>
        </div>

        <button
          type="button"
          onClick={logoutCustomer}
          className="min-h-[42px] px-4 border border-line bg-elevated text-xs font-semibold uppercase tracking-wider text-ink hover:border-berry rounded-[2px] inline-flex items-center gap-2 self-start sm:self-auto"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-line overflow-x-auto">
        {[
          { id: "orders" as TabId, label: `Orders (${orders.length})`, icon: Package },
          {
            id: "addresses" as TabId,
            label: `Saved Addresses (${customer.addresses.length})`,
            icon: MapPin,
          },
          { id: "profile" as TabId, label: "Profile Settings", icon: User },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                if (tab.id === "profile") {
                  setNameInput(customer.name.replace(" (Demo Customer)", ""));
                  setPhoneInput(customer.phone);
                }
              }}
              className={`inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] border-b-2 whitespace-nowrap transition-colors ${
                active
                  ? "border-berry text-berry"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Orders */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          {orders.map((order) => {
            const canCancel =
              order.status === "PENDING" ||
              order.status === "CONFIRMED" ||
              order.status === "PACKING";

            return (
              <article
                key={order.id}
                className="bg-elevated border border-line rounded-[2px] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-line">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 className="font-serif text-xl text-ink">
                        {order.orderNumber}
                      </h2>
                      <StatusPill status={order.status} />
                    </div>
                    <p className="text-xs text-muted">
                      Placed {formatOrderDate(order.createdAt)} · Invoice{" "}
                      {order.invoiceNumber}
                      {order.trackingNumber
                        ? ` · Tracking: ${order.courierName} (${order.trackingNumber})`
                        : ""}
                    </p>
                  </div>
                  <p className="text-lg font-bold text-ink tabular-nums">
                    {formatInr(order.totalAmount)}
                  </p>
                </div>

                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 text-sm"
                    >
                      <div className="relative w-14 h-18 bg-cream border border-line rounded-[2px] overflow-hidden shrink-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.productName}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.productSlug}`}
                          className="font-medium text-ink hover:text-berry truncate block"
                        >
                          {item.productName}
                        </Link>
                        <p className="text-xs text-muted">
                          {item.colorName} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold text-ink tabular-nums shrink-0">
                        {formatInr(item.lineTotal)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Link
                      href={`/account/orders/${order.id}`}
                      className="min-h-[40px] px-4 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center hover:bg-ink transition-colors"
                    >
                      Track & Details
                    </Link>
                    <Link
                      href={`/account/orders/${order.id}/invoice`}
                      className="min-h-[40px] px-4 border border-line bg-blush text-ink text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center gap-1.5 hover:border-berry transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Invoice</span>
                    </Link>
                  </div>

                  {canCancel && (
                    <button
                      type="button"
                      onClick={() => cancelOrder(order.id)}
                      className="min-h-[40px] px-4 border border-line text-xs font-semibold text-ink hover:border-berry hover:text-berry rounded-[2px] transition-colors"
                    >
                      Cancel Unshipped Order
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Tab 2: Saved Addresses */}
      {activeTab === "addresses" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <SectionHeader
              eyebrow="Address Book"
              title="Saved Delivery Addresses"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customer.addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-elevated border border-line p-5 rounded-[2px] flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-berry">
                      {addr.label}
                    </span>
                    {addr.isDefault && (
                      <span className="px-2 py-0.5 bg-cream border border-line text-[10px] font-semibold uppercase tracking-wider text-ink rounded-[2px]">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-ink">
                    {addr.fullName} · {addr.phone}
                  </p>
                  <p className="text-sm text-muted">
                    {addr.line1}
                    {addr.line2 ? `, ${addr.line2}` : ""}, {addr.city},{" "}
                    {addr.state} — {addr.pincode}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-line text-xs">
                  {!addr.isDefault ? (
                    <button
                      type="button"
                      onClick={() => setDefaultCustomerAddress(addr.id)}
                      className="font-semibold text-berry hover:text-ink underline underline-offset-4"
                    >
                      Set as Default
                    </button>
                  ) : (
                    <span className="text-muted">Primary delivery address</span>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteCustomerAddress(addr.id)}
                    aria-label={`Remove ${addr.label} address`}
                    className="inline-flex items-center gap-1 text-muted hover:text-ink"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {showAddAddress ? (
            <form
              onSubmit={handleAddAddress}
              className="bg-elevated border border-line p-6 rounded-[2px] space-y-4 max-w-xl"
            >
              <h3 className="font-serif text-xl text-ink">Add New Address</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={addrLabel}
                  onChange={(e) => setAddrLabel(e.target.value)}
                  placeholder="Label (e.g. Home, Office)"
                  className="h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
                />
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  value={addrPincode}
                  onChange={(e) => handleNewPinChange(e.target.value)}
                  placeholder="6-digit Pincode (e.g. 110001)"
                  className="h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] tabular-nums"
                />
                <input
                  type="text"
                  required
                  value={addrName}
                  onChange={(e) => setAddrName(e.target.value)}
                  placeholder="Recipient full name"
                  className="h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
                />
                <input
                  type="tel"
                  required
                  value={addrPhone}
                  onChange={(e) =>
                    setAddrPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="10-digit phone"
                  className="h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] tabular-nums"
                />
              </div>
              <input
                type="text"
                required
                value={addrLine1}
                onChange={(e) => setAddrLine1(e.target.value)}
                placeholder="Street address, flat / building"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={addrCity}
                  onChange={(e) => setAddrCity(e.target.value)}
                  placeholder="City"
                  className="h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
                />
                <input
                  type="text"
                  required
                  value={addrState}
                  onChange={(e) => setAddrState(e.target.value)}
                  placeholder="State"
                  className="h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-wider rounded-[2px]"
                >
                  Save Address
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddAddress(false)}
                  className="min-h-[44px] px-5 border border-line bg-blush text-xs font-semibold uppercase tracking-wider rounded-[2px]"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setShowAddAddress(true)}
              className="min-h-[44px] px-5 border border-berry bg-elevated text-ink hover:bg-cream text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Address</span>
            </button>
          )}
        </div>
      )}

      {/* Tab 3: Profile */}
      {activeTab === "profile" && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-elevated border border-line p-6 sm:p-8 rounded-[2px] max-w-lg space-y-4"
        >
          <h2 className="font-serif text-2xl text-ink border-b border-line pb-3">
            Profile Details
          </h2>
          <div>
            <label htmlFor="prof-name" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              required
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
            />
          </div>
          <div>
            <label htmlFor="prof-email" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Email (Verified)
            </label>
            <input
              id="prof-email"
              type="email"
              disabled
              value={customer.email}
              className="w-full h-11 px-3.5 bg-cream border border-line text-sm text-muted rounded-[2px]"
            />
          </div>
          <div>
            <label htmlFor="prof-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Mobile Number
            </label>
            <input
              id="prof-phone"
              type="tel"
              required
              value={phoneInput}
              onChange={(e) =>
                setPhoneInput(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] tabular-nums"
            />
          </div>
          <button
            type="submit"
            className="min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
          >
            Save Profile Changes
          </button>
        </form>
      )}
    </div>
  );
}
