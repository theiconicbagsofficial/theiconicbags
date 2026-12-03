import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop Handbags",
  description:
    "Browse structured totes, crossbody slings, sculpted shoulder bags, top-handle bags, and evening clutches with complimentary Pan-India shipping.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-sm text-muted">
          Loading collection...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
