"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductForm } from "@/components/admin/ProductForm";
import { useStore } from "@/components/StoreProvider";

export default function AdminEditProductPage() {
  const params = useParams<{ id: string }>();
  const { allProducts } = useStore();
  const product = allProducts.find((p) => p.id === params.id || p.slug === params.id);

  if (!product) {
    return (
      <AdminShell title="Product Not Found">
        <div className="bg-elevated border border-line rounded-[2px] p-10 text-center space-y-4">
          <p className="text-sm text-muted">
            Could not locate the requested product in preview catalog state.
          </p>
          <Link
            href="/admin/products"
            className="inline-flex items-center justify-center min-h-[44px] px-6 bg-berry text-blush text-xs font-semibold uppercase tracking-widest rounded-[2px]"
          >
            Back to Products
          </Link>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title={`Edit: ${product.name}`}
      description="Changes apply live across the customer storefront and bag calculations in Stage A preview."
    >
      <ProductForm initialProduct={product} />
    </AdminShell>
  );
}
