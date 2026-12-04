import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Shipping & Delivery",
  description:
    "Shipping charges by pincode, Cash on Delivery (+100 Rs) option, and 2-3 working days dispatch policy for The Iconic Bags.",
};

export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <SectionHeader
        eyebrow="Delivery Information"
        title="Shipping & Delivery Policy"
      />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6 text-sm sm:text-[15px] text-muted leading-relaxed">
        <div className="bg-cream border border-line px-4 py-3 rounded-[2px] text-ink font-medium">
          Cash on Delivery (COD) available with ₹100 additional + applicable
          shipping charges.
        </div>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Shipping Across India
          </h2>
          <p>
            Every order placed on The Iconic Bags does not include free
            shipping. Shipping is available across serviceable Indian pincodes
            with pincode-wise shipping charges.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Pincode Verification &amp; Order Tracking
          </h2>
          <p>
            Delivery serviceability is verified by your 6-digit pincode during
            checkout. Once your order is dispatched, the courier name and
            tracking number are shared via email and available anytime on the{" "}
            <Link href="/track" className="text-berry underline underline-offset-4">
              Track Order
            </Link>{" "}
            page.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Dispatch &amp; Transit Timelines
          </h2>
          <p>Dispatch takes 2–3 working days from order confirmation.</p>
        </section>
      </div>
    </div>
  );
}
