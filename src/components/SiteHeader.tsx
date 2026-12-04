"use client";

import {
  Check,
  ChevronDown,
  Heart,
  Menu,
  Palette,
  Search,
  Shield,
  ShoppingBag,
  Sparkles,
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
import { PALETTE_OPTIONS } from "@/lib/palettes";

const QUICK_SEARCHES = [
  "Structured Totes",
  "Crossbody",
  "Evening Clutch",
  "Midnight Navy",
  "Terracotta",
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    isPreview,
    palette,
    setPalette,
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setShopMenuOpen(false);
    setMobileMenuOpen(false);
    setPaletteMenuOpen(false);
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

  const activePalette = PALETTE_OPTIONS.find((p) => p.id === palette) ?? PALETTE_OPTIONS[3];

  return (
    <header className="sticky top-0 z-40 no-print">
      {/* Announcement Bar */}
      <div className="bg-rose-soft text-ink text-[11px] sm:text-xs tracking-[0.14em] uppercase py-2 px-4 text-center border-b border-line font-semibold">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap">
          <span>{settings.announcementText}</span>
          <span className="hidden sm:inline opacity-45" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline text-muted font-medium">
            Handcrafted Silhouettes · Prepaid Checkout
          </span>
        </div>
      </div>

      {/* Slim Non-Overlapping UI Preview Strip */}
      {isPreview && (
        <div className="relative bg-cream/95 border-b border-line px-3 sm:px-6 lg:px-8 py-1.5 text-[11px]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink">
              <Sparkles className="w-3 h-3 text-berry shrink-0" />
              <span>Preview with sample data</span>
            </span>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setPaletteMenuOpen((v) => !v)}
                  aria-expanded={paletteMenuOpen}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blush border border-line rounded-[2px] font-semibold text-ink hover:border-berry transition-colors"
                >
                  <Palette className="w-3 h-3 text-berry" />
                  <span>{activePalette?.name ?? "Sage & Cream"}</span>
                  <ChevronDown className="w-3 h-3 text-muted" />
                </button>

                {paletteMenuOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-[250px] bg-elevated border border-line shadow-xl rounded-[2px] p-2.5 z-50 space-y-1">
                    <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Color Theme Options
                    </p>
                    {PALETTE_OPTIONS.map((opt) => {
                      const active = opt.id === palette;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setPalette(opt.id);
                            setPaletteMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-2 text-xs rounded-[2px] border text-left transition-colors ${
                            active
                              ? "border-berry bg-cream font-semibold text-ink"
                              : "border-transparent hover:bg-blush text-ink"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-line shrink-0"
                              style={{ backgroundColor: opt.tokens.berry }}
                            />
                            <span>
                              {opt.name}
                              {opt.isDefault ? " (Chosen)" : ""}
                            </span>
                          </span>
                          {active && <Check className="w-3.5 h-3.5 text-berry shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                href="/admin"
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-berry text-blush rounded-[2px] font-semibold uppercase tracking-[0.1em] text-[10px] hover:bg-ink transition-colors"
              >
                <Shield className="w-3 h-3" />
                <span>Admin Panel</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Split Editorial Bar */}
      <div className="bg-blush/95 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] lg:h-[86px] grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Left Navigation (Desktop) & Hamburger (Mobile) */}
          <div className="flex items-center gap-1 lg:gap-6">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -ml-2 text-ink hover:text-berry transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search handbags"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-ink hover:text-berry transition-colors"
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
                  <div className="absolute left-0 top-full w-[520px] bg-elevated border border-line shadow-xl p-6 grid grid-cols-2 gap-6 z-50 rounded-[2px]">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold mb-3">
                        By Silhouette
                      </p>
                      <ul className="space-y-2.5">
                        <li>
                          <Link
                            href="/shop"
                            onClick={() => setShopMenuOpen(false)}
                            className="text-sm font-medium text-ink hover:text-berry block py-0.5"
                          >
                            All Handbags
                          </Link>
                        </li>
                        {categories.map((cat) => (
                          <li key={cat.id}>
                            <Link
                              href={`/shop?category=${cat.slug}`}
                              onClick={() => setShopMenuOpen(false)}
                              className="text-sm text-muted hover:text-ink block py-0.5 transition-colors"
                            >
                              {cat.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-l border-line pl-6 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold mb-3">
                          Curated Edits
                        </p>
                        <ul className="space-y-2.5">
                          <li>
                            <Link
                              href="/shop?filter=new"
                              onClick={() => setShopMenuOpen(false)}
                              className="text-sm text-ink hover:text-berry block py-0.5"
                            >
                              New Arrivals
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/shop?filter=bestsellers"
                              onClick={() => setShopMenuOpen(false)}
                              className="text-sm text-ink hover:text-berry block py-0.5"
                            >
                              Bestsellers
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/track"
                              onClick={() => setShopMenuOpen(false)}
                              className="text-sm text-muted hover:text-ink block py-0.5"
                            >
                              Track an Order
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <p className="text-[11px] text-muted border-t border-line pt-3">
                        Free shipping across India on every piece.
                      </p>
                    </div>
                  </div>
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
          <div className="flex items-center justify-end gap-1 sm:gap-2">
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
              className="relative inline-flex items-center justify-center w-11 h-11 text-ink hover:text-berry transition-colors"
            >
              <Heart className="w-[19px] h-[19px]" />
              {favourites.length > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-berry text-blush text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {favourites.length}
                </span>
              )}
            </Link>

            <Link
              href={customer ? "/account" : "/login"}
              aria-label={customer ? "My account" : "Sign in"}
              className="hidden sm:inline-flex relative items-center justify-center w-11 h-11 text-ink hover:text-berry transition-colors"
            >
              <User className="w-[19px] h-[19px]" />
              {customer && (
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-gold"
                />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative inline-flex items-center justify-center w-11 h-11 -mr-1.5 sm:mr-0 text-ink hover:text-berry transition-colors"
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

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-full max-w-[320px] bg-blush h-full border-r border-line flex flex-col justify-between overflow-y-auto z-10">
            <div>
              <div className="px-5 py-4 border-b border-line flex items-center justify-between">
                <Logo compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 inline-flex items-center justify-center text-ink"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 space-y-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold mb-3">
                    Shop Handbags
                  </p>
                  <ul className="space-y-1">
                    <li>
                      <Link
                        href="/shop"
                        className="block py-2.5 text-sm font-medium text-ink border-b border-line/60"
                      >
                        All Handbags
                      </Link>
                    </li>
                    {categories.map((cat) => (
                      <li key={cat.id}>
                        <Link
                          href={`/shop?category=${cat.slug}`}
                          className="block py-2.5 text-sm text-ink border-b border-line/60"
                        >
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/shop?filter=new"
                        className="block py-2.5 text-sm text-ink border-b border-line/60"
                      >
                        New Arrivals
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/shop?filter=bestsellers"
                        className="block py-2.5 text-sm text-ink"
                      >
                        Bestsellers
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold mb-3">
                    Client Services
                  </p>
                  <ul className="space-y-1 text-sm">
                    <li>
                      <Link href={customer ? "/account" : "/login"} className="block py-2 text-ink">
                        {customer ? "My Account & Orders" : "Sign In / Create Account"}
                      </Link>
                    </li>
                    <li>
                      <Link href="/track" className="block py-2 text-ink">
                        Track Order
                      </Link>
                    </li>
                    <li>
                      <Link href="/about" className="block py-2 text-ink">
                        About The Iconic Bags
                      </Link>
                    </li>
                    <li>
                      <Link href="/contact" className="block py-2 text-ink">
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-line bg-cream text-xs text-muted space-y-1.5">
              <p className="font-semibold text-ink">Free Shipping Across India</p>
              <p>Prepaid Checkout via Razorpay</p>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block underline text-berry pt-1"
              >
                Instagram {settings.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
