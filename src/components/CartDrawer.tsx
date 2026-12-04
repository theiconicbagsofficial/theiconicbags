"use client";

import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/StoreProvider";
import { formatInr } from "@/lib/format";

export function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
  } = useStore();

  if (!isCartOpen) return null;

  const savings = Math.max(0, cartMrpTotal - cartSubtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-[430px] bg-blush h-full border-l border-line flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-line flex items-center justify-between bg-elevated">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Your Selection
            </p>
            <h2 className="font-serif text-xl text-ink">
              Shopping Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="w-11 h-11 inline-flex items-center justify-center border border-line text-ink hover:bg-cream rounded-[2px]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shipping & COD Notice */}
        <div className="px-6 py-2.5 bg-cream border-b border-line flex items-center gap-2.5 text-xs text-ink">
          <Truck className="w-4 h-4 text-berry shrink-0" />
          <span>
            Pincode-wise shipping applies · COD available (+₹100 extra).
          </span>
        </div>

        {/* Bag Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center px-4">
              <div className="w-14 h-14 border border-line bg-cream flex items-center justify-center rounded-[2px] mb-4">
                <ShoppingBag className="w-6 h-6 text-muted" />
              </div>
              <h3 className="font-serif text-xl text-ink mb-2">
                Your bag is currently empty
              </h3>
              <p className="text-sm text-muted max-w-xs mb-6">
                Explore structured totes, crossbodies, and evening clutches crafted for everyday poise.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center justify-center px-6 py-3 bg-berry text-blush text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] hover:bg-ink transition-colors min-h-[44px]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.colorId}`}
                className="flex gap-4 pb-5 border-b border-line last:border-b-0"
              >
                <Link
                  href={`/products/${item.productSlug}`}
                  onClick={() => setIsCartOpen(false)}
                  className="relative w-20 h-24 bg-cream border border-line shrink-0 overflow-hidden rounded-[2px]"
                >
                  <Image
                    src={item.imageUrl}
                    alt={`${item.productName} in ${item.colorName}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.productSlug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-sm font-semibold text-ink hover:text-berry leading-snug"
                      >
                        {item.productName}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.colorId)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-muted hover:text-ink p-1 -mr-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                      <span
                        className="w-3 h-3 rounded-full border border-line inline-block"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      <span>{item.colorName}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-line bg-elevated rounded-[2px]">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateCartQty(item.productId, item.colorId, -1)
                        }
                        className="w-9 h-9 inline-flex items-center justify-center text-ink hover:bg-cream"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateCartQty(item.productId, item.colorId, 1)
                        }
                        className="w-9 h-9 inline-flex items-center justify-center text-ink hover:bg-cream"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right tabular-nums">
                      <p className="text-sm font-semibold text-ink">
                        {formatInr(item.unitPrice * item.quantity)}
                      </p>
                      {item.mrp > item.unitPrice && (
                        <p className="text-[11px] text-muted line-through">
                          {formatInr(item.mrp * item.quantity)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bag Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-line bg-elevated space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted">
                <span>Shipping</span>
                <span className="font-medium text-ink">Calculated at checkout</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-muted">
                  <span>MRP Savings</span>
                  <span className="tabular-nums">- {formatInr(savings)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-semibold text-ink pt-2 border-t border-line">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatInr(cartSubtotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  router.push("/checkout");
                }}
                className="w-full min-h-[46px] bg-berry text-blush text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] hover:bg-ink transition-colors"
              >
                Proceed to Checkout
              </button>
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="w-full min-h-[44px] border border-line bg-blush text-ink text-xs font-semibold uppercase tracking-[0.16em] rounded-[2px] flex items-center justify-center hover:bg-cream transition-colors"
              >
                View Full Bag
              </Link>
            </div>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Prepaid via Razorpay &amp; COD (+₹100) · Pincode shipping extra</span>
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
