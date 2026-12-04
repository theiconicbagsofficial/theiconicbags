import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy explaining how The Iconic Bags collects, uses, and protects customer data.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <SectionHeader eyebrow="Legal" title="Privacy Policy" />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6 text-sm sm:text-[15px] text-muted leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            1. Information We Collect
          </h2>
          <p>
            When you browse The Iconic Bags, create an account, place an order,
            or submit a support query, we collect only the personal details
            necessary to fulfil your purchase and assist you — including your
            name, email address, phone number, and delivery address (with city,
            state, and pincode).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            2. How We Use Your Information
          </h2>
          <p>
            Your information is used strictly to verify your checkout session,
            process and dispatch orders, share courier tracking updates, respond
            to customer support requests, and prevent unauthorised transactions.
            We never sell, rent, or trade your personal contact details with
            third-party marketers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            3. Payment Security
          </h2>
          <p>
            Online payments are processed through encrypted payment gateways.
            The Iconic Bags does not store raw debit/credit card numbers, CVV
            codes, or UPI/banking PINs on its servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            4. Cookies &amp; Essential Site Storage
          </h2>
          <p>
            We use essential browser cookies and local storage solely to keep
            items in your shopping bag, preserve your saved favourites, and
            maintain your signed-in account session securely.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            5. Data Requests &amp; Contact
          </h2>
          <p>
            To access, update, or request removal of your personal information,
            please reach{" "}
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
            , or contact us through our{" "}
            <Link href="/contact" className="text-berry underline underline-offset-4">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
