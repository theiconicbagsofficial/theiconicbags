"use client";

import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import { SectionHeader } from "@/components/ui/Primitives";
import { formatInr } from "@/lib/format";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    products,
    updateCartQty,
    removeFromCart,
  } = useStore();

  const savings = Math.max(0, cartMrpTotal - cartSubtotal);

  const recommendations = useMemo(() => {
    const inBagIds = new Set(cart.map((c) => c.productId));
    return products.filter((p) => !inBagIds.has(p.id)).slice(0, 4);
  }, [products, cart]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SectionHeader
        eyebrow="Review Bag"
        title={`Shopping Bag (${cartCount})`}
        description="Pincode-wise shipping charges apply; Cash on Delivery available with ₹100 additional."
        actionLabel="Continue Shopping"
        actionHref="/shop"
      />

      {cart.length === 0 ? (
        <div className="border border-line bg-elevated rounded-[2px] py-16 px-6 text-center max-w-xl mx-auto mb-16">
          <div className="w-14 h-14 mx-auto mb-4 bg-cream border border-line rounded-[2px] flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-muted" />
          </div>
          <h2 className="font-serif text-2xl text-ink mb-2">
            Your shopping bag is empty
          </h2>
          <p className="text-sm text-muted mb-6">
            Explore structured totes, crossbodies, and clutches curated for everyday style.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center min-h-[44px] px-7 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors"
          >
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-16">
          {/* Bag Items Table */}
          <div className="lg:col-span-8 bg-elevated border border-line rounded-[2px] divide-y divide-line">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.colorId}`}
                className="p-4 sm:p-6 flex gap-4 sm:gap-6 items-start"
              >
                <Link
                  href={`/products/${item.productSlug}`}
                  className="relative w-24 h-32 sm:w-28 sm:h-36 bg-cream border border-line shrink-0 rounded-[2px] overflow-hidden"
                >
                  <Image
                    src={item.imageUrl}
                    alt={`${item.productName} in ${item.colorName}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                        {item.categoryName}
                      </p>
                      <Link
                        href={`/products/${item.productSlug}`}
                        className="font-serif text-lg sm:text-xl text-ink hover:text-berry block mt-0.5"
                      >
                        {item.productName}
                      </Link>
                      <div className="mt-1.5 flex items-center gap-2 text-xs text-muted">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-line inline-block"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        <span>Shade: {item.colorName}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.colorId)}
                      aria-label={`Remove ${item.productName}`}
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center border border-line text-muted hover:text-ink hover:border-ink rounded-[2px]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 flex-wrap pt-2">
                    <div className="inline-flex items-center border border-line bg-blush rounded-[2px]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(item.productId, item.colorId, -1)
                        }
                        aria-label="Decrease quantity"
                        className="w-11 h-11 inline-flex items-center justify-center text-ink hover:bg-cream"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-sm font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(item.productId, item.colorId, 1)
                        }
                        aria-label="Increase quantity"
                        className="w-11 h-11 inline-flex items-center justify-center text-ink hover:bg-cream"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right tabular-nums">
                      <p className="text-base sm:text-lg font-bold text-ink">
                        {formatInr(item.unitPrice * item.quantity)}
                      </p>
                      {item.mrp > item.unitPrice && (
                        <p className="text-xs text-muted line-through">
                          {formatInr(item.mrp * item.quantity)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Panel */}
          <aside className="lg:col-span-4 bg-elevated border border-line p-6 sm:p-7 rounded-[2px] space-y-5 lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl text-ink border-b border-line pb-3">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted">
                <span>Items ({cartCount})</span>
                <span className="tabular-nums text-ink font-medium">
                  {formatInr(cartMrpTotal)}
                </span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-muted">
                  <span>Price Savings</span>
                  <span className="tabular-nums text-berry font-medium">
                    - {formatInr(savings)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <span>Shipping</span>
                <span className="font-medium text-ink">By pincode at checkout</span>
              </div>
              <div className="pt-3 border-t border-line flex justify-between text-base font-bold text-ink">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatInr(cartSubtotal)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full min-h-[48px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] flex items-center justify-center gap-2 hover:bg-ink transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="space-y-2 pt-2 border-t border-line text-xs text-muted">
              <p className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-berry shrink-0" />
                <span>Pincode-wise shipping charges apply · 2–3 working days dispatch.</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-berry shrink-0" />
                <span>Prepaid via Razorpay &amp; Cash on Delivery (+₹100 extra).</span>
              </p>
            </div>
          </aside>
        </div>
      )}

      {recommendations.length > 0 && (
        <section>
          <SectionHeader
            eyebrow="Curated Pairing"
            title="You Might Also Like"
            actionLabel="View All"
            actionHref="/shop"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {recommendations.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
