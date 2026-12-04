"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import type { HeroBanner } from "@/lib/types";

export function HeroSlider({ banners: initialBanners }: { banners: HeroBanner[] }) {
  const { banners: storeBanners, hydrated } = useStore();
  const banners = hydrated ? storeBanners : initialBanners;

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const total = banners.length;

  useEffect(() => {
    if (activeIdx >= total && total > 0) {
      setActiveIdx(0);
    }
  }, [activeIdx, total]);

  const goNext = useCallback(() => {
    setActiveIdx((i) => (i + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIdx((i) => (i - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || prefersReduced || total <= 1) return;
    const timer = window.setInterval(goNext, 6000);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced, total, goNext]);

  if (total === 0) return null;
  const current = banners[activeIdx];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured handbag collections"
      className="relative bg-ink overflow-hidden border-b border-line"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0]?.clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 40) {
          if (delta < 0) goNext();
          else goPrev();
        }
      }}
    >
      <div className="relative h-[500px] sm:h-[560px] lg:h-[620px] w-full">
        {banners.map((banner, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={banner.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isCurrent ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={banner.imageUrl}
                alt={banner.title}
                fill
                priority={idx === 0}
                loading="eager"
                sizes="100vw"
                className="object-cover object-center"
              />
              {/* Legible high-contrast editorial scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#141210]/85 via-[#141210]/55 to-[#141210]/20"
              />
            </div>
          );
        })}

        {/* Slide Content Overlay */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-14 sm:pb-16 lg:justify-center lg:pb-0">
          <div className="max-w-xl space-y-4 sm:space-y-5">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E9D9A8]">
              <span className="w-6 h-px bg-[#E9D9A8]" aria-hidden="true" />
              <span>{current.eyebrow}</span>
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal text-[#FAF7F0] leading-[1.08] tracking-tight">
              {current.title}
            </h1>
            <p className="text-sm sm:text-base text-[#FAF7F0]/90 leading-relaxed max-w-md">
              {current.subtitle}
            </p>
            <div className="pt-2 flex items-center gap-3 flex-wrap">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FAF7F0] text-[#141210] text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] hover:bg-[#E9D9A8] transition-colors min-h-[44px]"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-5 py-3.5 border border-[#FAF7F0]/55 text-[#FAF7F0] text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#FAF7F0]/15 transition-colors min-h-[44px]"
              >
                Shop All
              </Link>
            </div>
          </div>
        </div>

        {/* Carousel Controls Bar */}
        {total > 1 && (
          <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              {/* Slide Indicators */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#FAF7F0] tabular-nums mr-1">
                  0{activeIdx + 1} / 0{total}
                </span>
                {banners.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${b.title}`}
                    aria-current={idx === activeIdx}
                    className={`h-1.5 transition-all rounded-[1px] ${
                      idx === activeIdx
                        ? "w-10 bg-[#FAF7F0]"
                        : "w-4 bg-[#FAF7F0]/40 hover:bg-[#FAF7F0]/75"
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Pause / Next */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume banner auto-play" : "Pause banner auto-play"}
                  className="w-10 h-10 border border-[#FAF7F0]/40 bg-[#141210]/45 text-[#FAF7F0] hover:bg-[#FAF7F0] hover:text-[#141210] inline-flex items-center justify-center rounded-[2px] transition-colors"
                >
                  {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="w-10 h-10 border border-[#FAF7F0]/40 bg-[#141210]/45 text-[#FAF7F0] hover:bg-[#FAF7F0] hover:text-[#141210] inline-flex items-center justify-center rounded-[2px] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="w-10 h-10 border border-[#FAF7F0]/40 bg-[#141210]/45 text-[#FAF7F0] hover:bg-[#FAF7F0] hover:text-[#141210] inline-flex items-center justify-center rounded-[2px] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
