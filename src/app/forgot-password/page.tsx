"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { verifyPreviewCode } from "@/lib/services/storefront";

export default function ForgotPasswordPage() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setCodeSent(true);
    showToast("Preview reset code sent. Use 123456.");
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!verifyPreviewCode(code)) {
      setError("Invalid reset code. Preview: use 123456.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setDone(true);
    showToast("Password updated (Preview).", "success");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-20">
      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-8 space-y-6">
        <div className="border-b border-line pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-1">
            Account Recovery
          </p>
          <h1 className="font-serif text-3xl text-ink">Reset Password</h1>
        </div>

        {error && (
          <div role="alert" className="p-3.5 bg-cream border border-berry text-xs text-ink rounded-[2px] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-berry shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {done ? (
          <div className="space-y-4">
            <div className="p-4 bg-cream border border-berry/40 rounded-[2px] flex items-start gap-3 text-sm text-ink">
              <CheckCircle2 className="w-5 h-5 text-berry shrink-0 mt-0.5" />
              <span>
                Your password has been reset in preview mode. You can now sign in.
              </span>
            </div>
            <Link
              href="/login"
              className="w-full min-h-[46px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] flex items-center justify-center"
            >
              Return to Sign In
            </Link>
          </div>
        ) : !codeSent ? (
          <form onSubmit={handleSendCode} className="space-y-4">
            <div>
              <label htmlFor="fp-email" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Registered Email Address
              </label>
              <input
                id="fp-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[46px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
            >
              Send Verification Code
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div className="p-3 bg-cream border border-line rounded-[2px] flex items-center justify-between text-xs">
              <span className="text-muted">Sent to {email}</span>
              <span className="font-semibold text-berry">Preview: 123456</span>
            </div>
            <div>
              <label htmlFor="fp-code" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                6-Digit Reset Code
              </label>
              <input
                id="fp-code"
                type="text"
                inputMode="numeric"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="123456"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm tracking-[0.25em] font-semibold rounded-[2px]"
              />
            </div>
            <div>
              <label htmlFor="fp-new" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                New Password
              </label>
              <input
                id="fp-new"
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[46px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
            >
              Update Password
            </button>
          </form>
        )}

        <p className="text-xs text-muted text-center pt-2 border-t border-line">
          Remembered your password?{" "}
          <Link href="/login" className="text-berry font-semibold underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
