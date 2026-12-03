"use client";

import { Check, MessageCircle, Palette, RotateCcw, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { PALETTE_OPTIONS } from "@/lib/palettes";

export function FloatingUtilities() {
  const {
    isPreview,
    settings,
    palette,
    setPalette,
    resetSampleData,
    toast,
    showToast,
  } = useStore();

  const [switcherOpen, setSwitcherOpen] = useState(false);

  const primaryWhatsApp = settings.whatsappNumbers[0]?.trim();

  return (
    <div className="no-print">
      {/* Live Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 text-xs font-medium tracking-wide border shadow-xl rounded-[2px] max-w-[92vw] text-center ${
            toast.tone === "error"
              ? "bg-ink text-blush border-rose"
              : "bg-berry text-blush border-rose/40"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Preview-Only Floating Badge, 6-Palette Switcher & Reset Control */}
      {isPreview && (
        <div className="fixed bottom-20 md:bottom-5 left-4 md:left-16 z-40">
          {switcherOpen ? (
            <div className="w-[300px] bg-elevated border border-line shadow-2xl rounded-[2px] p-4 space-y-3.5">
              <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-line">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    UI Preview Mode
                  </p>
                  <p className="text-xs font-semibold text-ink">
                    Sample Data & Palette Options
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSwitcherOpen(false)}
                  aria-label="Close palette switcher"
                  className="w-8 h-8 inline-flex items-center justify-center text-muted hover:text-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-medium text-muted">
                  Choose client palette preview:
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {PALETTE_OPTIONS.map((opt) => {
                    const active = palette === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPalette(opt.id)}
                        className={`flex items-center justify-between px-3 py-2 text-xs border rounded-[2px] transition-colors text-left ${
                          active
                            ? "border-berry bg-cream font-semibold text-ink"
                            : "border-line bg-blush hover:bg-cream text-ink"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="inline-flex items-center -space-x-1">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-line"
                              style={{ backgroundColor: opt.tokens.blush }}
                            />
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-line"
                              style={{ backgroundColor: opt.tokens.berry }}
                            />
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-line"
                              style={{ backgroundColor: opt.tokens.rose }}
                            />
                          </span>
                          <span>
                            {opt.number}. {opt.name}
                            {opt.isDefault ? " (Default)" : ""}
                          </span>
                        </span>
                        {active && <Check className="w-3.5 h-3.5 text-berry" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-line flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={resetSampleData}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-berry hover:text-ink py-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset sample data</span>
                </button>
                <span className="text-[10px] text-muted uppercase tracking-wider">
                  No DB
                </span>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSwitcherOpen(true)}
              aria-label="Preview with sample data — switch palettes"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-elevated/95 backdrop-blur border border-line shadow-lg rounded-[2px] text-[11px] font-semibold text-ink hover:border-berry transition-colors min-h-[44px]"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Preview with sample data</span>
              <span className="inline-flex items-center gap-1 pl-1.5 border-l border-line text-berry">
                <Palette className="w-3.5 h-3.5" />
                <span>Palette</span>
              </span>
            </button>
          )}
        </div>
      )}

      {/* Floating WhatsApp Button (Hidden automatically when no number is configured) */}
      {primaryWhatsApp && (
        <div className="fixed bottom-20 md:bottom-5 right-4 z-40">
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
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-berry text-blush border border-rose/40 shadow-lg rounded-[2px] text-xs font-semibold hover:bg-ink transition-colors min-h-[44px]"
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
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-berry text-blush border border-rose/40 shadow-lg rounded-[2px] text-xs font-semibold hover:bg-ink transition-colors min-h-[44px]"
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
