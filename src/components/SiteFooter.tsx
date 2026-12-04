"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useStore } from "@/components/StoreProvider";
import { InstagramIcon } from "@/components/ui/Primitives";

const FOOTER_REELS: {
  id: string;
  src: string;
  label: string;
  mobileOnly?: boolean;
}[] = [
  { id: "v1", src: "/videos/v1.mp4", label: "Showcase Reel 1" },
  { id: "v2", src: "/videos/v2.mp4", label: "Showcase Reel 2" },
  { id: "v3", src: "/videos/v3.mp4", label: "Showcase Reel 3" },
  { id: "v4", src: "/videos/v4.mp4", label: "Showcase Reel 4" },
  { id: "v5", src: "/videos/v5.mp4", label: "Showcase Reel 5" },
  { id: "v6", src: "/videos/v6.mp4", label: "Showcase Reel 6", mobileOnly: true },
];

export function SiteFooter() {
  const { settings, categories } = useStore();
  const instagramUrl =
    settings.instagramUrl || "https://www.instagram.com/theiconicbags05/";

  return (
    <footer className="mt-20 no-print">
      {/* Instagram Reels Community Strip */}
      <section
        aria-label="Instagram community gallery"
        className="border-t border-line bg-cream/75 py-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-1.5">
                On Instagram
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-ink">
                Carried in Everyday Edit
              </h2>
            </div>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-berry hover:text-ink border-b border-berry pb-1 self-start sm:self-auto min-h-[44px] sm:min-h-0"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow {settings.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
            {FOOTER_REELS.map((reel) => (
              <a
                key={reel.id}
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${reel.label} on Instagram ${settings.instagramHandle}`}
                className={`${
                  reel.mobileOnly ? "md:hidden " : ""
                }group relative aspect-[3/4] overflow-hidden border border-line bg-ink rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry`}
              >
                <video
                  src={reel.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-blush/90 text-ink flex items-center justify-center shadow-sm">
                  <InstagramIcon className="w-3.5 h-3.5" />
                </span>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent flex items-end justify-between p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[11px] font-medium text-blush tracking-wide">
                    {settings.instagramHandle}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-blush shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Dark Editorial Footer */}
      <div className="bg-ink text-blush pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-t border-line/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 pb-12 border-b border-blush/15">
          <div className="space-y-4">
            <Logo inverted className="justify-start" />
            <p className="text-sm text-blush/80 leading-relaxed max-w-xs">
              {settings.tagline}
            </p>
            <div className="pt-1 flex items-center gap-4 text-xs">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-rose-soft hover:text-blush underline underline-offset-4"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>{settings.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-soft mb-4">
              Explore Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-blush/85">
              <li>
                <Link href="/shop" className="hover:text-blush transition-colors">
                  All Handbags
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    className="hover:text-blush transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/shop?filter=bestsellers"
                  className="hover:text-blush transition-colors"
                >
                  Bestsellers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-soft mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-blush/85">
              <li>
                <Link href="/track" className="hover:text-blush transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-blush transition-colors">
                  My Account & Orders
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-blush transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-blush transition-colors">
                  Returns & Exchange Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-soft mb-4">
              The Brand
            </h3>
            <ul className="space-y-2.5 text-sm text-blush/85">
              <li>
                <Link href="/about" className="hover:text-blush transition-colors">
                  About The Iconic Bags
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blush transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blush transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-blush transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blush/75">
          <p>© {new Date().getFullYear()} The Iconic Bags. All rights reserved.</p>
          <p>Pan-India Delivery (Shipping Extra) · Prepaid &amp; COD Available</p>
        </div>
      </div>
    </footer>
  );
}
