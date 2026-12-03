import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex flex-col gap-4 border-b border-line pb-5 mb-8 ${
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-xl" : "max-w-2xl"}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-2">
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-ink leading-[1.12]">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-sm sm:text-[15px] text-muted leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-berry hover:text-ink border-b border-berry pb-1 self-start md:self-auto min-h-[44px] sm:min-h-0 transition-colors"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function StatusPill({
  status,
}: {
  status: "PENDING" | "CONFIRMED" | "PACKING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
}) {
  const styles: Record<string, string> = {
    PENDING: "border-line bg-cream text-ink",
    CONFIRMED: "border-berry bg-berry text-blush",
    PACKING: "border-gold bg-rose-soft text-ink",
    SHIPPED: "border-berry bg-cream text-berry",
    DELIVERED: "border-berry bg-berry text-blush",
    CANCELLED: "border-line bg-cream text-muted line-through",
  };
  const labels: Record<string, string> = {
    PENDING: "Pending",
    CONFIRMED: "Confirmed",
    PACKING: "Packing",
    SHIPPED: "Shipped",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] border rounded-[2px] ${
        styles[status] ?? styles.PENDING
      }`}
    >
      {labels[status] ?? status}
    </span>
  );
}
