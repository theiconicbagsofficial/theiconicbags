import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use and prepaid ordering terms for The Iconic Bags.",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <SectionHeader eyebrow="Legal" title="Terms & Conditions" />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6 text-sm sm:text-[15px] text-muted leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">1. Orders & Pricing</h2>
          <p>
            All prices displayed on The Iconic Bags are in Indian Rupees (INR).
            Shipping is complimentary on all orders across serviceable pincodes.
            Product availability and colour stock are subject to real-time
            inventory at checkout.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">2. Prepaid Payments</h2>
          <p>
            Orders are accepted on a prepaid basis only via Razorpay (UPI,
            debit/credit cards, and NetBanking). Cash on Delivery is not
            offered.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            3. Cancellations & Refunds
          </h2>
          <p>
            Orders that have not yet shipped can be cancelled from your customer
            account. Prepaid refunds for cancelled unshipped orders are
            processed back to the original Razorpay payment source.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">4. Contact</h2>
          <p>
            Final business legal address and proprietor contact disclosures will
            be populated upon client sign-off. Reach out anytime through{" "}
            <Link href="/contact" className="text-berry underline underline-offset-4">
              Contact Us
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
