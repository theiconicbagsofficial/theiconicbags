"use client";

import {
  ChevronDown,
  Heart,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { useStore } from "@/components/StoreProvider";
import { formatInr } from "@/lib/format";

const QUICK_SEARCHES = [
  "Structured Totes",
  "Crossbody",
  "Evening Clutch",
  "Midnight Navy",
  "Terracotta",
];

/** The Shop menu: silhouettes on the left, curated edits on the right. Shared by the laptop and phone headers. */
function ShopMenuPanel({
  categories,
  onNavigate,
  className,
}: {
  categories: { id: string; name: string; slug: string }[];
  onNavigate: () => void;
  className: string;
}) {
  return (
    <div className={`grid bg-elevated border border-line shadow-xl z-50 ${className}`}>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold mb-3">By Silhouette</p>
        <ul className="space-y-2.5">
          <li>
            <Link href="/shop" onClick={onNavigate} className="text-sm font-medium text-ink hover:text-berry block py-0.5">
              All Handbags
            </Link>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                href={`/shop?category=${cat.slug}`}
                onClick={onNavigate}
                className="text-sm text-muted hover:text-ink block py-0.5 transition-colors"
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-l border-line pl-5 sm:pl-6 flex flex-col justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold mb-3">Curated Edits</p>
          <ul className="space-y-2.5">
            <li>
              <Link href="/shop?filter=new" onClick={onNavigate} className="text-sm text-ink hover:text-berry block py-0.5">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link href="/shop?filter=bestsellers" onClick={onNavigate} className="text-sm text-ink hover:text-berry block py-0.5">
                Bestsellers
              </Link>
            </li>
            <li>
              <Link href="/track" onClick={onNavigate} className="text-sm text-muted hover:text-ink block py-0.5">
                Track an Order
              </Link>
            </li>
          </ul>
        </div>
        <p className="text-[11px] text-muted border-t border-line pt-3">
          Pan-India delivery (pincode shipping extra) · Prepaid &amp; COD (+₹100).
        </p>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    settings,
    products,
    categories,
    cartCount,
    favourites,
    customer,
    isSearchOpen,
    setIsSearchOpen,
    setIsCartOpen,
  } = useStore();

  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setShopMenuOpen(false);
    setIsSearchOpen(false);
  }, [pathname, setIsSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.colors.some((c) => c.colorName.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [products, searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setIsSearchOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-40 no-print">
      {/* Announcement Bar */}
      <div className="bg-rose-soft text-ink text-[10px] sm:text-xs tracking-[0.08em] sm:tracking-[0.14em] uppercase py-2 sm:py-2.5 px-3 sm:px-4 text-center border-b border-line font-semibold">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap">
          <span>{settings.announcementText}</span>
          <span className="hidden sm:inline opacity-45" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline text-muted font-medium">
            Handcrafted Silhouettes
          </span>
        </div>
      </div>

      {/* Main Split Editorial Bar */}
      <div className="bg-blush/95 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[60px] sm:h-[68px] lg:h-[86px] grid grid-cols-[1fr_auto_1fr] items-center gap-1 sm:gap-2">
          {/* Left Navigation (Desktop) & Hamburger (Mobile) */}
          <div className="flex items-center gap-0.5 sm:gap-1 lg:gap-6">
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search handbags"
              className="lg:hidden inline-flex items-center justify-center w-10 sm:w-11 h-11 text-ink hover:text-berry transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <nav aria-label="Primary Left" className="hidden lg:flex items-center gap-7">
              <div
                className="relative"
                onMouseEnter={() => setShopMenuOpen(true)}
                onMouseLeave={() => setShopMenuOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={shopMenuOpen}
                  onClick={() => setShopMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:text-berry py-3 transition-colors"
                >
                  <span>Shop</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      shopMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {shopMenuOpen && (
                  <ShopMenuPanel
                    categories={categories}
                    onNavigate={() => setShopMenuOpen(false)}
                    className="absolute left-0 top-full w-[520px] grid-cols-2 gap-6 p-6 rounded-[2px]"
                  />
                )}
              </div>

              <Link
                href="/shop?filter=new"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:text-berry py-2 transition-colors"
              >
                New In
              </Link>
              <Link
                href="/shop?filter=bestsellers"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:text-berry py-2 transition-colors"
              >
                Bestsellers
              </Link>
              <Link
                href="/about"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:text-berry py-2 transition-colors"
              >
                About
              </Link>
            </nav>
          </div>

          {/* Center Centered Wordmark */}
          <div className="flex justify-center">
            <div className="hidden sm:block">
              <Logo />
            </div>
            <div className="sm:hidden">
              <Logo compact />
            </div>
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-2">
            <Link
              href="/track"
              className="hidden xl:inline-flex items-center text-xs font-semibold uppercase tracking-[0.15em] text-muted hover:text-ink px-2.5 py-2 transition-colors"
            >
              Track Order
            </Link>

            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Toggle search"
              aria-expanded={isSearchOpen}
              className="hidden lg:inline-flex items-center justify-center w-11 h-11 text-ink hover:text-berry transition-colors"
            >
              <Search className="w-[19px] h-[19px]" />
            </button>

            <Link
              href="/favourites"
              aria-label={`Favourites (${favourites.length} saved)`}
              className="relative inline-flex items-center justify-center w-10 sm:w-11 h-11 text-ink hover:text-berry transition-colors"
            >
              <Heart className="w-[19px] h-[19px]" />
              {favourites.length > 0 && (
                <span className="absolute top-1.5 right-1 sm:right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-berry text-blush text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {favourites.length}
                </span>
              )}
            </Link>

            <Link
              href={customer ? "/account" : "/login"}
              aria-label={customer ? "My account" : "Sign in"}
              className="relative inline-flex items-center justify-center w-10 sm:w-11 h-11 text-ink hover:text-berry transition-colors"
            >
              <User className="w-[19px] h-[19px]" />
              {customer && (
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2 sm:right-2.5 w-2 h-2 rounded-full bg-gold"
                />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative inline-flex items-center justify-center w-10 sm:w-11 h-11 -mr-1.5 sm:mr-0 text-ink hover:text-berry transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px]" />
              <span
                className={`absolute top-1.5 right-1 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums ${
                  cartCount > 0
                    ? "bg-berry text-blush"
                    : "bg-cream text-ink border border-line"
                }`}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Phone and tablet: the same links as the laptop bar, in a row under the logo */}
        <div className="lg:hidden relative border-t border-line/70">
          {shopMenuOpen && (
            <button
              type="button"
              aria-label="Close shop menu"
              onClick={() => setShopMenuOpen(false)}
              className="fixed inset-0 z-40 cursor-default"
            />
          )}
          <nav
            aria-label="Primary"
            className="relative z-50 max-w-7xl mx-auto px-4 h-11 flex items-center justify-between sm:justify-center gap-3 min-[380px]:gap-4 sm:gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              aria-expanded={shopMenuOpen}
              onClick={() => setShopMenuOpen((v) => !v)}
              className="shrink-0 inline-flex items-center gap-1 text-[10px] min-[380px]:text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-ink hover:text-berry py-3 transition-colors"
            >
              <span>Shop</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${shopMenuOpen ? "rotate-180" : ""}`} />
            </button>
            {[
              { href: "/shop?filter=new", label: "New In" },
              { href: "/shop?filter=bestsellers", label: "Bestsellers" },
              { href: "/about", label: "About" },
              { href: "/track", label: "Track Order" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="shrink-0 text-[10px] min-[380px]:text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-ink hover:text-berry py-3 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          {shopMenuOpen && (
            <ShopMenuPanel
              categories={categories}
              onNavigate={() => setShopMenuOpen(false)}
              className="absolute inset-x-0 top-full grid-cols-2 gap-5 p-5 border-x-0"
            />
          )}
        </div>
      </div>

      {/* Expandable Live Search Drawer */}
      {isSearchOpen && (
        <div
          role="dialog"
          aria-label="Search catalogue"
          className="bg-elevated border-b border-line shadow-lg"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
              <Search className="w-4 h-4 text-muted absolute left-3.5 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search totes, crossbodies, clutches, or shades..."
                aria-label="Search handbags"
                className="w-full h-11 pl-10 pr-10 bg-blush border border-line text-sm text-ink placeholder:text-muted rounded-[2px] focus:outline-none focus:border-berry"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex items-center justify-center w-11 h-11 border border-line text-ink hover:bg-cream rounded-[2px] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-3 flex items-center gap-2 flex-wrap">
              <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                Popular:
              </span>
              {QUICK_SEARCHES.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    router.push(`/shop?q=${encodeURIComponent(tag)}`);
                  }}
                  className="text-xs px-3 py-1.5 bg-cream text-ink hover:bg-berry hover:text-blush border border-line rounded-[2px] transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>

            {searchSuggestions.length > 0 && (
              <div className="mt-4 pt-4 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-3">
                {searchSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="flex items-center gap-3 p-2 hover:bg-blush border border-transparent hover:border-line rounded-[2px] transition-colors"
                  >
                    <div className="relative w-12 h-16 bg-cream shrink-0 overflow-hidden rounded-[2px]">
                      <Image
                        src={item.colors[0]?.images[0] ?? "/images/sample/tote-navy.jpg"}
                        alt={item.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-muted">
                        {item.categoryName}
                      </p>
                      <p className="text-sm font-medium text-ink truncate">
                        {item.name}
                      </p>
                      <p className="text-xs font-semibold text-berry tabular-nums">
                        {formatInr(item.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
