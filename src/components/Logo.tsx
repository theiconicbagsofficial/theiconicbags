import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Brand logo using the client-supplied "The Iconic Bags" crown-clasp script mark.
 */
export function Logo({ className = "", inverted = false, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="The Iconic Bags — Home"
      className={`inline-flex items-center justify-center group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-berry ${className}`}
    >
      <Image
        src={inverted ? "/images/logo-light.png" : "/images/logo-dark.png"}
        alt="The Iconic Bags"
        width={460}
        height={316}
        priority
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
          compact ? "h-11 sm:h-12" : "h-14 sm:h-[64px]"
        }`}
      />
    </Link>
  );
}
