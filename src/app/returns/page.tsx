import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Returns & Exchange Policy",
  description:
    "Static policy information regarding order cancellations, exchanges, and returns for The Iconic Bags.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <SectionHeader
        eyebrow="Policy Information"
        title="Returns & Exchange Policy"
      />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6 text-sm sm:text-[15px] text-muted leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Order Cancellation Before Dispatch
          </h2>
          <p>
            Unshipped prepaid orders may be cancelled directly from your{" "}
            <Link href="/account" className="text-berry underline underline-offset-4">
              Account Orders
            </Link>{" "}
            screen prior to dispatch. Once cancelled, the full prepaid amount is
            initiated back to the original payment method.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Exchanges & Post-Delivery Assistance
          </h2>
          <p>
            Detailed return and exchange eligibility wording will be updated
            once finalised by The Iconic Bags prior to launch. For assistance
            with a delivered order or transit damage, please reach out via our{" "}
            <Link href="/contact" className="text-berry underline underline-offset-4">
              Contact Us
            </Link>{" "}
            page with your order number.
          </p>
        </section>
      </div>
    </div>
  );
}
