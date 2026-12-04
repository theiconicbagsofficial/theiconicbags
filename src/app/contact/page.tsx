"use client";

import { Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import { InstagramIcon, SectionHeader } from "@/components/ui/Primitives";

export default function ContactPage() {
  const { settings, showToast } = useStore();
  const primaryWhatsApp = settings.whatsappNumbers[0]?.trim();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <SectionHeader
        eyebrow="Client Concierge"
        title="Contact Us"
        description="Questions about dimensions, shade availability, or an existing order? Reach us directly via phone, WhatsApp, or email."
      />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-8">
        <div className="border-b border-line pb-5">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink">
            {settings.businessName}
          </h2>
          <p className="text-xs sm:text-sm text-muted mt-1.5">
            {settings.isPreviewSampleContact
              ? "Sample placeholder details shown until client confirms final business contact details."
              : "Direct support, styling guidance, and order assistance."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {settings.contactPerson && (
            <div className="p-4 bg-blush border border-line rounded-[2px] flex items-start gap-3">
              <User className="w-4 h-4 text-berry shrink-0 mt-1" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Contact Person
                </p>
                <p className="text-ink font-medium mt-0.5">
                  {settings.contactPerson}
                </p>
              </div>
            </div>
          )}

          {settings.contactPhone && (
            <div className="p-4 bg-blush border border-line rounded-[2px] flex items-start gap-3">
              <Phone className="w-4 h-4 text-berry shrink-0 mt-1" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Phone / WhatsApp
                </p>
                <a
                  href={`tel:${settings.contactPhone.replace(/[^0-9+]/g, "")}`}
                  className="text-ink hover:text-berry tabular-nums font-medium mt-0.5 inline-block"
                >
                  {settings.contactPhone}
                </a>
                {settings.isPreviewSampleContact ? " (Sample)" : ""}
              </div>
            </div>
          )}

          {settings.contactEmail && (
            <div className="p-4 bg-blush border border-line rounded-[2px] flex items-start gap-3">
              <Mail className="w-4 h-4 text-berry shrink-0 mt-1" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Email
                </p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="text-ink hover:text-berry underline underline-offset-4 break-all font-medium mt-0.5 inline-block"
                >
                  {settings.contactEmail}
                </a>
                {settings.isPreviewSampleContact ? " (Sample)" : ""}
              </div>
            </div>
          )}

          <div className="p-4 bg-blush border border-line rounded-[2px] flex items-start gap-3">
            <InstagramIcon className="w-4 h-4 text-berry shrink-0 mt-1" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                Instagram
              </p>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-berry underline underline-offset-4 hover:text-ink font-medium mt-0.5 inline-block"
              >
                {settings.instagramHandle}
              </a>
            </div>
          </div>

          {settings.address && (
            <div className="sm:col-span-2 p-4 bg-blush border border-line rounded-[2px] flex items-start gap-3">
              <MapPin className="w-4 h-4 text-berry shrink-0 mt-1" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Address
                </p>
                <p className="text-ink mt-0.5">{settings.address}</p>
              </div>
            </div>
          )}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          {primaryWhatsApp && (
            <button
              type="button"
              onClick={() =>
                settings.isPreviewSampleContact
                  ? showToast(
                      "Sample WhatsApp preview. Real client WhatsApp connects in Settings."
                    )
                  : window.open(
                      `https://wa.me/${primaryWhatsApp.replace(/[^0-9]/g, "")}`,
                      "_blank"
                    )
              }
              className="min-h-[44px] px-6 bg-berry text-blush hover:bg-ink text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>
                Message on WhatsApp{settings.isPreviewSampleContact ? " (Sample)" : ""}
              </span>
            </button>
          )}

          {settings.contactEmail && (
            <a
              href={`mailto:${settings.contactEmail}`}
              className="min-h-[44px] px-6 border border-berry bg-blush text-ink hover:bg-cream text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-berry" />
              <span>Email Support</span>
            </a>
          )}

          <Link
            href="/track"
            className="min-h-[44px] px-6 border border-line bg-blush text-ink hover:border-berry text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center justify-center transition-colors"
          >
            Track Order
          </Link>
        </div>
      </div>
    </div>
  );
}
