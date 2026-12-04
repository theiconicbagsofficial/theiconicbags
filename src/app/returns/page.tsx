import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Returns & Exchange Policy",
  description:
    "Cancellation before dispatch and defective-piece exchange policy requiring a full parcel opening video for The Iconic Bags.",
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
            screen prior to dispatch. Orders once shipped cannot be cancelled.
            Once cancelled, the full prepaid amount is initiated back to the
            original payment method within 5–7 working days.
          </p>
        </section>

        <section className="space-y-2 border-l-2 border-berry pl-4 bg-cream/60 py-3 pr-3 rounded-r-[2px]">
          <h2 className="font-serif text-xl text-ink">Exchange Policy</h2>
          <p className="font-medium text-ink">
            Exchanges are accepted only if the piece is defective.
          </p>
          <p>
            The customer has to provide a full opening video — a continuous,
            unedited 360-degree opening video of the parcel clearly showcasing
            the shipping label (as outlined in our{" "}
            <Link href="/terms" className="text-berry underline underline-offset-4">
              Terms &amp; Conditions
            </Link>
            ). Claims without this complete opening video cannot be processed.
          </p>
          <p>
            For exchange assistance on a defective item, please reach out via{" "}
            <Link href="/contact" className="text-berry underline underline-offset-4">
              Contact Us
            </Link>{" "}
            with your order number and opening video.
          </p>
        </section>
      </div>
    </div>
  );
}
