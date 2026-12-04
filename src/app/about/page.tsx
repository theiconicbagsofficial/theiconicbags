import { ArrowRight, ArrowUpRight, Gem, HeartHandshake, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The Iconic Bags is a home grown brand offering unique and designer bags at affordable pricing.",
};

const PILLARS = [
  {
    step: "01",
    title: "Unique Silhouettes",
    description:
      "Hand-picked festive clutches, embellished potlis, and clean everyday staples you will not find everywhere.",
    icon: Sparkles,
  },
  {
    step: "02",
    title: "Affordable Luxury",
    description:
      "Designer aesthetics, structured finishes, and elevated hardware at honest, approachable prices.",
    icon: Gem,
  },
  {
    step: "03",
    title: "Personal Care",
    description:
      "Direct guidance on shade pairings, dimensions, and order tracking over WhatsApp and email.",
    icon: HeartHandshake,
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 sm:space-y-12">
      <SectionHeader
        eyebrow="Our Story"
        title="About The Iconic Bags"
        description="Home-grown spirit, designer sensibilities, and distinctive handbags curated for every mood and moment."
      />

      {/* Split Editorial Story & Handbag Collage */}
      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            <span className="w-6 h-px bg-gold" aria-hidden="true" />
            <span>Home-Grown · Explorer-Led</span>
          </p>

          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[32px] text-ink leading-[1.26] border-l-2 border-berry pl-5">
            The Iconic Bags is a home grown brand by a girl who loves to explore
            and is passionate of what she does.
          </blockquote>

          <div className="space-y-4 text-sm sm:text-[15px] text-muted leading-[1.8]">
            <p>
              Born out of curiosity, a love for styling, and an eye for
              memorable details, every silhouette in our collection is chosen to
              feel special the moment it rests on your shoulder or in your hand.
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
              staples, our mission is simple: help you carry something
              expressive, practical, and unmistakably you — without compromise.
            </p>
          </div>

          <div className="pt-2 flex items-center gap-3 flex-wrap">
            <Link
              href="/shop"
              className="min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center gap-2 hover:bg-ink transition-colors"
            >
              <span>Explore Handbags</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="min-h-[44px] px-6 border border-berry bg-blush text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center hover:bg-cream transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://www.instagram.com/theiconicbags05?jplx=ZWxob3F3MzhycjZy"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 border border-line bg-blush text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center gap-2 hover:border-berry transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-berry" />
              <span>@theiconicbags05</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Asymmetric Editorial Photo Triad */}
        <div className="lg:col-span-5 grid grid-cols-12 gap-3.5 items-stretch">
          <div className="col-span-7 relative min-h-[290px] sm:min-h-[360px] bg-cream border border-line rounded-[2px] overflow-hidden">
            <Image
              src="/images/banners/banner-4.jpg"
              alt="Botanical embroidered handbag with pearl tassels from The Iconic Bags"
              fill
              sizes="(max-width: 1024px) 58vw, 24vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/75 to-transparent"
            />
            <p className="relative z-10 h-full flex items-end p-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-blush">
              Statement Craft
            </p>
          </div>

          <div className="col-span-5 flex flex-col gap-3.5">
            <div className="relative flex-1 min-h-[140px] sm:min-h-[172px] bg-cream border border-line rounded-[2px] overflow-hidden">
              <Image
                src="/images/banners/banner-2.jpg"
                alt="Hand-strung beaded velvet potlis"
                fill
                sizes="(max-width: 1024px) 42vw, 16vw"
                className="object-cover"
              />
            </div>
            <div className="relative flex-1 min-h-[140px] sm:min-h-[172px] bg-cream border border-line rounded-[2px] overflow-hidden">
              <Image
                src="/images/banners/banner-1.jpg"
                alt="Faceted geometric party clutch"
                fill
                sizes="(max-width: 1024px) 42vw, 16vw"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Three Brand Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.step}
              className="p-6 bg-cream/65 border border-line rounded-[2px] space-y-3 hover:border-berry transition-colors"
            >
              <div className="flex items-center justify-between text-berry">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] tabular-nums">
                  {pillar.step}
                </span>
                <Icon className="w-4 h-4" />
              </div>
              <h2 className="font-serif text-xl text-ink">{pillar.title}</h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
