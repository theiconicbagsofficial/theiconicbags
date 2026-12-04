"use client";

import { ArrowLeft, Plus, Save, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { SAMPLE_STUDIO_IMAGES } from "@/lib/mock/data";
import type { Product, ProductColorVariant } from "@/lib/types";

function toSlug(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ProductForm({ initialProduct }: { initialProduct?: Product }) {
  const router = useRouter();
  const { allCategories, allProducts, saveProduct, showToast } = useStore();

  const isEditing = Boolean(initialProduct);

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [slug, setSlug] = useState(initialProduct?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [categoryId, setCategoryId] = useState(
    initialProduct?.categoryId ?? allCategories[0]?.id ?? "cat-totes"
  );
  const [mrp, setMrp] = useState(String(initialProduct?.mrp ?? 3499));
  const [price, setPrice] = useState(String(initialProduct?.price ?? 2899));
  const [displayOrder, setDisplayOrder] = useState(
    String(initialProduct?.displayOrder ?? allProducts.length + 1)
  );
  const [isActive, setIsActive] = useState(initialProduct?.isActive ?? true);
  const [isNew, setIsNew] = useState(initialProduct?.isNew ?? true);
  const [isBestseller, setIsBestseller] = useState(initialProduct?.isBestseller ?? false);
  const [shortDescription, setShortDescription] = useState(
    initialProduct?.shortDescription ?? ""
  );
  const [description, setDescription] = useState(initialProduct?.description ?? "");
  const [material, setMaterial] = useState(
    initialProduct?.material ?? "Structured pebbled vegan leather with brushed brass clasp"
  );
  const [dimensions, setDimensions] = useState(
    initialProduct?.dimensions ?? "28 cm (W) × 21 cm (H) × 10 cm (D)"
  );
  const [careInstructions, setCareInstructions] = useState(
    initialProduct?.careInstructions ??
      "Wipe with a soft dry cloth. Store upright in dust bag away from direct heat."
  );

  const [colors, setColors] = useState<ProductColorVariant[]>(
    initialProduct?.colors && initialProduct.colors.length > 0
      ? structuredClone(initialProduct.colors)
      : [
          {
            id: `col-${Date.now()}`,
            colorName: "Forest Sage",
            colorHex: "#3F5F47",
            stock: 6,
            images: ["/images/sample/hobo-sage.jpg", "/images/sample/tote-ivory.jpg"],
          },
        ]
  );

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugTouched) {
      setSlug(toSlug(val));
    }
  };

  const addColorVariant = () => {
    setColors((prev) => [
      ...prev,
      {
        id: `col-${Date.now()}-${prev.length + 1}`,
        colorName: "New Shade",
        colorHex: "#6E4A2C",
        stock: 5,
        images: ["/images/sample/crossbody-cognac.jpg"],
      },
    ]);
  };

  const removeColorVariant = (idx: number) => {
    if (colors.length <= 1) {
      showToast("Each handbag must keep at least one colour variant.", "error");
      return;
    }
    setColors((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateColor = (idx: number, patch: Partial<ProductColorVariant>) => {
    setColors((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, ...patch } : c))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanSlug = toSlug(slug || cleanName);
    const numMrp = Math.max(0, Math.round(Number(mrp) || 0));
    const numPrice = Math.max(0, Math.round(Number(price) || 0));
    const numOrder = Math.max(1, Math.round(Number(displayOrder) || 1));

    if (!cleanName || !cleanSlug) {
      showToast("Product name and URL slug are required.", "error");
      return;
    }
    if (numPrice <= 0 || numMrp < numPrice) {
      showToast("Check MRP and Selling Price (MRP must be >= Selling Price > 0).", "error");
      return;
    }

    const cat = allCategories.find((c) => c.id === categoryId) ?? allCategories[0];
    const cleanColors = colors.map((c, idx) => ({
      ...c,
      id: c.id || `col-${Date.now()}-${idx}`,
      colorName: c.colorName.trim() || `Shade ${idx + 1}`,
      colorHex: c.colorHex || "#3F5F47",
      stock: Math.max(0, Math.round(Number(c.stock) || 0)),
      images:
        c.images.map((u) => u.trim()).filter(Boolean).length > 0
          ? c.images.map((u) => u.trim()).filter(Boolean)
          : ["/images/sample/tote-navy.jpg"],
    }));

    const productRecord: Product = {
      id: initialProduct?.id ?? `prod-${Date.now()}`,
      name: cleanName,
      slug: cleanSlug,
      categoryId: cat?.id ?? categoryId,
      categoryName: cat?.name ?? "Handbags",
      categorySlug: cat?.slug ?? "handbags",
      mrp: numMrp,
      price: numPrice,
      shortDescription:
        shortDescription.trim() || "Refined everyday silhouette from The Iconic Bags.",
      description:
        description.trim() ||
        shortDescription.trim() ||
        "Crafted for everyday organization and clean proportions.",
      material: material.trim(),
      dimensions: dimensions.trim(),
      careInstructions: careInstructions.trim(),
      isNew,
      isBestseller,
      isActive,
      displayOrder: numOrder,
      ratingAverage: initialProduct?.ratingAverage ?? 5.0,
      reviewCount: initialProduct?.reviewCount ?? 0,
      colors: cleanColors,
    };

    saveProduct(productRecord);
    router.push("/admin/products");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted hover:text-ink"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>

        <button
          type="submit"
          className="min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center gap-2 hover:bg-ink transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>{isEditing ? "Save Changes" : "Create Product"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Details Column */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-elevated border border-line rounded-[2px] p-6 space-y-4">
            <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
              Basic Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Verdant Crescent Hobo"
                  className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  URL Slug *
                </label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value);
                  }}
                  placeholder="verdant-crescent-hobo"
                  className="w-full h-11 px-3.5 bg-blush border border-line text-sm font-mono rounded-[2px] focus:outline-none focus:border-berry"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Category *
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full h-11 px-3 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                >
                  {allCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Short Summary Line
              </label>
              <input
                type="text"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="One-line highlight shown beneath title"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Full Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Craftsmanship, compartments, closures, and styling notes"
                className="w-full p-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
              />
            </div>
          </section>

          <section className="bg-elevated border border-line rounded-[2px] p-6 space-y-4">
            <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
              Material, Dimensions & Care
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Material & Hardware
                </label>
                <input
                  type="text"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Dimensions
                </label>
                <input
                  type="text"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Care Instructions
                </label>
                <textarea
                  rows={2}
                  value={careInstructions}
                  onChange={(e) => setCareInstructions(e.target.value)}
                  className="w-full p-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Right Pricing, Visibility & Colours */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-elevated border border-line rounded-[2px] p-6 space-y-4">
            <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
              Pricing & Placement
            </h2>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink mb-1.5">
                  MRP (₹) *
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={mrp}
                  onChange={(e) => setMrp(e.target.value)}
                  className="w-full h-11 px-3 bg-blush border border-line text-sm tabular-nums rounded-[2px] focus:outline-none focus:border-berry"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Sale Price (₹) *
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full h-11 px-3 bg-blush border border-line text-sm tabular-nums rounded-[2px] focus:outline-none focus:border-berry"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Display Order
                </label>
                <input
                  type="number"
                  min={1}
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(e.target.value)}
                  className="w-full h-11 px-3 bg-blush border border-line text-sm tabular-nums rounded-[2px] focus:outline-none focus:border-berry"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-line">
              <label className="flex items-center justify-between p-3 bg-blush border border-line rounded-[2px] cursor-pointer">
                <span className="text-xs font-semibold text-ink">
                  Visible on Storefront
                </span>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 accent-berry"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-blush border border-line rounded-[2px] cursor-pointer">
                <span className="text-xs font-semibold text-ink">
                  Mark as New Arrival
                </span>
                <input
                  type="checkbox"
                  checked={isNew}
                  onChange={(e) => setIsNew(e.target.checked)}
                  className="w-4 h-4 accent-berry"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-blush border border-line rounded-[2px] cursor-pointer">
                <span className="text-xs font-semibold text-ink">
                  Feature in Bestsellers
                </span>
                <input
                  type="checkbox"
                  checked={isBestseller}
                  onChange={(e) => setIsBestseller(e.target.checked)}
                  className="w-4 h-4 accent-berry"
                />
              </label>
            </div>
          </section>

          <section className="bg-elevated border border-line rounded-[2px] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
              <div>
                <h2 className="font-serif text-xl text-ink">Colours & Stock</h2>
                <p className="text-[11px] text-muted">
                  Each colour carries its own stock count & gallery images.
                </p>
              </div>
              <button
                type="button"
                onClick={addColorVariant}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-berry bg-cream text-xs font-semibold text-ink rounded-[2px] hover:bg-berry hover:text-blush transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Colour</span>
              </button>
            </div>

            <div className="space-y-4">
              {colors.map((col, idx) => (
                <div
                  key={col.id}
                  className="p-4 bg-blush border border-line rounded-[2px] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                      Shade #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeColorVariant(idx)}
                      aria-label={`Remove ${col.colorName}`}
                      className="text-muted hover:text-berry p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-12 gap-2.5 items-end">
                    <div className="col-span-6">
                      <label className="block text-[11px] text-muted mb-1">
                        Colour Name
                      </label>
                      <input
                        type="text"
                        value={col.colorName}
                        onChange={(e) => updateColor(idx, { colorName: e.target.value })}
                        className="w-full h-10 px-2.5 bg-elevated border border-line text-xs rounded-[2px]"
                      />
                    </div>
                    <div className="col-span-3">
                      <label className="block text-[11px] text-muted mb-1">
                        Swatch
                      </label>
                      <input
                        type="color"
                        value={col.colorHex}
                        onChange={(e) => updateColor(idx, { colorHex: e.target.value })}
                        className="w-full h-10 p-1 bg-elevated border border-line rounded-[2px] cursor-pointer"
                      />
                    </div>
                    <div className="col-span-3">
                      <label className="block text-[11px] text-muted mb-1">
                        Stock
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={col.stock}
                        onChange={(e) =>
                          updateColor(idx, { stock: Number(e.target.value) })
                        }
                        className="w-full h-10 px-2.5 bg-elevated border border-line text-xs tabular-nums rounded-[2px]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] text-muted">
                      Photo URLs (Studio Sample Preset or Custom URL)
                    </label>
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="relative w-10 h-12 bg-cream border border-line shrink-0 rounded-[2px] overflow-hidden">
                        <Image
                          src={col.images[0] || "/images/sample/tote-navy.jpg"}
                          alt={col.colorName}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <select
                        value={
                          SAMPLE_STUDIO_IMAGES.some((s) => s.url === col.images[0])
                            ? col.images[0]
                            : "__custom"
                        }
                        onChange={(e) => {
                          if (e.target.value !== "__custom") {
                            updateColor(idx, {
                              images: [e.target.value, ...(col.images.slice(1) || [])],
                            });
                          }
                        }}
                        aria-label="Pick studio sample photo"
                        className="h-10 px-2 bg-elevated border border-line text-xs rounded-[2px] flex-1 min-w-0 w-full"
                      >
                        {SAMPLE_STUDIO_IMAGES.map((preset) => (
                          <option key={preset.url} value={preset.url}>
                            Studio Sample: {preset.label}
                          </option>
                        ))}
                        <option value="__custom">Custom Image URL</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      value={col.images[0] ?? ""}
                      onChange={(e) =>
                        updateColor(idx, {
                          images: [e.target.value, ...(col.images.slice(1) || [])],
                        })
                      }
                      placeholder="/images/sample/tote-navy.jpg or Cloudinary URL"
                      className="w-full h-9 px-2.5 bg-elevated border border-line text-[11px] font-mono rounded-[2px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}
