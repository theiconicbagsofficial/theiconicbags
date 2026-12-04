import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The Iconic Bags is a home grown brand offering unique and designer bags at affordable pricing.",
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <SectionHeader
        eyebrow="Our Story"
        title="About The Iconic Bags"
        description="Home-grown spirit, designer sensibilities, and distinctive handbags curated for every mood and moment."
      />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6">
        <p className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
          The Iconic Bags is a home grown brand by a girl who loves to explore
          and is passionate of what she does.
        </p>
        <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
          <p>
            Born out of curiosity, a love for styling, and an eye for memorable
            details, every silhouette in our collection is chosen to feel special
            the moment it rests on your shoulder or in your hand.
          </p>
          <p>
            The brand provides wide range of Designer and unique Bags at
            affordable pricing — bringing together structured everyday totes,
            sculpted crescent shoulder bags, hands-free crossbodies, velvet
            potlis, and statement party clutches that elevate both minimal day
            looks and festive evenings.
          </p>
          <p>
            From delicate stone-work and pearl tassels to clean architectural
            staples, our mission is simple: help you carry something expressive,
            practical, and unmistakably you — without compromise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-line">
          <div className="p-4 bg-blush border border-line rounded-[2px] space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-berry">
              Unique Silhouettes
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Hand-picked festive clutches, embellished potlis, and clean
              everyday staples you will not find everywhere.
            </p>
          </div>
          <div className="p-4 bg-blush border border-line rounded-[2px] space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-berry">
              Affordable Luxury
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Designer aesthetics, structured finishes, and elevated hardware at
              honest, approachable prices.
            </p>
          </div>
          <div className="p-4 bg-blush border border-line rounded-[2px] space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-berry">
              Personal Care
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Direct guidance on shade pairings, dimensions, and order tracking
              over WhatsApp and email.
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
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
