import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the craft values and quiet-luxury silhouette focus of The Iconic Bags.",
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <SectionHeader
        eyebrow="The Brand"
        title="About The Iconic Bags"
        description="Architectural everyday carryalls and occasion handbags curated by The Iconic Bags."
      />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6">
        <p className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
          Built around balanced structure, mindful organization, and finishes
          that pair quietly with every wardrobe.
        </p>
        <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
          <p>
            The Iconic Bags brings together structured totes, daily crossbodies,
            crescent shoulder bags, top-handle silhouettes, and framed evening
            clutches designed for real daily movement.
          </p>
          <p>
            This section currently uses neutral placeholder brand copy while
            Tanya Agarwal supplies the final founder story, studio background,
            and atelier tagline.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-line">
          <div className="p-4 bg-blush border border-line rounded-[2px] space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-berry">
              Free Shipping
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Complimentary shipping across serviceable Indian pincodes on every order.
            </p>
          </div>
          <div className="p-4 bg-blush border border-line rounded-[2px] space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-berry">
              Prepaid Security
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Direct online payments processed securely via Razorpay with instant confirmation.
            </p>
          </div>
          <div className="p-4 bg-blush border border-line rounded-[2px] space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-berry">
              Thoughtful Proportions
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Every silhouette is detailed with interior compartments and versatile straps.
            </p>
          </div>
        </div>

        <div className="pt-4 flex gap-3 flex-wrap">
          <Link
            href="/shop"
            className="min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center hover:bg-ink transition-colors"
          >
            Explore Handbags
          </Link>
          <Link
            href="/contact"
            className="min-h-[44px] px-6 border border-line bg-blush text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center hover:border-berry transition-colors"
          >
            Contact Atelier
          </Link>
        </div>
      </div>
    </div>
  );
}
