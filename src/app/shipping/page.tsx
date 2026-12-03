import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Shipping & Delivery",
  description: "Free shipping across India on every order from The Iconic Bags.",
};

export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <SectionHeader
        eyebrow="Delivery Information"
        title="Shipping & Delivery Policy"
      />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6 text-sm sm:text-[15px] text-muted leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Complimentary Shipping Across India
          </h2>
          <p>
            Every order placed on The Iconic Bags includes free standard
            shipping across serviceable Indian pincodes, with no minimum order
            value.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Pincode Verification & Order Tracking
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
            Dispatch & Transit Timelines
          </h2>
          <p>
            Dispatch windows and courier transit durations will be finalised
            from client operations details prior to launch (tracked in{" "}
            <code>CONTENT-TODO.md</code>).
          </p>
        </section>
      </div>
    </div>
  );
}
