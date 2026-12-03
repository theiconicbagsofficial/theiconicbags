"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { verifyPreviewCode } from "@/lib/services/storefront";

export default function SignupPage() {
  const router = useRouter();
  const { registerCustomer, showToast } = useStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleSendCode = () => {
    setError("");
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter your name and a valid email address first.");
      return;
    }
    setCodeSent(true);
    showToast("Preview verification code sent. Use 123456.", "default");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!codeSent) {
      setError("Click 'Send Code' to verify your email address first.");
      return;
    }
    if (!verifyPreviewCode(code)) {
      setError("Incorrect verification code. Preview: use 123456.");
      return;
    }
    registerCustomer({ name, email, phone });
    router.push("/account");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-20">
      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-8 space-y-6">
        <div className="border-b border-line pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-1">
            Client Registration
          </p>
          <h1 className="font-serif text-3xl text-ink">Create Account</h1>
          <p className="text-xs text-muted mt-1.5">
            Save your delivery addresses, track orders, and download invoices.
          </p>
        </div>

        {error && (
          <div role="alert" className="p-3.5 bg-cream border border-berry text-xs text-ink rounded-[2px] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-berry shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="su-name" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Full Name
            </label>
            <input
              id="su-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>

          <div>
            <label htmlFor="su-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Mobile Number
            </label>
            <input
              id="su-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="10-digit mobile number"
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="su-email" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Email Address
            </label>
            <div className="flex gap-2">
              <input
                id="su-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
              />
              <button
                type="button"
                onClick={handleSendCode}
                className="h-11 px-4 border border-berry bg-cream text-ink text-xs font-semibold uppercase tracking-wider rounded-[2px] hover:bg-berry hover:text-blush transition-colors shrink-0"
              >
                {codeSent ? "Resend" : "Send Code"}
              </button>
            </div>
          </div>

          {codeSent && (
            <div className="p-3.5 bg-cream border border-line rounded-[2px] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="su-code" className="text-xs font-semibold uppercase tracking-wider text-ink">
                  Email Code
                </label>
                <span className="text-[11px] font-semibold text-berry bg-blush px-2 py-0.5 border border-line rounded-[2px]">
                  Preview: use 123456
                </span>
              </div>
              <input
                id="su-code"
                type="text"
                inputMode="numeric"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="123456"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm tracking-[0.25em] font-semibold rounded-[2px] tabular-nums"
              />
            </div>
          )}

          <div>
            <label htmlFor="su-password" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Password
            </label>
            <input
              id="su-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors inline-flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Create Account</span>
          </button>
        </form>

        <p className="text-xs text-muted text-center pt-2 border-t border-line">
          Already have an account?{" "}
          <Link href="/login" className="text-berry font-semibold underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
