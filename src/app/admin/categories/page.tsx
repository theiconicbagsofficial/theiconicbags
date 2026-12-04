"use client";

import { Eye, EyeOff, Plus, Save } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { SAMPLE_STUDIO_IMAGES } from "@/lib/mock/data";
import type { Category } from "@/lib/types";

function toSlug(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AdminCategoriesPage() {
  const { allCategories, allProducts, saveCategory, toggleCategoryActive, showToast } =
    useStore();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/sample/tote-navy.jpg");
  const [displayOrder, setDisplayOrder] = useState(String(allCategories.length + 1));
  const [isActive, setIsActive] = useState(true);

  const startCreate = () => {
    setEditingId(null);
    setName("");
    setSlug("");
    setDescription("");
    setImageUrl("/images/sample/tote-navy.jpg");
    setDisplayOrder(String(allCategories.length + 1));
    setIsActive(true);
  };

  const startEdit = (cat: Category) => {
    setEditingId(cat.id);
    setName(cat.name);
    setSlug(cat.slug);
    setDescription(cat.description);
    setImageUrl(cat.imageUrl);
    setDisplayOrder(String(cat.displayOrder));
    setIsActive(cat.isActive);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanSlug = toSlug(slug || cleanName);
    if (!cleanName || !cleanSlug) {
      showToast("Category name and slug are required.", "error");
      return;
    }

    saveCategory({
      id: editingId ?? `cat-${Date.now()}`,
      name: cleanName,
      slug: cleanSlug,
      description: description.trim() || `${cleanName} collection from The Iconic Bags.`,
      imageUrl: imageUrl.trim() || "/images/sample/tote-navy.jpg",
      displayOrder: Math.max(1, Math.round(Number(displayOrder) || 1)),
      isActive,
    });
    startCreate();
  };

  return (
    <AdminShell
      title="Categories"
      description="Organize handbag silhouettes displayed in Shop navigation, home bento grid, and catalogue filters."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Existing Categories */}
        <div className="lg:col-span-7 bg-elevated border border-line rounded-[2px] overflow-hidden">
          <div className="px-6 py-4 border-b border-line flex items-center justify-between">
            <h2 className="font-serif text-xl text-ink">
              Categories ({allCategories.length})
            </h2>
            <button
              type="button"
              onClick={startCreate}
              className="text-xs font-semibold text-berry hover:underline inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Category</span>
            </button>
          </div>

          <div className="divide-y divide-line">
            {allCategories.map((cat) => {
              const prodCount = allProducts.filter((p) => p.categoryId === cat.id).length;
              return (
                <div
                  key={cat.id}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-blush/50"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-14 h-16 bg-cream border border-line rounded-[2px] overflow-hidden shrink-0">
                      <Image
                        src={cat.imageUrl}
                        alt={cat.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-muted">
                          #{cat.displayOrder}
                        </span>
                        <p className="font-medium text-ink truncate">{cat.name}</p>
                      </div>
                      <p className="text-xs text-muted truncate">{cat.description}</p>
                      <p className="text-[11px] text-gold mt-0.5 tabular-nums">
                        {prodCount} handbags · /{cat.slug}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleCategoryActive(cat.id)}
                      className={`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider border rounded-[2px] inline-flex items-center gap-1 ${
                        cat.isActive
                          ? "bg-cream border-berry/40 text-berry"
                          : "bg-blush border-line text-muted"
                      }`}
                    >
                      {cat.isActive ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Live</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Hidden</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(cat)}
                      className="px-3 py-1.5 border border-line bg-blush text-xs font-semibold text-ink hover:border-berry rounded-[2px]"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Editor Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-elevated border border-line rounded-[2px] p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h2 className="font-serif text-xl text-ink">
              {editingId ? "Edit Category" : "Add Category"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={startCreate}
                className="text-xs text-muted underline"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!editingId) setSlug(toSlug(e.target.value));
              }}
              placeholder="e.g. Work Satchels"
              className="w-full h-10 px-3 bg-blush border border-line text-sm rounded-[2px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="work-satchels"
                className="w-full h-10 px-3 bg-blush border border-line text-xs font-mono rounded-[2px]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(e.target.value)}
                className="w-full h-10 px-3 bg-blush border border-line text-sm rounded-[2px] tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Short Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Shown in Shop by Style section"
              className="w-full p-3 bg-blush border border-line text-xs rounded-[2px]"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
              Category Photo
            </label>
            <select
              value={
                SAMPLE_STUDIO_IMAGES.some((s) => s.url === imageUrl)
                  ? imageUrl
                  : "__custom"
              }
              onChange={(e) => {
                if (e.target.value !== "__custom") setImageUrl(e.target.value);
              }}
              className="w-full h-10 px-3 bg-blush border border-line text-xs rounded-[2px]"
            >
              {SAMPLE_STUDIO_IMAGES.map((img) => (
                <option key={img.url} value={img.url}>
                  Studio Sample: {img.label}
                </option>
              ))}
              <option value="__custom">Custom Image URL</option>
            </select>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full h-9 px-3 bg-blush border border-line text-[11px] font-mono rounded-[2px]"
            />
          </div>

          <label className="flex items-center justify-between p-3 bg-blush border border-line rounded-[2px] cursor-pointer">
            <span className="text-xs font-semibold text-ink">
              Active on Storefront
            </span>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 accent-berry"
            />
          </label>

          <button
            type="submit"
            className="w-full min-h-[44px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-ink transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{editingId ? "Update Category" : "Save Category"}</span>
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
