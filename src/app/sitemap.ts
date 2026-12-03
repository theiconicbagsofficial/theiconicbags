import type { MetadataRoute } from "next";
import { getActiveCategories, getAllProducts } from "@/lib/services/storefront";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001";
  const staticRoutes = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/shipping",
    "/returns",
    "/terms",
    "/privacy",
    "/track",
  ];

  const categoryEntries: MetadataRoute.Sitemap = getActiveCategories().map((c) => ({
    url: `${baseUrl}/shop?category=${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const productEntries: MetadataRoute.Sitemap = getAllProducts().map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.6,
    })),
    ...categoryEntries,
    ...productEntries,
  ];
}
