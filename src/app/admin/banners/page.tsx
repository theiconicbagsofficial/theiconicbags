"use client";

import { Eye, EyeOff, Plus, Save, Trash2 } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { SAMPLE_STUDIO_IMAGES } from "@/lib/mock/data";
import type { HeroBanner } from "@/lib/types";

export default function AdminBannersPage() {
  const { allBanners, saveBanner, toggleBannerActive, deleteBanner, showToast } =
    useStore();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [eyebrow, setEyebrow] = useState("New Season Edit");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [ctaLabel, setCtaLabel] = useState("Explore Collection");
  const [ctaHref, setCtaHref] = useState("/shop");
  const [imageUrl, setImageUrl] = useState("/images/sample/hero-tote.jpg");
  const [displayOrder, setDisplayOrder] = useState(String(allBanners.length + 1));
  const [isActive, setIsActive] = useState(true);

  const resetForm = () => {
    setEditingId(null);
    setEyebrow("New Season Edit");
    setTitle("");
    setSubtitle("");
    setCtaLabel("Explore Collection");
    setCtaHref("/shop");
    setImageUrl("/images/sample/hero-tote.jpg");
    setDisplayOrder(String(allBanners.length + 1));
    setIsActive(true);
  };

  const startEdit = (banner: HeroBanner) => {
    setEditingId(banner.id);
    setEyebrow(banner.eyebrow);
    setTitle(banner.title);
    setSubtitle(banner.subtitle);
    setCtaLabel(banner.ctaLabel);
    setCtaHref(banner.ctaHref);
    setImageUrl(banner.imageUrl);
    setDisplayOrder(String(banner.displayOrder));
    setIsActive(banner.isActive);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast("Banner headline is required.", "error");
      return;
    }
    saveBanner({
      id: editingId ?? `banner-${Date.now()}`,
      eyebrow: eyebrow.trim() || "Editorial Edit",
      title: title.trim(),
      subtitle: subtitle.trim(),
      ctaLabel: ctaLabel.trim() || "Shop Now",
      ctaHref: ctaHref.trim() || "/shop",
      imageUrl: imageUrl.trim() || "/images/sample/hero-tote.jpg",
      displayOrder: Math.max(1, Math.round(Number(displayOrder) || 1)),
      isActive,
    });
    resetForm();
  };

  return (
    <AdminShell
      title="Homepage Banners"
      description="Control the rotating editorial slides on the storefront homepage."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl text-ink">
              Banner Slides ({allBanners.length})
            </h2>
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-berry hover:underline inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Banner</span>
            </button>
          </div>

          {allBanners.map((b) => (
            <div
              key={b.id}
              className="bg-elevated border border-line rounded-[2px] p-4 flex flex-col sm:flex-row gap-4 items-start"
            >
              <div className="relative w-full sm:w-40 aspect-[16/10] bg-cream border border-line rounded-[2px] overflow-hidden shrink-0">
                <Image
                  src={b.imageUrl}
                  alt={b.title}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  #{b.displayOrder} · {b.eyebrow}
                </p>
                <h3 className="font-serif text-lg text-ink leading-snug">
                  {b.title}
                </h3>
                <p className="text-xs text-muted line-clamp-2">{b.subtitle}</p>
                <p className="text-[11px] text-ink pt-1">
                  CTA: <strong>{b.ctaLabel}</strong> → <code>{b.ctaHref}</code>
                </p>
              </div>

              <div className="flex sm:flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleBannerActive(b.id)}
                  className={`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider border rounded-[2px] inline-flex items-center gap-1 ${
                    b.isActive
                      ? "bg-cream border-berry/40 text-berry"
                      : "bg-blush border-line text-muted"
                  }`}
                >
                  {b.isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{b.isActive ? "Active" : "Hidden"}</span>
                </button>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => startEdit(b)}
                    className="px-3 py-1.5 border border-line bg-blush text-xs font-semibold text-ink hover:border-berry rounded-[2px]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteBanner(b.id)}
                    aria-label={`Delete banner ${b.title}`}
                    className="p-1.5 border border-line bg-blush text-muted hover:text-berry rounded-[2px]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-elevated border border-line rounded-[2px] p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h2 className="font-serif text-xl text-ink">
              {editingId ? "Edit Banner Slide" : "Add Banner Slide"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-muted underline"
              >
                Cancel
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
              Eyebrow Label
            </label>
            <input
              type="text"
              value={eyebrow}
              onChange={(e) => setEyebrow(e.target.value)}
              className="w-full h-10 px-3 bg-blush border border-line text-sm rounded-[2px]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
              Headline *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Structured Form. Quiet Confidence."
              className="w-full h-10 px-3 bg-blush border border-line text-sm rounded-[2px]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
              Subtitle
            </label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full p-3 bg-blush border border-line text-xs rounded-[2px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                CTA Text
              </label>
              <input
                type="text"
                value={ctaLabel}
                onChange={(e) => setCtaLabel(e.target.value)}
                className="w-full h-10 px-3 bg-blush border border-line text-xs rounded-[2px]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                CTA Link
              </label>
              <input
                type="text"
                value={ctaHref}
                onChange={(e) => setCtaHref(e.target.value)}
                className="w-full h-10 px-3 bg-blush border border-line text-xs font-mono rounded-[2px]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
              Banner Image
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

          <div className="grid grid-cols-2 gap-3 items-center">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(e.target.value)}
                className="w-full h-10 px-3 bg-blush border border-line text-xs tabular-nums rounded-[2px]"
              />
            </div>
            <label className="flex items-center justify-between p-3 bg-blush border border-line rounded-[2px] cursor-pointer mt-5">
              <span className="text-xs font-semibold text-ink">Active</span>
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 accent-berry"
              />
            </label>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-ink transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{editingId ? "Update Banner" : "Save Banner"}</span>
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
