"use client";

import { usePathname } from "next/navigation";
import React from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingUtilities } from "@/components/FloatingUtilities";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <>
        {children}
        <FloatingUtilities />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CartDrawer />
      <FloatingUtilities />
    </div>
  );
}
