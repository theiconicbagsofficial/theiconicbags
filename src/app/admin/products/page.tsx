"use client";

import { Edit, Eye, EyeOff, Plus, Search, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { formatInr } from "@/lib/format";

export default function AdminProductsPage() {
  const { allProducts, allCategories, toggleProductActive, deleteProduct } = useStore();
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProducts.filter((p) => {
      if (catFilter !== "all" && p.categoryId !== catFilter) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.categoryName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [allProducts, search, catFilter]);

  return (
    <AdminShell
      title="Products Catalog"
      description="Manage handbag silhouettes, per-colour inventory, display ordering, and New / Bestseller placement."
      actions={
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] hover:bg-ink transition-colors min-h-[38px]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Handbag</span>
        </Link>
      }
    >
      <div className="space-y-5">
        {/* Filters Bar */}
        <div className="bg-elevated border border-line rounded-[2px] p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products by name or category..."
              className="w-full h-10 pl-9 pr-3 bg-blush border border-line text-xs rounded-[2px] focus:outline-none focus:border-berry"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="adm-cat-filter" className="text-xs font-semibold text-muted">
              Category:
            </label>
            <select
              id="adm-cat-filter"
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="h-10 px-3 bg-blush border border-line text-xs rounded-[2px]"
            >
              <option value="all">All Categories ({allProducts.length})</option>
              {allCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-elevated border border-line rounded-[2px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-cream/60 border-b border-line text-[11px] uppercase tracking-[0.14em] text-muted">
                  <th className="py-3 px-4 font-semibold">Order</th>
                  <th className="py-3 px-4 font-semibold">Handbag</th>
                  <th className="py-3 px-4 font-semibold">Price</th>
                  <th className="py-3 px-4 font-semibold">Colours & Stock</th>
                  <th className="py-3 px-4 font-semibold">Flags</th>
                  <th className="py-3 px-4 font-semibold">Visibility</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((product) => {
                  const totalStock = product.colors.reduce((sum, c) => sum + c.stock, 0);
                  return (
                    <tr key={product.id} className="hover:bg-blush/60">
                      <td className="py-3.5 px-4 font-mono text-xs text-muted tabular-nums">
                        #{product.displayOrder}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-11 h-14 bg-cream border border-line rounded-[2px] overflow-hidden shrink-0">
                            <Image
                              src={
                                product.colors[0]?.images[0] ??
                                "/images/sample/tote-navy.jpg"
                              }
                              alt={product.name}
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <Link
                              href={`/admin/products/${product.id}`}
                              className="font-medium text-ink hover:text-berry block"
                            >
                              {product.name}
                            </Link>
                            <span className="text-xs text-muted">
                              {product.categoryName}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 tabular-nums">
                        <p className="font-semibold text-ink">
                          {formatInr(product.price)}
                        </p>
                        {product.mrp > product.price && (
                          <p className="text-xs text-muted line-through">
                            {formatInr(product.mrp)}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5 flex-wrap mb-1">
                          {product.colors.map((c) => (
                            <span
                              key={c.id}
                              title={`${c.colorName}: ${c.stock} in stock`}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-blush border border-line text-[11px] rounded-[2px]"
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-line"
                                style={{ backgroundColor: c.colorHex }}
                              />
                              <span className="tabular-nums">{c.stock}</span>
                            </span>
                          ))}
                        </div>
                        <p className="text-[11px] text-muted tabular-nums">
                          Total: {totalStock} units
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex gap-1.5 flex-wrap">
                          {product.isBestseller && (
                            <span className="px-2 py-0.5 bg-berry text-blush text-[10px] font-semibold uppercase tracking-wider rounded-[2px]">
                              Bestseller
                            </span>
                          )}
                          {product.isNew && (
                            <span className="px-2 py-0.5 bg-rose-soft text-ink text-[10px] font-semibold uppercase tracking-wider rounded-[2px]">
                              New
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => toggleProductActive(product.id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider border rounded-[2px] transition-colors ${
                            product.isActive
                              ? "bg-cream border-berry/40 text-berry"
                              : "bg-blush border-line text-muted"
                          }`}
                        >
                          {product.isActive ? (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Live</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Hidden</span>
                            </>
                          )}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/admin/products/${product.id}`}
                            aria-label={`Edit ${product.name}`}
                            className="p-2 border border-line bg-blush text-ink hover:border-berry rounded-[2px]"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => deleteProduct(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="p-2 border border-line bg-blush text-muted hover:text-berry hover:border-berry rounded-[2px]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
