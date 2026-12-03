"use client";

import { AlertTriangle, ArrowLeft, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useStore } from "@/components/StoreProvider";
import { formatInr } from "@/lib/format";

function FailedContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");
  const { orders, retryFailedOrderPayment } = useStore();

  const order = orders.find((o) => o.orderNumber === orderNumber);

  const handleRetry = () => {
    if (order) {
      const updated = retryFailedOrderPayment(order.id);
      if (updated) {
        router.push(
          `/checkout/success?order=${encodeURIComponent(updated.orderNumber)}`
        );
        return;
      }
    }
    router.push("/checkout");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="bg-elevated border border-line rounded-[2px] p-6 sm:p-10 space-y-6 text-center">
        <div className="w-14 h-14 mx-auto bg-cream border border-berry/40 rounded-[2px] flex items-center justify-center">
          <AlertTriangle className="w-6 h-6 text-berry" />
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            Payment Not Completed
          </p>
          <h1 className="font-serif text-3xl text-ink">
            Your payment could not be verified
          </h1>
          <p className="text-sm text-muted max-w-md mx-auto">
            Your bag items are still saved and no funds were debited in this
            preview simulation.
            {order && (
              <>
                {" "}
                Order reference: <strong className="text-ink">{order.orderNumber}</strong> (
                {formatInr(order.totalAmount)}).
              </>
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={handleRetry}
            className="min-h-[46px] px-5 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-ink transition-colors"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Retry Preview Payment</span>
          </button>
          <Link
            href="/cart"
            className="min-h-[46px] px-5 border border-line bg-blush text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] inline-flex items-center justify-center gap-2 hover:bg-cream transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Bag</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutFailedPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-2xl mx-auto px-4 py-16 text-sm text-muted">
          Loading status...
        </div>
      }
    >
      <FailedContent />
    </Suspense>
  );
}
