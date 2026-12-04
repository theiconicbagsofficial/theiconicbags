"use client";

import { Lock, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Logo } from "@/components/Logo";
import { useStore } from "@/components/StoreProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { isPreview, loginAdmin } = useStore();
  const [email, setEmail] = useState("owner@theiconicbags.example");
  const [password, setPassword] = useState("preview-pass");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAdmin(email);
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-blush flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-elevated border border-line rounded-[2px] p-7 sm:p-9 space-y-6 shadow-sm">
        <div className="flex flex-col items-center text-center space-y-2">
          <Logo />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold pt-2">
            Owner Portal
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl text-ink">
            The Iconic Bags Admin
          </h1>
          <p className="text-xs text-muted leading-relaxed">
            Manage catalogue, stock, prepaid orders, plain invoices, banners, and store settings.
          </p>
        </div>

        {isPreview && (
          <div className="p-3.5 bg-cream border border-line rounded-[2px] flex items-start gap-2.5 text-xs text-ink">
            <Sparkles className="w-4 h-4 text-berry shrink-0 mt-0.5" />
            <span>
              <strong>Preview Mode:</strong> Any email and password signs into the interactive sample admin workspace.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="adm-email" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Admin Email
            </label>
            <input
              id="adm-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>

          <div>
            <label htmlFor="adm-pass" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Password
            </label>
            <input
              id="adm-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-ink transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Sign In to Admin Panel</span>
          </button>
        </form>

        <div className="pt-4 border-t border-line flex items-center justify-between text-xs">
          <Link href="/" className="text-berry font-semibold underline underline-offset-4 hover:text-ink">
            View Storefront
          </Link>
          <span className="text-muted">Sage & Cream Edition</span>
        </div>
      </div>
    </div>
  );
}
