import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
        Error 404
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal">
        Page Not Found
      </h1>
      <p className="text-sm text-muted leading-relaxed">
        The silhouette or page you are looking for could not be found. Return to
        our collection to continue browsing.
      </p>
      <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
        <Link
          href="/"
          className="min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center hover:bg-ink transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="min-h-[44px] px-6 border border-line bg-elevated text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center hover:border-berry transition-colors"
        >
          Shop All Handbags
        </Link>
      </div>
    </div>
  );
}
