"use client";

import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import {
  filterProducts,
  getAllUniqueColorNames,
} from "@/lib/services/storefront";
import type { ShopFilterParams } from "@/lib/types";

const ITEMS_PER_PAGE = 9;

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
  const { products, categories } = useStore();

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

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const cat of categories) {
      map.set(cat.id, products.filter((p) => p.categoryId === cat.id).length);
    }
    return map;
  }, [categories, products]);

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

  const activeCategoryObj = categories.find((c) => c.slug === category);
  const currentHeading =
    activeCategoryObj?.name ??
    (filter === "bestsellers"
      ? "Signature Bestsellers"
      : filter === "new"
      ? "New Arrivals"
      : "All Handbags");

  // Shared sidebar filter sections used in both Desktop Left Sidebar and Mobile Filter Drawer
  const renderFilterSections = (compact?: boolean) => (
    <div className="divide-y divide-line">
      {/* Curated Collections */}
      <div className={compact ? "pb-5 space-y-2" : "p-5 space-y-2"}>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold mb-2.5">
          Collections
        </p>
        <div className="space-y-1">
          {[
            { id: "all", label: "All Handbags" },
            { id: "bestsellers", label: "Bestsellers" },
            { id: "new", label: "New Arrivals" },
          ].map((item) => {
            const isSelected =
              item.id === "all"
                ? category === "all" && filter === "all"
                : filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === "all"
                    ? updateParams({ category: null, filter: null })
                    : updateParams({
                        filter: filter === item.id ? null : item.id,
                      })
                }
                className={`w-full px-3 py-2 text-xs text-left rounded-[2px] flex items-center justify-between transition-colors min-h-[38px] ${
                  isSelected
                    ? "bg-berry text-blush font-semibold"
                    : "text-ink hover:bg-cream"
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Silhouette Categories */}
      <div className={compact ? "py-5 space-y-2" : "p-5 space-y-2"}>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold mb-2.5">
          Category
        </p>
        <div className="space-y-1">
          {categories.map((cat) => {
            const active = category === cat.slug;
            const count = categoryCounts.get(cat.id) ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  updateParams({ category: active ? null : cat.slug })
                }
                className={`w-full px-3 py-2 text-xs text-left rounded-[2px] flex items-center justify-between gap-2 transition-colors min-h-[38px] ${
                  active
                    ? "bg-berry text-blush font-semibold"
                    : "text-ink hover:bg-cream"
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span
                  className={`text-[11px] tabular-nums shrink-0 ${
                    active ? "text-blush/85" : "text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className={compact ? "py-5 space-y-2" : "p-5 space-y-2"}>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold mb-2.5">
          Price Range
        </p>
        <div className="space-y-1">
          {PRICE_BANDS.map((b) => {
            const active = activePriceBand === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() =>
                  updateParams({
                    minPrice: b.min !== undefined ? String(b.min) : null,
                    maxPrice: b.max !== undefined ? String(b.max) : null,
                  })
                }
                className={`w-full px-3 py-2 text-xs text-left rounded-[2px] transition-colors min-h-[38px] ${
                  active
                    ? "bg-cream border border-berry text-ink font-semibold"
                    : "text-muted hover:text-ink hover:bg-cream/60 border border-transparent"
                }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Shade Filter */}
      <div className={compact ? "py-5 space-y-2.5" : "p-5 space-y-2.5"}>
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Shade
          </p>
          {color && (
            <button
              type="button"
              onClick={() => updateParams({ color: null })}
              className="text-[11px] text-berry underline"
            >
              Reset
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {allColors.map((c) => {
            const active = color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => updateParams({ color: active ? null : c.name })}
                className={`px-2.5 py-1.5 text-[11px] border rounded-[2px] inline-flex items-center gap-1.5 transition-colors min-h-[34px] ${
                  active
                    ? "bg-berry text-blush border-berry font-semibold"
                    : "bg-blush text-ink border-line hover:border-berry"
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-line shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className={compact ? "pt-5" : "p-5"}>
        <label className="flex items-center justify-between text-xs text-ink cursor-pointer select-none min-h-[36px]">
          <span className="font-medium">In stock items only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) =>
              updateParams({ inStock: e.target.checked ? "1" : null })
            }
            className="w-4 h-4 accent-berry"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Title Bar */}
      <div className="border-b border-line pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-1.5">
            The Iconic Bags Catalogue
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
            {currentHeading}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Showing {filtered.length}{" "}
            {filtered.length === 1 ? "silhouette" : "silhouettes"} · Pan-India
            delivery (Prepaid &amp; COD)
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

      {/* Main Split: Left Sidebar Filters (Desktop) + Product Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Clean Left Filter Sidebar (Desktop lg+) */}
        <aside
          aria-label="Catalogue filters"
          className="hidden lg:block lg:col-span-3 sticky top-24 bg-elevated border border-line rounded-[2px]"
        >
          <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-2">
            <h2 className="font-serif text-lg text-ink">Filters</h2>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-berry hover:text-ink underline underline-offset-4"
              >
                Clear ({activeFilterCount})
              </button>
            )}
          </div>
          {renderFilterSections(false)}
        </aside>

        {/* Right Product Workspace */}
        <div className="lg:col-span-9 space-y-6 min-w-0">
          {/* Desktop Sort & Active Filter Pills Toolbar */}
          <div className="hidden lg:flex items-center justify-between gap-4 pb-3 border-b border-line flex-wrap">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              {activeFilterCount === 0 ? (
                <span className="text-muted">
                  All silhouettes ({filtered.length})
                </span>
              ) : (
                <>
                  {activeCategoryObj && (
                    <button
                      type="button"
                      onClick={() => updateParams({ category: null })}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-cream border border-line text-ink rounded-[2px] hover:border-berry"
                    >
                      <span>{activeCategoryObj.name}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {filter !== "all" && (
                    <button
                      type="button"
                      onClick={() => updateParams({ filter: null })}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-cream border border-line text-ink rounded-[2px] hover:border-berry"
                    >
                      <span>
                        {filter === "bestsellers" ? "Bestsellers" : "New Arrivals"}
                      </span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {activePriceBand !== "all" && (
                    <button
                      type="button"
                      onClick={() =>
                        updateParams({ minPrice: null, maxPrice: null })
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-cream border border-line text-ink rounded-[2px] hover:border-berry"
                    >
                      <span>
                        {PRICE_BANDS.find((b) => b.id === activePriceBand)?.label}
                      </span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {color && (
                    <button
                      type="button"
                      onClick={() => updateParams({ color: null })}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-cream border border-line text-ink rounded-[2px] hover:border-berry"
                    >
                      <span>Shade: {color}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {inStockOnly && (
                    <button
                      type="button"
                      onClick={() => updateParams({ inStock: null })}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-cream border border-line text-ink rounded-[2px] hover:border-berry"
                    >
                      <span>In stock only</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {q && (
                    <button
                      type="button"
                      onClick={() => {
                        setLocalSearch("");
                        updateParams({ q: null });
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-cream border border-line text-ink rounded-[2px] hover:border-berry"
                    >
                      <span>“{q}”</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <label
                htmlFor="desktop-sort"
                className="text-[11px] uppercase tracking-[0.14em] text-muted font-semibold"
              >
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

          {/* Mobile Filter Drawer Trigger & Sort */}
          <div className="flex lg:hidden items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              className="flex-1 min-h-[44px] px-4 bg-elevated border border-line rounded-[2px] flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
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
                Try clearing your shade, price range, or search keyword to
                explore the full collection.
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
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Catalogue pagination"
                  className="mt-10 pt-8 border-t border-line flex items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => updateParams({ page: String(safePage - 1) })}
                    className="min-h-[44px] px-4 border border-line bg-elevated text-xs font-semibold uppercase tracking-wider text-ink disabled:opacity-40 rounded-[2px]"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (num) => (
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
                    )
                  )}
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
        </div>
      </div>

      {/* Mobile Bottom Sheet Filter Drawer */}
      {mobileSheetOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter handbags"
        >
          <div
            className="fixed inset-0 bg-ink/50"
            onClick={() => setMobileSheetOpen(false)}
          />
          <div className="relative z-10 w-full bg-blush border-t border-line rounded-t-[4px] p-5 max-h-[85vh] overflow-y-auto space-y-5">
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

            {renderFilterSections(true)}

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-line">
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
