"use client";

import {
  ArrowUpRight,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Newspaper,
  Package,
  RotateCcw,
  Settings,
  ShoppingBag,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useMemo, useState } from "react";
import { AdminLoginCard } from "@/components/admin/AdminLoginCard";
import { Logo } from "@/components/Logo";
import { useStore } from "@/components/StoreProvider";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  exact?: boolean;
}

export function AdminShell({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const {
    isPreview,
    hydrated,
    adminUser,
    logoutAdmin,
    resetSampleData,
    orders,
    contactMessages,
  } = useStore();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const pendingFulfilCount = useMemo(
    () => orders.filter((o) => o.status === "CONFIRMED" || o.status === "PACKING").length,
    [orders]
  );
  const unreadMessagesCount = useMemo(
    () => contactMessages.filter((m) => (m.status ?? "NEW") === "NEW").length,
    [contactMessages]
  );

  const navItems: NavItem[] = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
    {
      href: "/admin/orders",
      label: "Orders",
      icon: ShoppingBag,
      badge: pendingFulfilCount,
    },
    { href: "/admin/orders/bills", label: "Monthly Bills", icon: FileText },
    { href: "/admin/products", label: "Products", icon: Package },
    { href: "/admin/categories", label: "Categories", icon: FolderOpen },
    { href: "/admin/customers", label: "Customers", icon: Users },
    {
      href: "/admin/messages",
      label: "Messages",
      icon: Mail,
      badge: unreadMessagesCount,
    },
    { href: "/admin/newsletter", label: "Subscribers", icon: Newspaper },
    { href: "/admin/banners", label: "Banners", icon: ImageIcon },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];

  const isNavActive = (item: NavItem) => {
    if (item.exact) return pathname === item.href;
    if (item.href === "/admin/orders" && pathname.startsWith("/admin/orders/bills")) {
      return false;
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  // Render Admin sign-in inline right at the current `/admin*` URL when signed out
  if (hydrated && !adminUser) {
    return <AdminLoginCard />;
  }

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-ink text-blush">
      <div>
        <div className="px-5 py-5 border-b border-blush/15 flex items-center justify-between">
          <div>
            <Logo inverted compact />
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-soft mt-2">
              Owner Workspace
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close admin menu"
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-blush/80 hover:text-blush"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="p-3 space-y-1">
          {navItems.map((item) => {
            const active = isNavActive(item);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors min-h-[42px] ${
                  active
                    ? "bg-berry text-blush"
                    : "text-blush/80 hover:bg-blush/10 hover:text-blush"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-rose-soft text-ink text-[10px] font-bold inline-flex items-center justify-center tabular-nums">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-blush/15 space-y-2.5 text-xs">
        {adminUser && (
          <div className="pb-2 border-b border-blush/10">
            <p className="font-semibold text-blush truncate">{adminUser.name}</p>
            <p className="text-[11px] text-blush/65 truncate">{adminUser.email}</p>
          </div>
        )}
        <Link
          href="/"
          className="flex items-center justify-between px-3 py-2 bg-blush/10 hover:bg-blush/15 text-blush rounded-[2px] transition-colors"
        >
          <span>View Live Storefront</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
        <button
          type="button"
          onClick={logoutAdmin}
          className="w-full flex items-center gap-2 px-3 py-2 text-blush/80 hover:text-blush hover:bg-blush/10 rounded-[2px] transition-colors text-left"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-blush text-ink flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-line sticky top-0 h-screen overflow-y-auto no-print">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full overflow-y-auto shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 bg-elevated/95 backdrop-blur border-b border-line px-4 sm:px-6 lg:px-8 py-3 no-print">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open admin navigation"
                className="lg:hidden w-10 h-10 inline-flex items-center justify-center border border-line bg-blush rounded-[2px] text-ink"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  The Iconic Bags · Admin Panel
                </p>
                <h1 className="font-serif text-xl sm:text-2xl text-ink leading-tight">
                  {title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {isPreview && (
                <button
                  type="button"
                  onClick={resetSampleData}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line bg-blush text-[11px] font-semibold uppercase tracking-[0.1em] text-berry hover:border-berry rounded-[2px] transition-colors min-h-[36px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Sample Data</span>
                </button>
              )}
              {actions}
            </div>
          </div>
          {description && (
            <p className="text-xs text-muted mt-1.5 max-w-3xl">{description}</p>
          )}
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
