import Link from "next/link";

interface LogoProps {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Single Logo component for The Iconic Bags.
 * Swap this component once Tanya supplies her final vector/PNG logo.
 */
export function Logo({ className = "", inverted = false, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="The Iconic Bags — Home"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry ${className}`}
    >
      <svg
        width={compact ? 22 : 26}
        height={compact ? 22 : 26}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <path
          d="M11 11V9C11 6.23858 13.2386 4 16 4C18.7614 4 21 6.23858 21 9V11"
          stroke={inverted ? "var(--blush)" : "var(--berry)"}
          strokeWidth="1.6"
        />
        <path
          d="M7 11H25L27 26H5L7 11Z"
          stroke={inverted ? "var(--blush)" : "var(--berry)"}
          strokeWidth="1.6"
          strokeLinejoin="miter"
        />
        <rect
          x="14.75"
          y="15.5"
          width="2.5"
          height="4.5"
          fill="var(--rose)"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.08em] uppercase font-medium ${
            compact ? "text-[15px] sm:text-base" : "text-lg sm:text-[21px]"
          } ${inverted ? "text-blush" : "text-ink"}`}
        >
          The Iconic Bags
        </span>
        {!compact && (
          <span
            className={`text-[9px] tracking-[0.28em] uppercase mt-1 ${
              inverted ? "text-rose-soft" : "text-muted"
            }`}
          >
            Atelier Handbags
          </span>
        )}
      </span>
    </Link>
  );
}
