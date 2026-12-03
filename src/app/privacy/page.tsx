import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Iconic Bags handles customer order and contact information.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <SectionHeader eyebrow="Legal" title="Privacy Policy" />

      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6 text-sm sm:text-[15px] text-muted leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Information We Collect
          </h2>
          <p>
            When you place an order, subscribe to launch updates, or submit an
            enquiry, we collect only the details needed to process your order,
            verify your email address, and coordinate delivery (such as name,
            email, phone number, and shipping address).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Payment Processing
          </h2>
          <p>
            Online payments are handled through Razorpay. The Iconic Bags does
            not store raw card numbers, CVVs, or banking PINs on its servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-ink">
            Questions or Data Requests
          </h2>
          <p>
            To update or request removal of your account details, please contact
            us through our{" "}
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
