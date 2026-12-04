import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of use, prepaid and COD ordering terms, shipping, and claim policies for The Iconic Bags.",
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
            COD is also provided (₹100) + applicable shipping charges. Shipping
            is not included in the product price. Product availability and
            colour stock are subject to real-time inventory at checkout.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            2. Prepaid Payments &amp; Cash on Delivery
          </h2>
          <p>
            Orders are accepted on a prepaid basis via Razorpay (UPI,
            debit/credit cards, and NetBanking) and Cash on Delivery is offered
            with ₹100 additional.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            3. Cancellations &amp; Refunds
          </h2>
          <p>
            Orders once shipped cannot be cancelled, and those which are not
            shipped can be cancelled from your customer account. Prepaid refunds
            for cancelled orders will be processed back to the original source
            account within 5–7 working days.
          </p>
        </section>

        <section className="space-y-2 border-l-2 border-berry pl-4 bg-cream/60 py-3 pr-3 rounded-r-[2px]">
          <h2 className="font-serif text-xl text-ink">
            4. Parcel Opening Video &amp; Claims
          </h2>
          <p className="font-medium text-ink">
            A mandatory 360 degree opening video of the parcel is a must for any
            claim related issues clearly showcasing the shipping label.
          </p>
          <p>
            The video must be continuous and unedited from the unopened, sealed
            package through complete inspection of the handbag. Without this
            360-degree opening video showing the intact shipping label clearly,
            claims regarding transit damage, incorrect items, or missing
            pieces cannot be processed.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">5. Contact</h2>
          <p>
            For order assistance or claim queries, please reach{" "}
            <strong className="font-semibold text-ink">Neetika Agarwal</strong>{" "}
            at{" "}
            <a
              href="mailto:theiconicbags50@gmail.com"
              className="text-berry underline underline-offset-4"
            >
              theiconicbags50@gmail.com
            </a>{" "}
            or{" "}
            <a
              href="tel:7302403748"
              className="text-berry underline underline-offset-4 tabular-nums"
            >
              7302403748
            </a>
            , or message us via{" "}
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
