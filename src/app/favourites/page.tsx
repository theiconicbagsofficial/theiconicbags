"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import { SectionHeader } from "@/components/ui/Primitives";

export default function FavouritesPage() {
  const { products, favourites } = useStore();
  const savedProducts = products.filter((p) => favourites.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SectionHeader
        eyebrow="Saved Edit"
        title={`Your Favourites (${savedProducts.length})`}
        description="Handbags bookmarked for effortless comparison and later checkout."
        actionLabel="Browse Catalogue"
        actionHref="/shop"
      />

      {savedProducts.length === 0 ? (
        <div className="border border-line bg-elevated rounded-[2px] py-16 px-6 text-center max-w-xl mx-auto">
          <div className="w-14 h-14 mx-auto mb-4 bg-cream border border-line rounded-[2px] flex items-center justify-center">
            <Heart className="w-6 h-6 text-muted" />
          </div>
          <h2 className="font-serif text-2xl text-ink mb-2">
            No saved bags yet
          </h2>
          <p className="text-sm text-muted mb-6">
            Tap the heart icon on any silhouette to save it here while browsing.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center min-h-[44px] px-7 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
          >
            Explore Handbags
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
