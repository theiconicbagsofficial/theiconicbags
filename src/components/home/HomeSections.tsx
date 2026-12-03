"use client";

import { ArrowRight, Check, Compass, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import { SectionHeader } from "@/components/ui/Primitives";
import { getActiveCategories } from "@/lib/services/storefront";

export function ShopByStyleSection() {
  const categories = useMemo(() => getActiveCategories(), []);
  const { products } = useStore();

  const [leadCategory, ...otherCategories] = categories;

  const countFor = (catId: string) =>
    products.filter((p) => p.categoryId === catId).length;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20">
      <SectionHeader
        eyebrow="Shop by Style"
        title="Five Essential Silhouettes"
        description="Architectural forms proportioned for desk-to-dinner dressing."
        actionLabel="Browse Catalogue"
        actionHref="/shop"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Tall Lead Bento Tile */}
        {leadCategory && (
          <Link
            href={`/shop?category=${leadCategory.slug}`}
            className="lg:col-span-5 group relative min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] border border-line bg-cream overflow-hidden rounded-[2px] flex items-end"
          >
            <Image
              src={leadCategory.imageUrl}
              alt={leadCategory.name}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/25 to-transparent"
            />
            <div className="relative z-10 p-6 sm:p-8 w-full flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9D9A8] mb-1">
                  01 · {countFor(leadCategory.id)} Pieces
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF7F0]">
                  {leadCategory.name}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#FAF7F0]/85 max-w-xs">
                  {leadCategory.description}
                </p>
              </div>
              <span className="w-10 h-10 bg-[#FAF7F0] text-[#141210] rounded-[2px] inline-flex items-center justify-center shrink-0 group-hover:bg-[#E9D9A8] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        )}

        {/* Right 2x2 Bento Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {otherCategories.slice(0, 4).map((cat, idx) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative min-h-[240px] sm:min-h-[260px] border border-line bg-cream overflow-hidden rounded-[2px] flex items-end"
            >
              <Image
                src={cat.imageUrl}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 29vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/25 to-transparent"
              />
              <div className="relative z-10 p-5 w-full flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9D9A8] mb-1">
                    0{idx + 2} · {countFor(cat.id)} Pieces
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#FAF7F0]">
                    {cat.name}
                  </h3>
                </div>
                <span className="w-9 h-9 bg-[#FAF7F0]/90 text-[#141210] rounded-[2px] inline-flex items-center justify-center shrink-0 group-hover:bg-[#FAF7F0] transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BestsellersSection() {
  const { products } = useStore();
  const bestsellers = useMemo(
    () => products.filter((p) => p.isBestseller).slice(0, 4),
    [products]
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
      <SectionHeader
        eyebrow="Most Requested"
        title="Signature Bestsellers"
        description="Pieces loved for clean lines, balanced capacity, and subtle hardware."
        actionLabel="Shop All Bestsellers"
        actionHref="/shop?filter=bestsellers"
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {bestsellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export function BrandStorySection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
      <div className="border border-line bg-cream/85 rounded-[2px] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
            The House Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink leading-[1.15]">
            Thoughtful proportions, quiet hardware, and bags made to carry cleanly through every hour.
          </h2>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
            The Iconic Bags curates refined everyday carryalls and evening pieces designed around real organisation, structured poise, and versatile seasonal tones. Every order ships free across India with direct online checkout.
          </p>
          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-3 border border-berry bg-blush text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-berry hover:text-blush transition-colors min-h-[44px]"
            >
              <span>Read Our Story</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
          <div className="bg-blush border border-line p-5 rounded-[2px] flex items-start gap-4">
            <Compass className="w-5 h-5 text-berry shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-ink">
                Balanced Everyday Architecture
              </h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Structured bases, thoughtful pockets, and detachable straps tailored for seamless transitions.
              </p>
            </div>
          </div>

          <div className="bg-blush border border-line p-5 rounded-[2px] flex items-start gap-4">
            <Truck className="w-5 h-5 text-berry shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-ink">
                Complimentary Pan-India Delivery
              </h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Free shipping on every order with pincode serviceability checks and live tracking updates.
              </p>
            </div>
          </div>

          <div className="bg-blush border border-line p-5 rounded-[2px] flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-berry shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-ink">
                Direct Prepaid Checkout
              </h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Seamless online payment via Razorpay with instant confirmation and downloadable plain invoices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewArrivalsSection() {
  const { products } = useStore();
  const newArrivals = useMemo(
    () => products.filter((p) => p.isNew).slice(0, 4),
    [products]
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
      <SectionHeader
        eyebrow="Just Landed"
        title="New Arrivals"
        description="Fresh seasonal colourways and silhouettes added to the atelier collection."
        actionLabel="Explore New In"
        actionHref="/shop?filter=new"
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {newArrivals.map((product, idx) => (
          <ProductCard
            key={product.id}
            product={product}
            indexLabel={`0${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "subscribed">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    if (res.ok) {
      setStatus("subscribed");
      setEmail("");
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
      <div className="border border-line bg-elevated rounded-[2px] px-6 py-10 sm:px-12 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            The Atelier Dispatch
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-ink">
            Receive New Drop Announcements
          </h2>
          <p className="text-sm text-muted max-w-md">
            Be the first to know when seasonal silhouettes, new shades, and restocked favourites arrive.
          </p>
        </div>

        <div className="lg:col-span-6">
          {status === "subscribed" ? (
            <div className="p-4 bg-cream border border-berry rounded-[2px] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm text-ink">
                <Check className="w-4 h-4 text-berry shrink-0" />
                <span>
                  Thank you for subscribing to The Iconic Bags dispatch.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-xs font-semibold uppercase tracking-wider text-berry underline shrink-0"
              >
                Add another
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 min-h-[46px] px-4 bg-blush border border-line text-sm text-ink placeholder:text-muted rounded-[2px] focus:outline-none focus:border-berry"
              />
              <button
                type="submit"
                className="min-h-[46px] px-7 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] hover:bg-ink transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
