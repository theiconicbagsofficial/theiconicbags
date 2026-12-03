"use client";

import { SlidersHorizontal, Search, X, ChevronDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import {
  filterProducts,
  getActiveCategories,
  getAllUniqueColorNames,
} from "@/lib/services/storefront";
import type { ShopFilterParams } from "@/lib/types";

const ITEMS_PER_PAGE = 8;

const PRICE_BANDS = [
  { id: "all", label: "All Prices", min: undefined, max: undefined },
  { id: "under-2500", label: "Under ₹2,500", min: undefined, max: 2499 },
  { id: "2500-3500", label: "₹2,500 – ₹3,500", min: 2500, max: 3500 },
  { id: "above-3500", label: "Above ₹3,500", min: 3501, max: undefined },
];

export function ShopCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { products } = useStore();

  const categories = useMemo(() => getActiveCategories(), []);
  const allColors = useMemo(() => getAllUniqueColorNames(products), [products]);

  const category = searchParams.get("category") ?? "all";
  const filter = (searchParams.get("filter") as ShopFilterParams["filter"]) ?? "all";
  const color = searchParams.get("color") ?? "";
  const q = searchParams.get("q") ?? "";
  const minPriceParam = searchParams.get("minPrice");
  const maxPriceParam = searchParams.get("maxPrice");
  const inStockOnly = searchParams.get("inStock") === "1";
  const sort = (searchParams.get("sort") as ShopFilterParams["sort"]) ?? "featured";
  const pageParam = Number(searchParams.get("page") ?? "1") || 1;

  const [localSearch, setLocalSearch] = useState(q);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  useEffect(() => {
    setLocalSearch(q);
  }, [q]);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, val] of Object.entries(updates)) {
      if (val === null || val === "" || val === "all") {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    }
    if (!("page" in updates)) {
      next.delete("page");
    }
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const clearAllFilters = () => {
    setLocalSearch("");
    router.push(pathname, { scroll: false });
  };

  const activePriceBand = useMemo(() => {
    const min = minPriceParam ? Number(minPriceParam) : undefined;
    const max = maxPriceParam ? Number(maxPriceParam) : undefined;
    return (
      PRICE_BANDS.find((b) => b.min === min && b.max === max)?.id ?? "all"
    );
  }, [minPriceParam, maxPriceParam]);

  const filtered = useMemo(
    () =>
      filterProducts(
        {
          category,
          filter,
          color: color || undefined,
          q: q || undefined,
          minPrice: minPriceParam ? Number(minPriceParam) : undefined,
          maxPrice: maxPriceParam ? Number(maxPriceParam) : undefined,
          inStockOnly,
          sort,
        },
        products
      ),
    [category, filter, color, q, minPriceParam, maxPriceParam, inStockOnly, sort, products]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(Math.max(1, pageParam), totalPages);
  const visibleProducts = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const activeFilterCount =
    (category !== "all" ? 1 : 0) +
    (filter !== "all" ? 1 : 0) +
    (color ? 1 : 0) +
    (q ? 1 : 0) +
    (activePriceBand !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const currentHeading =
    categories.find((c) => c.slug === category)?.name ??
    (filter === "bestsellers"
      ? "Signature Bestsellers"
      : filter === "new"
      ? "New Arrivals"
      : "All Handbags");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Title Bar */}
      <div className="border-b border-line pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-1.5">
            The Iconic Bags Catalogue
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
            {currentHeading}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Showing {filtered.length} {filtered.length === 1 ? "silhouette" : "silhouettes"} · Complimentary shipping across India
          </p>
        </div>

        {/* Inline Catalogue Search */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateParams({ q: localSearch.trim() || null });
          }}
          className="flex items-center gap-2 w-full md:w-auto"
        >
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                if (e.target.value === "" && q !== "") {
                  updateParams({ q: null });
                }
              }}
              placeholder="Search in catalogue..."
              aria-label="Search in catalogue"
              className="w-full h-11 pl-9 pr-3 bg-elevated border border-line text-sm text-ink placeholder:text-muted rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-4 border border-berry bg-berry text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] hover:bg-ink transition-colors shrink-0"
          >
            Find
          </button>
        </form>
      </div>

      {/* Sticky Top Atelier Filter Bar (Desktop) + Mobile Trigger */}
      <div className="mb-8 space-y-4">
        {/* Category Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => updateParams({ category: null, filter: null })}
            className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border rounded-[2px] whitespace-nowrap min-h-[42px] transition-colors ${
              category === "all" && filter === "all"
                ? "bg-berry text-blush border-berry"
                : "bg-elevated text-ink border-line hover:border-berry"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => updateParams({ filter: filter === "bestsellers" ? null : "bestsellers" })}
            className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border rounded-[2px] whitespace-nowrap min-h-[42px] transition-colors ${
              filter === "bestsellers"
                ? "bg-berry text-blush border-berry"
                : "bg-elevated text-ink border-line hover:border-berry"
            }`}
          >
            Bestsellers
          </button>
          <button
            type="button"
            onClick={() => updateParams({ filter: filter === "new" ? null : "new" })}
            className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border rounded-[2px] whitespace-nowrap min-h-[42px] transition-colors ${
              filter === "new"
                ? "bg-berry text-blush border-berry"
                : "bg-elevated text-ink border-line hover:border-berry"
            }`}
          >
            New Arrivals
          </button>
          {categories.map((cat) => {
            const active = category === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  updateParams({ category: active ? null : cat.slug })
                }
                className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border rounded-[2px] whitespace-nowrap min-h-[42px] transition-colors ${
                  active
                    ? "bg-berry text-blush border-berry"
                    : "bg-elevated text-ink border-line hover:border-berry"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Desktop Secondary Filter Row */}
        <div className="hidden md:flex items-center justify-between gap-4 bg-cream/70 border border-line px-4 py-3 rounded-[2px] flex-wrap">
          <div className="flex items-center gap-4 flex-wrap">
            {/* Price Band */}
            <div className="flex items-center gap-1.5">
              <label htmlFor="desktop-price" className="text-[11px] uppercase tracking-[0.14em] text-muted font-semibold">
                Price:
              </label>
              <select
                id="desktop-price"
                value={activePriceBand}
                onChange={(e) => {
                  const chosen = PRICE_BANDS.find((b) => b.id === e.target.value);
                  updateParams({
                    minPrice: chosen?.min !== undefined ? String(chosen.min) : null,
                    maxPrice: chosen?.max !== undefined ? String(chosen.max) : null,
                  });
                }}
                className="h-9 px-2.5 bg-elevated border border-line text-xs text-ink rounded-[2px]"
              >
                {PRICE_BANDS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Colour Filter */}
            <div className="flex items-center gap-1.5">
              <label htmlFor="desktop-color" className="text-[11px] uppercase tracking-[0.14em] text-muted font-semibold">
                Shade:
              </label>
              <select
                id="desktop-color"
                value={color}
                onChange={(e) => updateParams({ color: e.target.value || null })}
                className="h-9 px-2.5 bg-elevated border border-line text-xs text-ink rounded-[2px]"
              >
                <option value="">All Shades</option>
                {allColors.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* In Stock Only */}
            <label className="inline-flex items-center gap-2 text-xs text-ink cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) =>
                  updateParams({ inStock: e.target.checked ? "1" : null })
                }
                className="w-4 h-4 accent-berry"
              />
              <span>In stock only</span>
            </label>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-berry hover:text-ink underline underline-offset-4"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear all ({activeFilterCount})</span>
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <label htmlFor="desktop-sort" className="text-[11px] uppercase tracking-[0.14em] text-muted font-semibold">
              Sort:
            </label>
            <select
              id="desktop-sort"
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className="h-9 px-3 bg-elevated border border-line text-xs font-medium text-ink rounded-[2px]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Mobile Filter & Sort Trigger Row */}
        <div className="flex md:hidden items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileSheetOpen(true)}
            className="flex-1 min-h-[44px] px-4 bg-elevated border border-line rounded-[2px] flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>
              Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </span>
          </button>

          <div className="relative flex-1">
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className="w-full min-h-[44px] pl-3 pr-8 bg-elevated border border-line rounded-[2px] text-xs font-semibold uppercase tracking-[0.12em] text-ink appearance-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low-High</option>
              <option value="price-desc">Price: High-Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Product Grid or Designed Empty State */}
      {visibleProducts.length === 0 ? (
        <div className="border border-line bg-elevated rounded-[2px] py-16 px-6 text-center max-w-xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold mb-2">
            No Matches Found
          </p>
          <h2 className="font-serif text-2xl text-ink mb-2">
            No silhouettes match those filters
          </h2>
          <p className="text-sm text-muted mb-6">
            Try clearing your shade, price range, or search keyword to explore the full collection.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Catalogue pagination"
              className="mt-12 pt-8 border-t border-line flex items-center justify-center gap-2"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => updateParams({ page: String(safePage - 1) })}
                className="min-h-[44px] px-4 border border-line bg-elevated text-xs font-semibold uppercase tracking-wider text-ink disabled:opacity-40 rounded-[2px]"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => updateParams({ page: String(num) })}
                  aria-current={num === safePage ? "page" : undefined}
                  className={`min-w-[44px] min-h-[44px] border text-xs font-semibold tabular-nums rounded-[2px] ${
                    num === safePage
                      ? "bg-berry text-blush border-berry"
                      : "bg-elevated text-ink border-line hover:border-berry"
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => updateParams({ page: String(safePage + 1) })}
                className="min-h-[44px] px-4 border border-line bg-elevated text-xs font-semibold uppercase tracking-wider text-ink disabled:opacity-40 rounded-[2px]"
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}

      {/* Mobile Bottom Sheet Filter Drawer */}
      {mobileSheetOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter handbags"
        >
          <div
            className="fixed inset-0 bg-ink/50"
            onClick={() => setMobileSheetOpen(false)}
          />
          <div className="relative z-10 w-full bg-blush border-t border-line rounded-t-[4px] p-5 max-h-[85vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h2 className="font-serif text-xl text-ink">Filter Catalogue</h2>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close filters"
                className="w-10 h-10 inline-flex items-center justify-center text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold mb-2.5">
                Price Range
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PRICE_BANDS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() =>
                      updateParams({
                        minPrice: b.min !== undefined ? String(b.min) : null,
                        maxPrice: b.max !== undefined ? String(b.max) : null,
                      })
                    }
                    className={`min-h-[44px] px-3 text-xs border rounded-[2px] text-left ${
                      activePriceBand === b.id
                        ? "bg-berry text-blush border-berry font-semibold"
                        : "bg-elevated text-ink border-line"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold mb-2.5">
                Shade
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => updateParams({ color: null })}
                  className={`min-h-[40px] px-3 text-xs border rounded-[2px] ${
                    !color
                      ? "bg-berry text-blush border-berry font-semibold"
                      : "bg-elevated text-ink border-line"
                  }`}
                >
                  All Shades
                </button>
                {allColors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() =>
                      updateParams({ color: color === c.name ? null : c.name })
                    }
                    className={`min-h-[40px] px-3 text-xs border rounded-[2px] inline-flex items-center gap-2 ${
                      color === c.name
                        ? "bg-berry text-blush border-berry font-semibold"
                        : "bg-elevated text-ink border-line"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-line"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between py-3 border-y border-line text-sm text-ink">
              <span>Show in-stock items only</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) =>
                  updateParams({ inStock: e.target.checked ? "1" : null })
                }
                className="w-5 h-5 accent-berry"
              />
            </label>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  clearAllFilters();
                  setMobileSheetOpen(false);
                }}
                className="min-h-[46px] border border-line bg-elevated text-xs font-semibold uppercase tracking-wider text-ink rounded-[2px]"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="min-h-[46px] bg-berry text-blush text-xs font-semibold uppercase tracking-wider rounded-[2px]"
              >
                Show {filtered.length} Items
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
