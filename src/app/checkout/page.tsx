"use client";

import {
  AlertCircle,
  Check,
  CheckCircle2,
  Lock,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { SectionHeader } from "@/components/ui/Primitives";
import { formatInr, lookupPreviewPincode } from "@/lib/format";
import { verifyPreviewCode } from "@/lib/services/storefront";

type CheckoutStep = 1 | 2 | 3;

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    customer,
    loginDemoCustomer,
    placeOrder,
    showToast,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>(1);

  // Step 1: Contact & Email Code Verification
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [step1Error, setStep1Error] = useState("");

  // Step 2: Delivery Address & Pincode Validation
  const [selectedSavedAddrId, setSelectedSavedAddrId] = useState<string>("new");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<{
    checked: boolean;
    valid: boolean;
    message?: string;
  }>({ checked: false, valid: false });
  const [step2Error, setStep2Error] = useState("");

  // Sync signed-in customer details cleanly
  useEffect(() => {
    if (customer) {
      setFullName((curr) => curr || customer.name.replace(" (Demo Customer)", ""));
      setEmail((curr) => curr || customer.email);
      setPhone((curr) => curr || customer.phone);
      setEmailVerified(true);

      const defaultAddr =
        customer.addresses.find((a) => a.isDefault) ?? customer.addresses[0];
      if (defaultAddr && selectedSavedAddrId === "new" && !line1) {
        setSelectedSavedAddrId(defaultAddr.id);
      }
    }
  }, [customer, selectedSavedAddrId, line1]);

  // Autofill city/state when valid 6-digit Indian pincode is typed
  const handlePincodeChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, "").slice(0, 6);
    setPincode(digitsOnly);
    if (digitsOnly.length === 6) {
      const lookup = lookupPreviewPincode(digitsOnly);
      if (lookup.valid) {
        setCity(lookup.city ?? "");
        setStateName(lookup.state ?? "");
        setPincodeStatus({
          checked: true,
          valid: true,
          message: `Delivery available to ${lookup.city}, ${lookup.state} (Free Shipping)`,
        });
      } else {
        setCity("");
        setStateName("");
        setPincodeStatus({
          checked: true,
          valid: false,
          message: lookup.message ?? "Invalid or unserviceable pincode.",
        });
      }
    } else {
      setPincodeStatus({ checked: false, valid: false });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-14 h-14 mx-auto mb-4 bg-cream border border-line rounded-[2px] flex items-center justify-center">
          <ShoppingBag className="w-6 h-6 text-muted" />
        </div>
        <h1 className="font-serif text-3xl text-ink mb-2">
          Your bag is empty
        </h1>
        <p className="text-sm text-muted mb-6">
          Add a handbag to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center min-h-[44px] px-7 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px]"
        >
          Explore Handbags
        </Link>
      </div>
    );
  }

  const handleSendCode = () => {
    setStep1Error("");
    if (!fullName.trim()) {
      setStep1Error("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStep1Error("Please enter a valid email address.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setStep1Error("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    setCodeSent(true);
    showToast("Preview verification code sent. Enter 123456.", "default");
  };

  const handleVerifyAndContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setStep1Error("");
    if (!fullName.trim()) {
      setStep1Error("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStep1Error("Please enter a valid email address.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setStep1Error("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!emailVerified) {
      if (!codeSent) {
        setStep1Error("Click 'Send Code' first and enter preview code 123456.");
        return;
      }
      if (!verifyPreviewCode(codeInput)) {
        setStep1Error("Incorrect verification code. Preview: use 123456.");
        return;
      }
      setEmailVerified(true);
    }
    setStep(2);
  };

  const chosenSavedAddress =
    customer?.addresses.find((a) => a.id === selectedSavedAddrId) ?? null;

  const handleStep2Continue = (e: React.FormEvent) => {
    e.preventDefault();
    setStep2Error("");

    if (chosenSavedAddress && selectedSavedAddrId !== "new") {
      setStep(3);
      return;
    }

    if (!line1.trim() || line1.trim().length < 5) {
      setStep2Error("Please enter your complete street address / house number.");
      return;
    }
    const pinLookup = lookupPreviewPincode(pincode);
    if (!pinLookup.valid) {
      setStep2Error(pinLookup.message ?? "Please enter a valid 6-digit Indian pincode.");
      return;
    }
    if (!city.trim() || !stateName.trim()) {
      setStep2Error("Please enter your city and state.");
      return;
    }
    setStep(3);
  };

  const resolvedAddress =
    chosenSavedAddress && selectedSavedAddrId !== "new"
      ? {
          label: chosenSavedAddress.label,
          fullName: chosenSavedAddress.fullName,
          phone: chosenSavedAddress.phone,
          line1: chosenSavedAddress.line1,
          line2: chosenSavedAddress.line2,
          city: chosenSavedAddress.city,
          state: chosenSavedAddress.state,
          pincode: chosenSavedAddress.pincode,
        }
      : {
          fullName: fullName.trim(),
          phone: phone.trim(),
          line1: line1.trim(),
          line2: line2.trim() || undefined,
          city: city.trim(),
          state: stateName.trim(),
          pincode: pincode.trim(),
        };

  const handleSimulateOutcome = (outcome: "PAID" | "FAILED") => {
    const order = placeOrder({
      customerName: fullName.trim(),
      customerEmail: email.trim(),
      customerPhone: phone.trim(),
      address: resolvedAddress,
      outcome,
    });
    if (outcome === "PAID") {
      router.push(`/checkout/success?order=${encodeURIComponent(order.orderNumber)}`);
    } else {
      router.push(`/checkout/failed?order=${encodeURIComponent(order.orderNumber)}`);
    }
  };

  const savings = Math.max(0, cartMrpTotal - cartSubtotal);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SectionHeader
        eyebrow="Prepaid Checkout"
        title="Complete Your Order"
        description="Free shipping across India · Prepaid online payment only."
        actionLabel="Return to Bag"
        actionHref="/cart"
      />

      {/* Stepper Indicator */}
      <ol
        aria-label="Checkout steps"
        className="grid grid-cols-3 gap-1.5 sm:gap-4 mb-8"
      >
        {[
          { num: 1 as CheckoutStep, shortTitle: "Contact", title: "Contact & Code" },
          { num: 2 as CheckoutStep, shortTitle: "Address", title: "Delivery Address" },
          { num: 3 as CheckoutStep, shortTitle: "Payment", title: "Preview Payment" },
        ].map((s) => {
          const active = step === s.num;
          const done = step > s.num;
          return (
            <li key={s.num}>
              <button
                type="button"
                disabled={s.num > step}
                onClick={() => s.num <= step && setStep(s.num)}
                className={`w-full px-2 py-2.5 sm:p-4 border rounded-[2px] text-left flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2.5 transition-colors ${
                  active
                    ? "bg-berry text-blush border-berry"
                    : done
                    ? "bg-cream text-ink border-berry/50"
                    : "bg-elevated text-muted border-line cursor-not-allowed"
                }`}
              >
                <span
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[11px] sm:text-xs font-bold inline-flex items-center justify-center shrink-0 ${
                    active
                      ? "bg-blush text-berry"
                      : done
                      ? "bg-berry text-blush"
                      : "bg-cream text-muted border border-line"
                  }`}
                >
                  {done ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : s.num}
                </span>
                <span className="sm:hidden text-[11px] font-semibold uppercase tracking-[0.04em] whitespace-nowrap">
                  {s.shortTitle}
                </span>
                <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.1em]">
                  {s.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Steps Panel */}
        <div className="lg:col-span-7 bg-elevated border border-line p-6 sm:p-8 rounded-[2px]">
          {step === 1 && (
            <form onSubmit={handleVerifyAndContinue} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-line">
                <div>
                  <h2 className="font-serif text-2xl text-ink">
                    1. Contact & Email Verification
                  </h2>
                  <p className="text-xs text-muted mt-1">
                    Checkout as a guest or sign in to your saved account.
                  </p>
                </div>
                {!customer && (
                  <button
                    type="button"
                    onClick={loginDemoCustomer}
                    className="text-xs font-semibold text-berry underline underline-offset-4 hover:text-ink text-left sm:text-right"
                  >
                    Fill Demo Customer
                  </button>
                )}
              </div>

              {step1Error && (
                <div
                  role="alert"
                  className="p-3.5 bg-cream border border-berry text-xs text-ink rounded-[2px] flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-berry shrink-0" />
                  <span>{step1Error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-name" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tanya Agarwal"
                    className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                  />
                </div>
                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                    Mobile Number (10 digits) *
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="98XXXXXXXX"
                    className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Email Address *
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (!customer) setEmailVerified(false);
                    }}
                    placeholder="you@example.com"
                    className="flex-1 h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                  />
                  {!emailVerified && (
                    <button
                      type="button"
                      onClick={handleSendCode}
                      className="h-11 px-5 border border-berry bg-cream text-ink text-xs font-semibold uppercase tracking-wider rounded-[2px] hover:bg-berry hover:text-blush transition-colors shrink-0"
                    >
                      {codeSent ? "Resend Code" : "Send Code"}
                    </button>
                  )}
                </div>
              </div>

              {emailVerified ? (
                <div className="p-3.5 bg-cream border border-line rounded-[2px] flex items-center gap-2.5 text-xs text-ink">
                  <CheckCircle2 className="w-4 h-4 text-berry shrink-0" />
                  <span>
                    Email verified{customer ? " via signed-in account" : ""}. Ready for delivery address.
                  </span>
                </div>
              ) : (
                codeSent && (
                  <div className="p-4 bg-cream border border-line rounded-[2px] space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <label htmlFor="chk-code" className="text-xs font-semibold uppercase tracking-wider text-ink">
                        Enter 6-Digit Email Code *
                      </label>
                      <span className="px-2 py-0.5 bg-blush border border-line text-[11px] font-semibold text-berry rounded-[2px]">
                        Preview: use 123456
                      </span>
                    </div>
                    <input
                      id="chk-code"
                      type="text"
                      inputMode="numeric"
                      value={codeInput}
                      onChange={(e) =>
                        setCodeInput(e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      placeholder="123456"
                      className="w-full h-11 px-3.5 bg-blush border border-line text-sm tracking-[0.25em] font-semibold rounded-[2px] focus:outline-none focus:border-berry tabular-nums"
                    />
                  </div>
                )
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] hover:bg-ink transition-colors"
              >
                Continue to Delivery Address
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleStep2Continue} className="space-y-5">
              <div className="pb-4 border-b border-line flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl text-ink">
                    2. Delivery Address
                  </h2>
                  <p className="text-xs text-muted mt-1">
                    Enter your Indian delivery pincode to verify free-shipping availability.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-berry underline"
                >
                  Edit Contact
                </button>
              </div>

              {step2Error && (
                <div
                  role="alert"
                  className="p-3.5 bg-cream border border-berry text-xs text-ink rounded-[2px] flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-berry shrink-0" />
                  <span>{step2Error}</span>
                </div>
              )}

              {customer && customer.addresses.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    Saved Addresses
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {customer.addresses.map((addr) => {
                      const active = selectedSavedAddrId === addr.id;
                      return (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => setSelectedSavedAddrId(addr.id)}
                          className={`p-3.5 border rounded-[2px] text-left space-y-1 transition-colors ${
                            active
                              ? "border-berry bg-cream"
                              : "border-line bg-blush hover:border-berry/50"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-semibold text-ink">
                            <span>{addr.label}</span>
                            {active && <Check className="w-3.5 h-3.5 text-berry" />}
                          </div>
                          <p className="text-xs text-muted line-clamp-2">
                            {addr.line1}, {addr.city}, {addr.state} — {addr.pincode}
                          </p>
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setSelectedSavedAddrId("new")}
                      className={`p-3.5 border rounded-[2px] text-left flex items-center gap-2 text-xs font-semibold transition-colors ${
                        selectedSavedAddrId === "new"
                          ? "border-berry bg-cream text-ink"
                          : "border-line bg-blush text-muted hover:text-ink"
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Use a different address</span>
                    </button>
                  </div>
                </div>
              )}

              {(selectedSavedAddrId === "new" || !customer || customer.addresses.length === 0) && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chk-pincode" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                        6-Digit Pincode *
                      </label>
                      <input
                        id="chk-pincode"
                        type="text"
                        inputMode="numeric"
                        required
                        value={pincode}
                        onChange={(e) => handlePincodeChange(e.target.value)}
                        placeholder="e.g. 110001 or 400001"
                        className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry tabular-nums"
                      />
                    </div>
                    <div className="flex items-end">
                      <p className="text-xs text-muted pb-2">
                        Preview hint: try <code className="px-1 bg-cream">110001</code> or{" "}
                        <code className="px-1 bg-cream">400001</code> (invalid e.g.{" "}
                        <code className="px-1 bg-cream">000000</code> blocks).
                      </p>
                    </div>
                  </div>

                  {pincodeStatus.checked && (
                    <div
                      className={`p-3 border rounded-[2px] text-xs flex items-center gap-2 ${
                        pincodeStatus.valid
                          ? "bg-cream border-berry/40 text-ink"
                          : "bg-cream border-berry text-ink"
                      }`}
                    >
                      {pincodeStatus.valid ? (
                        <CheckCircle2 className="w-4 h-4 text-berry shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-berry shrink-0" />
                      )}
                      <span>{pincodeStatus.message}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="chk-line1" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                      Address Line 1 (Flat, Building, Street) *
                    </label>
                    <input
                      id="chk-line1"
                      type="text"
                      required
                      value={line1}
                      onChange={(e) => setLine1(e.target.value)}
                      placeholder="House / Flat No., Building Name, Street"
                      className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                    />
                  </div>

                  <div>
                    <label htmlFor="chk-line2" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                      Landmark / Area (Optional)
                    </label>
                    <input
                      id="chk-line2"
                      type="text"
                      value={line2}
                      onChange={(e) => setLine2(e.target.value)}
                      placeholder="Near landmark or locality"
                      className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chk-city" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                        City *
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Auto-filled from pincode"
                        className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-state" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                        State *
                      </label>
                      <input
                        id="chk-state"
                        type="text"
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        placeholder="Auto-filled from pincode"
                        className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] hover:bg-ink transition-colors"
              >
                Continue to Preview Payment
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-line flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Stage A Simulation
                  </p>
                  <h2 className="font-serif text-2xl text-ink">
                    3. Preview Payment
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-berry underline"
                >
                  Edit Address
                </button>
              </div>

              <div className="p-4 bg-cream border border-line rounded-[2px] text-xs space-y-1.5">
                <p className="font-semibold text-ink uppercase tracking-wider">
                  Delivering To
                </p>
                <p className="text-ink">
                  {resolvedAddress.fullName} · {resolvedAddress.phone}
                </p>
                <p className="text-muted">
                  {resolvedAddress.line1}
                  {resolvedAddress.line2 ? `, ${resolvedAddress.line2}` : ""},{" "}
                  {resolvedAddress.city}, {resolvedAddress.state} —{" "}
                  {resolvedAddress.pincode}
                </p>
              </div>

              <div className="p-5 border border-berry/40 bg-blush rounded-[2px] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-berry">
                  <Lock className="w-4 h-4" />
                  <span>Prepaid Online Checkout (Preview Screen)</span>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  In the live store, orders are processed via{" "}
                  <strong className="text-ink">Razorpay Prepaid Checkout</strong>{" "}
                  (UPI, Cards, NetBanking). Cash on Delivery is not offered. No
                  card or bank details are collected in UI preview mode.
                </p>
                <div className="pt-2 flex items-center justify-between text-base font-bold text-ink border-t border-line">
                  <span>Amount to Authorize</span>
                  <span className="tabular-nums">{formatInr(cartSubtotal)}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSimulateOutcome("PAID")}
                  className="min-h-[48px] px-5 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
                >
                  Simulate Successful Payment
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateOutcome("FAILED")}
                  className="min-h-[48px] px-5 border border-line bg-cream text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:border-berry transition-colors"
                >
                  Simulate Payment Failure
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Order Summary */}
        <aside className="lg:col-span-5 bg-elevated border border-line p-6 sm:p-7 rounded-[2px] space-y-5 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl text-ink border-b border-line pb-3">
            In Your Bag ({cartCount})
          </h2>

          <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.colorId}`}
                className="flex items-center gap-3.5"
              >
                <div className="relative w-14 h-18 bg-cream border border-line shrink-0 rounded-[2px] overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.productName}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink truncate">
                    {item.productName}
                  </p>
                  <p className="text-xs text-muted">
                    {item.colorName} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-ink tabular-nums shrink-0">
                  {formatInr(item.unitPrice * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-line space-y-2.5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Bag MRP</span>
              <span className="tabular-nums">{formatInr(cartMrpTotal)}</span>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-muted">
                <span>Savings</span>
                <span className="tabular-nums text-berry">- {formatInr(savings)}</span>
              </div>
            )}
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span className="font-semibold text-berry">Free</span>
            </div>
            <div className="pt-3 border-t border-line flex justify-between text-base font-bold text-ink">
              <span>Total</span>
              <span className="tabular-nums">{formatInr(cartSubtotal)}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-line text-xs text-muted space-y-1.5">
            <p className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-berry shrink-0" />
              <span>Free delivery across serviceable Indian pincodes.</span>
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-berry shrink-0" />
              <span>Unshipped orders can be cancelled with full refund.</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
