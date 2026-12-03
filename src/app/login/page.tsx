"use client";

import { ArrowRight, KeyRound, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useStore } from "@/components/StoreProvider";

export default function LoginPage() {
  const router = useRouter();
  const { isPreview, loginWithEmail, loginDemoCustomer } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    loginWithEmail(email);
    router.push("/account");
  };

  const handleDemoLogin = () => {
    loginDemoCustomer();
    router.push("/account");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-20">
      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-8 space-y-6">
        <div className="border-b border-line pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-1">
            Client Account
          </p>
          <h1 className="font-serif text-3xl text-ink">Sign In</h1>
          <p className="text-xs text-muted mt-1.5">
            Access your orders, plain invoices, and saved delivery addresses.
          </p>
        </div>

        {isPreview && (
          <div className="p-4 bg-cream border border-berry/40 rounded-[2px] space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-ink">
              <Sparkles className="w-4 h-4 text-gold shrink-0" />
              <span>Preview Mode Quick Access</span>
            </div>
            <p className="text-xs text-muted">
              Any email works in preview, or enter the seeded demo customer with sample orders across every status:
            </p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full min-h-[44px] px-4 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.15em] rounded-[2px] hover:bg-ink transition-colors flex items-center justify-center gap-2"
            >
              <span>Continue as Demo Customer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@theiconicbags.example"
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="login-password" className="text-xs font-semibold uppercase tracking-wider text-ink">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-berry hover:text-ink underline underline-offset-4"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (any text in preview)"
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] border border-berry bg-blush text-ink hover:bg-berry hover:text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        </form>

        <p className="text-xs text-muted text-center pt-2 border-t border-line">
          New to The Iconic Bags?{" "}
          <Link href="/signup" className="text-berry font-semibold underline underline-offset-4">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
