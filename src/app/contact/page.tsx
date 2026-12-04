"use client";

import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import React, { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { InstagramIcon, SectionHeader } from "@/components/ui/Primitives";

export default function ContactPage() {
  const { settings, sendContactMessage, showToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendContactMessage({ name, email, phone, subject, message });
    setSent(true);
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
  };

  const primaryWhatsApp = settings.whatsappNumbers[0]?.trim();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <SectionHeader
        eyebrow="Client Concierge"
        title="Contact Us"
        description="Questions about dimensions, shade availability, or an existing order? Reach out below."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Information */}
        <div className="lg:col-span-5 bg-elevated border border-line rounded-[2px] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-serif text-2xl text-ink">
              The Iconic Bags
            </h2>
            <p className="text-xs text-muted mt-1">
              {settings.isPreviewSampleContact
                ? "Sample placeholder details shown until client confirms final business contact details."
                : "Customer support, styling queries, and order assistance."}
            </p>
          </div>

          <div className="space-y-4 text-sm">
            {settings.contactPerson && (
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-berry shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Contact Person
                  </p>
                  <p className="text-ink font-medium">{settings.contactPerson}</p>
                </div>
              </div>
            )}

            {settings.contactEmail && (
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-berry shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="text-ink hover:text-berry underline underline-offset-4 break-all"
                  >
                    {settings.contactEmail}
                  </a>
                  {settings.isPreviewSampleContact ? " (Sample)" : ""}
                </div>
              </div>
            )}

            {settings.contactPhone && (
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-berry shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${settings.contactPhone.replace(/[^0-9+]/g, "")}`}
                    className="text-ink hover:text-berry tabular-nums"
                  >
                    {settings.contactPhone}
                  </a>
                  {settings.isPreviewSampleContact ? " (Sample)" : ""}
                </div>
              </div>
            )}

            {settings.address && (
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-berry shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Address
                  </p>
                  <p className="text-ink">{settings.address}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <InstagramIcon className="w-4 h-4 text-berry shrink-0 mt-1" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Instagram
                </p>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-berry underline underline-offset-4 hover:text-ink"
                >
                  {settings.instagramHandle}
                </a>
              </div>
            </div>
          </div>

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
              className="w-full min-h-[44px] px-4 bg-cream border border-berry text-ink hover:bg-berry hover:text-blush text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>
                Message on WhatsApp{settings.isPreviewSampleContact ? " (Sample)" : ""}
              </span>
            </button>
          )}
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-elevated border border-line rounded-[2px] p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-cream border border-berry/40 rounded-[2px] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-berry" />
              </div>
              <h2 className="font-serif text-2xl text-ink">
                Thank you for your note
              </h2>
              <p className="text-sm text-muted max-w-md mx-auto">
                Your enquiry has been recorded in preview mode. In the live store, an acknowledgement email and owner notification are sent automatically.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="min-h-[44px] px-6 border border-berry text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:bg-cream rounded-[2px]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl text-ink border-b border-line pb-3">
                Send a Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cnt-name" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="cnt-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-email" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                    Email *
                  </label>
                  <input
                    id="cnt-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cnt-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                    Phone (Optional)
                  </label>
                  <input
                    id="cnt-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-subject" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="cnt-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Product or order inquiry"
                    className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cnt-msg" className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Message *
                </label>
                <textarea
                  id="cnt-msg"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we assist you?"
                  className="w-full p-3.5 bg-blush border border-line text-sm rounded-[2px]"
                />
              </div>

              <button
                type="submit"
                className="min-h-[46px] px-7 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
