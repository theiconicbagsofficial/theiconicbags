"use client";

import {
  Check,
  ChevronDown,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import { SectionHeader } from "@/components/ui/Primitives";
import { discountPercent, formatInr, formatOrderDate } from "@/lib/format";
import { getRelatedProducts } from "@/lib/services/storefront";
import type { Product } from "@/lib/types";

export function ProductDetailView({ productSlug }: { productSlug: string }) {
  const router = useRouter();
  const {
    products,
    reviews,
    settings,
    customer,
    addToCart,
    toggleFavourite,
    isFavourite,
    canCustomerReviewProduct,
    submitProductReview,
    loginDemoCustomer,
    showToast,
  } = useStore();

  const product: Product | undefined = useMemo(
    () => products.find((p) => p.slug === productSlug),
    [products, productSlug]
  );

  const initialColorIdx = useMemo(() => {
    if (!product) return 0;
    const idx = product.colors.findIndex((c) => c.stock > 0);
    return idx >= 0 ? idx : 0;
  }, [product]);

  const [selectedColorIdx, setSelectedColorIdx] = useState(initialColorIdx);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState<string>("description");

  // Review composer state (shown only if customer has a delivered order containing this product)
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-ink mb-3">Product not found</h1>
        <p className="text-sm text-muted mb-6">
          This piece may have moved or been discontinued.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center px-6 py-3 bg-berry text-blush text-xs font-semibold uppercase tracking-widest rounded-[2px]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const activeVariant = product.colors[selectedColorIdx] ?? product.colors[0];
  const images = activeVariant?.images ?? ["/images/sample/tote-navy.jpg"];
  const safeImageIdx = Math.min(selectedImageIdx, Math.max(0, images.length - 1));
  const mainImage = images[safeImageIdx] ?? "/images/sample/tote-navy.jpg";

  const outOfStock = !activeVariant || activeVariant.stock <= 0;
  const lowStock = Boolean(activeVariant && activeVariant.stock > 0 && activeVariant.stock <= 4);
  const offPct = discountPercent(product.mrp, product.price);
  const saved = isFavourite(product.id);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const related = getRelatedProducts(product, products);
  const canReview = canCustomerReviewProduct(product.id);
  const primaryWhatsApp = settings.whatsappNumbers[0]?.trim();

  const handleSelectColor = (idx: number) => {
    setSelectedColorIdx(idx);
    setSelectedImageIdx(0);
    setQuantity(1);
  };

  const handleBuyNow = () => {
    if (!activeVariant) return;
    const ok = addToCart(product, activeVariant.id, quantity, false);
    if (ok) {
      router.push("/checkout");
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;
    const ok = submitProductReview({
      productId: product.id,
      rating: reviewRating,
      title: reviewTitle,
      comment: reviewComment,
    });
    if (ok) {
      setReviewTitle("");
      setReviewComment("");
      setReviewRating(5);
    }
  };

  const accordions = [
    {
      id: "description",
      title: "Description",
      content: product.description,
    },
    {
      id: "specs",
      title: "Details, Material & Dimensions",
      content: `Material: ${product.material}. Dimensions: ${product.dimensions}.`,
    },
    {
      id: "care",
      title: "Care & Shipping",
      content: `${product.careInstructions} Dispatched in 2–3 working days across India with pincode-wise shipping charges (Cash on Delivery available with ₹100 additional).`,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/shop?category=${product.categorySlug}`} className="hover:text-ink">
          {product.categoryName}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink font-medium">{product.name}</span>
      </nav>

      {/* Main Split Gallery & Sticky Buy Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Vertical Thumbnail Rail (Desktop) + Main Frame */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3.5">
          {/* Vertical Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-20 shrink-0">
            {images.map((src, idx) => (
              <button
                key={`${activeVariant.id}-${idx}`}
                type="button"
                onClick={() => setSelectedImageIdx(idx)}
                aria-label={`View image ${idx + 1} of ${product.name}`}
                className={`relative w-16 h-20 sm:w-20 sm:h-24 shrink-0 border overflow-hidden rounded-[2px] bg-cream transition-all ${
                  idx === safeImageIdx
                    ? "border-berry ring-1 ring-berry"
                    : "border-line opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {/* Primary 3:4 Portrait Stage */}
          <div className="relative flex-1 aspect-[3/4] bg-cream border border-line rounded-[2px] overflow-hidden">
            <Image
              src={mainImage}
              alt={`${product.name} in ${activeVariant?.colorName ?? "default"}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {outOfStock && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-ink text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px]">
                Sold Out in {activeVariant?.colorName}
              </span>
            )}
          </div>
        </div>

        {/* Right: Sticky Buy Panel */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 bg-elevated border border-line p-6 sm:p-8 rounded-[2px]">
          <div className="space-y-2 border-b border-line pb-5">
            <div className="flex items-center justify-between gap-2">
              <Link
                href={`/shop?category=${product.categorySlug}`}
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold hover:text-berry"
              >
                {product.categoryName}
              </Link>
              {product.reviewCount > 0 && (
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-berry"
                >
                  <Star className="w-3.5 h-3.5 fill-rose text-rose" />
                  <span className="tabular-nums font-semibold">
                    {product.ratingAverage.toFixed(1)}
                  </span>
                  <span className="text-muted">({product.reviewCount})</span>
                </a>
              )}
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl text-ink font-normal leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-muted leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Plain Pricing */}
            <div className="pt-2 flex items-baseline gap-3 flex-wrap tabular-nums">
              <span className="text-2xl font-bold text-ink">
                {formatInr(product.price)}
              </span>
              {product.mrp > product.price && (
                <>
                  <span className="text-base text-muted line-through">
                    {formatInr(product.mrp)}
                  </span>
                  <span className="px-2 py-0.5 bg-rose-soft text-ink text-xs font-semibold rounded-[2px]">
                    Save {offPct}%
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Colour Selector + Per-Colour Stock */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span>
                <span className="uppercase tracking-[0.14em] text-muted font-semibold">
                  Shade:{" "}
                </span>
                <strong className="text-ink">{activeVariant?.colorName}</strong>
              </span>
              {outOfStock ? (
                <span className="font-semibold text-muted uppercase tracking-wider">
                  Out of Stock
                </span>
              ) : lowStock ? (
                <span className="font-semibold text-gold uppercase tracking-wider">
                  Only {activeVariant.stock} left
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-medium text-berry">
                  <Check className="w-3.5 h-3.5" />
                  In Stock
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {product.colors.map((c, idx) => {
                const active = idx === selectedColorIdx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectColor(idx)}
                    aria-label={`Select shade ${c.colorName}${c.stock <= 0 ? " (Sold out)" : ""}`}
                    className={`inline-flex items-center gap-2 px-3 py-2 border rounded-[2px] text-xs min-h-[42px] transition-colors ${
                      active
                        ? "border-berry bg-cream font-semibold text-ink"
                        : "border-line bg-blush text-ink hover:border-berry/60"
                    } ${c.stock <= 0 ? "opacity-55" : ""}`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-line shrink-0"
                      style={{ backgroundColor: c.colorHex }}
                    />
                    <span>{c.colorName}</span>
                    {c.stock <= 0 && <span className="text-[10px]">(Sold Out)</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Action Buttons */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center border border-line bg-blush rounded-[2px]">
                <button
                  type="button"
                  disabled={outOfStock || quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-11 inline-flex items-center justify-center text-ink disabled:opacity-35"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {outOfStock ? 0 : quantity}
                </span>
                <button
                  type="button"
                  disabled={outOfStock || quantity >= (activeVariant?.stock ?? 1)}
                  onClick={() =>
                    setQuantity((q) => Math.min(activeVariant?.stock ?? 1, q + 1))
                  }
                  aria-label="Increase quantity"
                  className="w-11 h-11 inline-flex items-center justify-center text-ink disabled:opacity-35"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleFavourite(product.id, product.name)}
                aria-label={saved ? "Remove from favourites" : "Save to favourites"}
                aria-pressed={saved}
                className="h-11 px-4 border border-line bg-blush hover:border-berry inline-flex items-center justify-center gap-2 rounded-[2px] text-xs font-semibold uppercase tracking-[0.12em] text-ink shrink-0 transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${saved ? "fill-berry text-berry" : "text-ink"}`}
                />
                <span>{saved ? "Saved" : "Save"}</span>
              </button>
            </div>

            <button
              type="button"
              disabled={outOfStock}
              onClick={() =>
                activeVariant && addToCart(product, activeVariant.id, quantity, true)
              }
              className={`w-full min-h-[54px] px-6 text-sm font-semibold uppercase tracking-[0.18em] rounded-[2px] inline-flex items-center justify-center gap-2.5 shadow-sm transition-colors ${
                outOfStock
                  ? "bg-cream text-muted border border-line cursor-not-allowed"
                  : "bg-berry text-blush hover:bg-ink"
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>{outOfStock ? "Sold Out" : "Add to Bag"}</span>
            </button>

            <button
              type="button"
              disabled={outOfStock}
              onClick={handleBuyNow}
              className="w-full min-h-[48px] border border-berry bg-blush text-ink hover:bg-cream disabled:opacity-45 disabled:cursor-not-allowed text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] transition-colors"
            >
              Buy Now
            </button>

            {primaryWhatsApp && (
              <button
                type="button"
                onClick={() =>
                  settings.isPreviewSampleContact
                    ? showToast(
                        `Sample WhatsApp enquiry for "${product.name} (${activeVariant?.colorName})". Connects to client number in Settings.`
                      )
                    : window.open(
                        `https://wa.me/${primaryWhatsApp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                          `Hello! I would like to enquire about ${product.name} (${activeVariant?.colorName}).`
                        )}`,
                        "_blank"
                      )
                }
                className="w-full min-h-[42px] border border-line bg-cream/70 hover:bg-cream text-ink text-xs font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-berry" />
                <span>Enquire on WhatsApp</span>
              </button>
            )}
          </div>

          {/* Shipping & Payment Trust Notes */}
          <div className="grid grid-cols-2 gap-3 pt-1 text-xs text-muted">
            <div className="flex items-center gap-2 bg-blush border border-line p-3 rounded-[2px]">
              <Truck className="w-4 h-4 text-berry shrink-0" />
              <span>Pincode Shipping (2–3 Days Dispatch)</span>
            </div>
            <div className="flex items-center gap-2 bg-blush border border-line p-3 rounded-[2px]">
              <ShieldCheck className="w-4 h-4 text-berry shrink-0" />
              <span>Prepaid &amp; COD (+₹100)</span>
            </div>
          </div>

          {/* Collapsible Accordions */}
          <div className="border-t border-line divide-y divide-line">
            {accordions.map((item) => {
              const isOpen = openSection === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenSection(isOpen ? "" : item.id)}
                    className="w-full py-3.5 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.14em] text-ink min-h-[44px]"
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm text-muted leading-relaxed">
                      {item.content}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section id="reviews" className="mt-16 sm:mt-24 border-t border-line pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Client Notes
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-ink">
              Verified Reviews
            </h2>
            <div className="flex items-center gap-3">
              <span className="font-serif text-4xl text-ink tabular-nums">
                {product.reviewCount > 0 ? product.ratingAverage.toFixed(1) : "—"}
              </span>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= Math.round(product.ratingAverage)
                          ? "fill-rose text-rose"
                          : "text-line"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted mt-0.5">
                  Based on {product.reviewCount}{" "}
                  {product.reviewCount === 1 ? "review" : "reviews"}
                </p>
              </div>
            </div>

            {!canReview && (
              <div className="p-4 bg-cream border border-line rounded-[2px] text-xs text-muted space-y-2">
                <p>
                  Reviews can be submitted by signed-in customers with a{" "}
                  <strong className="text-ink">Delivered</strong> order for this bag.
                </p>
                {!customer && product.id === "prod-1" && (
                  <button
                    type="button"
                    onClick={loginDemoCustomer}
                    className="text-berry font-semibold underline underline-offset-4 hover:text-ink"
                  >
                    Preview: Sign in as Demo Customer (has delivered order)
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-8 space-y-6">
            {canReview && (
              <form
                onSubmit={handleReviewSubmit}
                className="bg-elevated border border-berry/40 p-6 rounded-[2px] space-y-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-berry">
                  Write a Verified Review
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted mr-1">Your rating:</span>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setReviewRating(num)}
                      aria-label={`Rate ${num} stars`}
                      className="p-1"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          num <= reviewRating ? "fill-rose text-rose" : "text-line"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Headline for your review"
                  className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                />
                <textarea
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share how the size, leather texture, or hardware feels in daily use..."
                  className="w-full p-3.5 bg-blush border border-line text-sm rounded-[2px] focus:outline-none focus:border-berry"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
                >
                  Publish Review
                </button>
              </form>
            )}

            {productReviews.length === 0 ? (
              <div className="border border-line bg-elevated p-8 rounded-[2px] text-center text-sm text-muted">
                No reviews yet for this silhouette.
              </div>
            ) : (
              <div className="space-y-4">
                {productReviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="bg-elevated border border-line p-5 rounded-[2px] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= rev.rating ? "fill-rose text-rose" : "text-line"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted">
                        {formatOrderDate(rev.createdAt)}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg text-ink">{rev.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {rev.comment}
                    </p>
                    <p className="text-xs font-medium text-ink pt-1">
                      {rev.authorName} ·{" "}
                      <span className="text-berry">Verified Purchase</span>
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Complement Your Carry"
          title="You May Also Appreciate"
          actionLabel="Explore Full Collection"
          actionHref="/shop"
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
