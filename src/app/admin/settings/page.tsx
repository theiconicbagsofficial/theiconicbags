"use client";

import { ArrowRight, Image as ImageIcon, Save } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";

export default function AdminSettingsPage() {
  const { settings, updateSiteSettings } = useStore();

  const [businessName, setBusinessName] = useState(settings.businessName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [announcementText, setAnnouncementText] = useState(settings.announcementText);
  const [contactPerson, setContactPerson] = useState(settings.contactPerson ?? "");
  const [contactEmail, setContactEmail] = useState(settings.contactEmail);
  const [ownerEmail, setOwnerEmail] = useState(settings.ownerEmail ?? "");
  const [contactPhone, setContactPhone] = useState(settings.contactPhone);
  const [whatsappCsv, setWhatsappCsv] = useState(settings.whatsappNumbers.join(", "));
  const [address, setAddress] = useState(settings.address);
  const [stateName, setStateName] = useState(settings.state);
  const [instagramUrl, setInstagramUrl] = useState(settings.instagramUrl);
  const [instagramHandle, setInstagramHandle] = useState(settings.instagramHandle);
  const [isPreviewSampleContact, setIsPreviewSampleContact] = useState(
    settings.isPreviewSampleContact
  );

  useEffect(() => {
    setBusinessName(settings.businessName);
    setTagline(settings.tagline);
    setAnnouncementText(settings.announcementText);
    setContactPerson(settings.contactPerson ?? "");
    setContactEmail(settings.contactEmail);
    setOwnerEmail(settings.ownerEmail ?? "");
    setContactPhone(settings.contactPhone);
    setWhatsappCsv(settings.whatsappNumbers.join(", "));
    setAddress(settings.address);
    setStateName(settings.state);
    setInstagramUrl(settings.instagramUrl);
    setInstagramHandle(settings.instagramHandle);
    setIsPreviewSampleContact(settings.isPreviewSampleContact);
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedWhatsApp = whatsappCsv
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    updateSiteSettings({
      ...settings,
      businessName: businessName.trim() || "The Iconic Bags",
      tagline: tagline.trim(),
      announcementText: announcementText.trim(),
      contactPerson: contactPerson.trim(),
      contactEmail: contactEmail.trim(),
      ownerEmail: ownerEmail.trim(),
      contactPhone: contactPhone.trim(),
      whatsappNumbers: parsedWhatsApp,
      address: address.trim(),
      state: stateName.trim(),
      instagramUrl: instagramUrl.trim(),
      instagramHandle: instagramHandle.trim(),
      isPreviewSampleContact,
    });
  };

  return (
    <AdminShell
      title="Store Settings"
      description="Announcement bar, business contact info, WhatsApp number(s), Instagram profile, and owner alert email. Changes reflect immediately across the preview storefront."
      actions={
        <Link
          href="/admin/banners"
          className="inline-flex items-center gap-1.5 px-4 py-2 border border-berry bg-cream text-ink text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] hover:bg-berry hover:text-blush transition-colors min-h-[38px]"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Manage Banners</span>
        </Link>
      }
    >
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-elevated border border-line rounded-[2px] p-6 space-y-5">
          <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
            Brand & Storefront Copy
          </h2>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Business Name
            </label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Top Announcement Bar Text
            </label>
            <input
              type="text"
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
              Footer & SEO Tagline
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Instagram URL
              </label>
              <input
                type="url"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                className="w-full h-11 px-3.5 bg-blush border border-line text-xs rounded-[2px]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Instagram Handle
              </label>
              <input
                type="text"
                value={instagramHandle}
                onChange={(e) => setInstagramHandle(e.target.value)}
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Business Address (Shown on Plain Invoices & Contact)
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                State
              </label>
              <input
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-elevated border border-line rounded-[2px] p-6 space-y-4">
            <h2 className="font-serif text-xl text-ink border-b border-line pb-3">
              Contact, Alerts & WhatsApp
            </h2>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Contact Person
              </label>
              <input
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="Primary support contact name"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Public Contact Email
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="Official customer support email"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Owner Order-Alert Email
              </label>
              <input
                type="email"
                value={ownerEmail}
                onChange={(e) => setOwnerEmail(e.target.value)}
                placeholder="Receives new order & contact notifications"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                Support Phone
              </label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                  WhatsApp Number(s)
                </label>
                <button
                  type="button"
                  onClick={() => setWhatsappCsv("")}
                  className="text-[11px] font-semibold text-berry underline"
                >
                  Clear to test hidden button
                </button>
              </div>
              <input
                type="text"
                value={whatsappCsv}
                onChange={(e) => setWhatsappCsv(e.target.value)}
                placeholder="e.g. 9198XXXXXXXX (comma separated)"
                className="w-full h-11 px-3.5 bg-blush border border-line text-sm rounded-[2px]"
              />
              <p className="text-[11px] text-muted mt-1">
                Floating & product WhatsApp buttons hide automatically when blank.
              </p>
            </div>

            <label className="flex items-center justify-between p-3 bg-blush border border-line rounded-[2px] cursor-pointer">
              <span className="text-xs font-semibold text-ink">
                Mark contact details as Sample Placeholder
              </span>
              <input
                type="checkbox"
                checked={isPreviewSampleContact}
                onChange={(e) => setIsPreviewSampleContact(e.target.checked)}
                className="w-4 h-4 accent-berry"
              />
            </label>

            <button
              type="submit"
              className="w-full min-h-[46px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-ink transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Store Settings</span>
            </button>
          </div>

          <div className="bg-cream border border-line rounded-[2px] p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-ink">
                Homepage Hero Slider
              </p>
              <p className="text-xs text-muted">
                Add, reorder, or hide featured homepage banners.
              </p>
            </div>
            <Link
              href="/admin/banners"
              className="px-3.5 py-2 bg-elevated border border-line text-xs font-semibold text-berry hover:border-berry rounded-[2px] inline-flex items-center gap-1 shrink-0"
            >
              <span>Banners</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </form>
    </AdminShell>
  );
}
