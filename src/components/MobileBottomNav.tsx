"use client";

import { Heart, Home, ShoppingBag, Store, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/components/StoreProvider";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, favourites, customer, setIsCartOpen } = useStore();

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-blush/95 backdrop-blur-md border-t border-line px-2 pb-[env(safe-area-inset-bottom,0px)] no-print"
    >
      <div className="grid grid-cols-5 h-[62px] items-center">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${
            isActive("/") ? "text-berry" : "text-muted"
          }`}
        >
          <Home className="w-[19px] h-[19px]" />
          <span>Home</span>
        </Link>

        <Link
          href="/shop"
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${
            isActive("/shop") || isActive("/products") ? "text-berry" : "text-muted"
          }`}
        >
          <Store className="w-[19px] h-[19px]" />
          <span>Shop</span>
        </Link>

        <Link
          href="/favourites"
          className={`relative flex flex-col items-center justify-center min-h-[44px] gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${
            isActive("/favourites") ? "text-berry" : "text-muted"
          }`}
        >
          <div className="relative">
            <Heart className="w-[19px] h-[19px]" />
            {favourites.length > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-berry text-blush text-[9px] font-bold flex items-center justify-center tabular-nums">
                {favourites.length}
              </span>
            )}
          </div>
          <span>Saved</span>
        </Link>

        <Link
          href={customer ? "/account" : "/login"}
          className={`flex flex-col items-center justify-center min-h-[44px] gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${
            isActive("/account") || isActive("/login") ? "text-berry" : "text-muted"
          }`}
        >
          <User className="w-[19px] h-[19px]" />
          <span>Account</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Open bag (${cartCount} items)`}
          className="relative flex flex-col items-center justify-center min-h-[44px] gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink"
        >
          <div className="relative">
            <ShoppingBag className="w-[19px] h-[19px]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-berry text-blush text-[9px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </div>
          <span>Bag</span>
        </button>
      </div>
    </nav>
  );
}
