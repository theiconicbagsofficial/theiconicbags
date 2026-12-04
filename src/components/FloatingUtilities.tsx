"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useStore } from "@/components/StoreProvider";

/**
 * Global live status toasts and corner WhatsApp concierge button.
 * The "Preview with sample data" indicator now lives cleanly inside the top utility strip
 * so it never obscures mobile form inputs.
 */
export function FloatingUtilities() {
  const pathname = usePathname();
  const { settings, toast, showToast } = useStore();

  const isAdminRoute = pathname.startsWith("/admin");
  const primaryWhatsApp = settings.whatsappNumbers[0]?.trim();

  return (
    <div className="no-print">
      {/* Live Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-none fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 text-xs font-medium tracking-wide border shadow-xl rounded-[2px] max-w-[92vw] text-center ${
            toast.tone === "error"
              ? "bg-ink text-blush border-rose"
              : "bg-berry text-blush border-rose/40"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Floating WhatsApp Button (Storefront only; automatically hidden when empty) */}
      {!isAdminRoute && primaryWhatsApp && (
        <div className="fixed bottom-[74px] md:bottom-5 right-3 sm:right-4 z-30">
          {settings.isPreviewSampleContact ? (
            <button
              type="button"
              onClick={() =>
                showToast(
                  "Sample WhatsApp preview (+91 90000 00000). Real client WhatsApp link connects in Settings.",
                  "default"
                )
              }
              aria-label="WhatsApp stylist chat (Sample preview)"
              className="inline-flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:px-4 sm:py-2.5 bg-berry text-blush border border-rose/40 shadow-md rounded-[2px] text-xs font-semibold hover:bg-ink transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp (Sample)</span>
            </button>
          ) : (
            <a
              href={`https://wa.me/${primaryWhatsApp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:px-4 sm:py-2.5 bg-berry text-blush border border-rose/40 shadow-md rounded-[2px] text-xs font-semibold hover:bg-ink transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp Us</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
