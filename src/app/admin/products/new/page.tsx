"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { ProductForm } from "@/components/admin/ProductForm";

export default function AdminNewProductPage() {
  return (
    <AdminShell
      title="Add New Handbag"
      description="Create a new handbag silhouette with shades, stock levels, pricing, and display order."
    >
      <ProductForm />
    </AdminShell>
  );
}
