"use client";

import { CheckCircle2, Mail, Phone } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/components/StoreProvider";
import { formatOrderDate } from "@/lib/format";

export default function AdminMessagesPage() {
  const { contactMessages, toggleMessageResolved } = useStore();

  return (
    <AdminShell
      title="Contact Messages"
      description="Messages sent via the Contact Us page appear here immediately in preview mode."
    >
      <div className="space-y-4">
        {contactMessages.length === 0 ? (
          <div className="bg-elevated border border-line rounded-[2px] p-12 text-center text-sm text-muted">
            No customer messages yet. Submit the Contact form on the storefront to test live updates.
          </div>
        ) : (
          contactMessages.map((msg) => {
            const resolved = msg.status === "RESOLVED";
            return (
              <article
                key={msg.id}
                className="bg-elevated border border-line rounded-[2px] p-5 sm:p-6 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-line pb-3">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-[2px] ${
                          resolved
                            ? "bg-cream border border-line text-muted"
                            : "bg-berry text-blush"
                        }`}
                      >
                        {resolved ? "Resolved" : "New Enquiry"}
                      </span>
                      <h2 className="font-serif text-lg text-ink">{msg.subject}</h2>
                    </div>
                    <div className="mt-1.5 flex items-center gap-4 flex-wrap text-xs text-muted">
                      <span className="font-semibold text-ink">{msg.name}</span>
                      <span className="inline-flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-berry" />
                        {msg.email}
                      </span>
                      {msg.phone && (
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Phone className="w-3.5 h-3.5 text-berry" />
                          {msg.phone}
                        </span>
                      )}
                      <span>{formatOrderDate(msg.createdAt)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleMessageResolved(msg.id)}
                    className={`min-h-[38px] px-3.5 text-xs font-semibold uppercase tracking-wider border rounded-[2px] inline-flex items-center gap-1.5 shrink-0 transition-colors ${
                      resolved
                        ? "border-line bg-blush text-muted hover:text-ink"
                        : "border-berry bg-cream text-ink hover:bg-berry hover:text-blush"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{resolved ? "Reopen" : "Mark Resolved"}</span>
                  </button>
                </div>

                <p className="text-sm text-ink leading-relaxed">{msg.message}</p>
              </article>
            );
          })
        )}
      </div>
    </AdminShell>
  );
}
