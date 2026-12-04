import { financialYearLabel } from "@/lib/format";
import {
  MOCK_BANNERS,
  MOCK_CATEGORIES,
  MOCK_CONTACT_MESSAGES,
  MOCK_DEMO_CUSTOMER,
  MOCK_NEWSLETTER,
  MOCK_ORDERS,
  MOCK_PRODUCTS,
  MOCK_REVIEWS,
  MOCK_SETTINGS,
} from "@/lib/mock/data";
import { IS_UI_PREVIEW, PREVIEW_VERIFICATION_CODE } from "@/lib/preview";
import type {
  Address,
  Category,
  ContactMessageInput,
  ContactMessageRecord,
  CustomerProfile,
  HeroBanner,
  NewsletterRecord,
  Order,
  OrderItem,
  Product,
  ProductReview,
  ShopFilterParams,
  SiteSettings,
} from "@/lib/types";

export function getStoreSettings(sourceSettings?: SiteSettings): SiteSettings {
  if (sourceSettings) return sourceSettings;
  if (IS_UI_PREVIEW) {
    return MOCK_SETTINGS;
  }
  return MOCK_SETTINGS;
}

export function getHeroBanners(sourceBanners?: HeroBanner[]): HeroBanner[] {
  const list = sourceBanners ?? (IS_UI_PREVIEW ? MOCK_BANNERS : []);
  return list
    .filter((b) => b.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getActiveCategories(sourceCategories?: Category[]): Category[] {
  const list = sourceCategories ?? (IS_UI_PREVIEW ? MOCK_CATEGORIES : []);
  return list
    .filter((c) => c.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getAllProducts(sourceProducts?: Product[]): Product[] {
  const list = sourceProducts ?? (IS_UI_PREVIEW ? MOCK_PRODUCTS : []);
  return list
    .filter((p) => p.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProductBySlug(slug: string, sourceProducts?: Product[]): Product | undefined {
  return getAllProducts(sourceProducts).find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, sourceProducts?: Product[]): Product[] {
  const all = getAllProducts(sourceProducts);
  const sameCategory = all.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const fallback = all.filter(
    (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
  );
  return [...sameCategory, ...fallback].slice(0, 4);
}

export function getBestsellerProducts(sourceProducts?: Product[]): Product[] {
  return getAllProducts(sourceProducts).filter((p) => p.isBestseller).slice(0, 4);
}

export function getNewArrivalProducts(sourceProducts?: Product[]): Product[] {
  return getAllProducts(sourceProducts).filter((p) => p.isNew).slice(0, 4);
}

export function getAllUniqueColorNames(sourceProducts?: Product[]): { name: string; hex: string }[] {
  const map = new Map<string, string>();
  for (const p of getAllProducts(sourceProducts)) {
    for (const c of p.colors) {
      if (!map.has(c.colorName)) {
        map.set(c.colorName, c.colorHex);
      }
    }
  }
  return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
}

export function filterProducts(
  params: ShopFilterParams,
  sourceProducts?: Product[]
): Product[] {
  let list = [...getAllProducts(sourceProducts)];

  if (params.category && params.category !== "all") {
    list = list.filter((p) => p.categorySlug === params.category);
  }

  if (params.filter === "bestsellers") {
    list = list.filter((p) => p.isBestseller);
  } else if (params.filter === "new") {
    list = list.filter((p) => p.isNew);
  }

  if (params.color) {
    const colorLower = params.color.toLowerCase();
    list = list.filter((p) =>
      p.colors.some((c) => c.colorName.toLowerCase() === colorLower)
    );
  }

  if (params.q && params.q.trim()) {
    const q = params.q.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.colors.some((c) => c.colorName.toLowerCase().includes(q))
    );
  }

  if (typeof params.minPrice === "number") {
    list = list.filter((p) => p.price >= params.minPrice!);
  }
  if (typeof params.maxPrice === "number") {
    list = list.filter((p) => p.price <= params.maxPrice!);
  }

  if (params.inStockOnly) {
    list = list.filter((p) => p.colors.some((c) => c.stock > 0));
  }

  switch (params.sort) {
    case "newest":
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.displayOrder - b.displayOrder);
      break;
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.ratingAverage - a.ratingAverage);
      break;
    default:
      list.sort((a, b) => a.displayOrder - b.displayOrder);
  }

  return list;
}

export function getInitialCategories(): Category[] {
  return structuredClone(MOCK_CATEGORIES);
}

export function getInitialBanners(): HeroBanner[] {
  return structuredClone(MOCK_BANNERS);
}

export function getInitialSettings(): SiteSettings {
  return structuredClone(MOCK_SETTINGS);
}

export function getInitialMessages(): ContactMessageRecord[] {
  return structuredClone(MOCK_CONTACT_MESSAGES);
}

export function getInitialNewsletter(): NewsletterRecord[] {
  return structuredClone(MOCK_NEWSLETTER);
}

export function getInitialDemoCustomer(): CustomerProfile {
  return structuredClone(MOCK_DEMO_CUSTOMER);
}

export function getInitialOrders(): Order[] {
  return structuredClone(MOCK_ORDERS);
}

export function getInitialReviews(): ProductReview[] {
  return structuredClone(MOCK_REVIEWS);
}

export function verifyPreviewCode(code: string): boolean {
  if (IS_UI_PREVIEW) {
    return code.trim() === PREVIEW_VERIFICATION_CODE;
  }
  return false;
}

export function createPreviewOrder(input: {
  existingOrders: Order[];
  customerId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: Omit<Address, "id" | "isDefault" | "label"> & { label?: string };
  items: OrderItem[];
  outcome: "PAID" | "FAILED";
}): Order {
  const nextSeq = input.existingOrders.length + 1;
  const seqPad = String(nextSeq).padStart(5, "0");
  const fy = financialYearLabel();
  const yy = String(new Date().getFullYear()).slice(-2);
  const nowIso = new Date().toISOString();
  const subtotal = input.items.reduce((acc, item) => acc + item.lineTotal, 0);

  return {
    id: `ord-${Date.now()}`,
    orderNumber: `IB-${yy}-${seqPad}`,
    invoiceNumber: `IB/${fy}/${seqPad}`,
    customerId: input.customerId,
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    customerPhone: input.customerPhone,
    shippingAddress: input.address,
    status: input.outcome === "PAID" ? "CONFIRMED" : "PENDING",
    paymentStatus: input.outcome === "PAID" ? "PAID" : "FAILED",
    paymentMethod: "RAZORPAY_PREPAID",
    paymentReference: input.outcome === "PAID" ? `pay_preview_${seqPad}` : undefined,
    subtotal,
    discountAmount: 0,
    shippingFee: 0,
    totalAmount: subtotal,
    refundStatus: "NONE",
    items: input.items,
    createdAt: nowIso,
    updatedAt: nowIso,
    statusHistory:
      input.outcome === "PAID"
        ? [
            { status: "PENDING", label: "Order placed", timestamp: nowIso },
            { status: "CONFIRMED", label: "Preview payment confirmed", timestamp: nowIso },
          ]
        : [
            { status: "PENDING", label: "Payment failed in preview simulation", timestamp: nowIso },
          ],
  };
}

export function submitPreviewContactMessage(
  input: ContactMessageInput
): ContactMessageRecord {
  return {
    ...input,
    id: `msg-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "NEW",
  };
}

export function submitPreviewNewsletter(
  email: string,
  existing: NewsletterRecord[]
): { record: NewsletterRecord; duplicate: boolean } {
  const normalized = email.trim().toLowerCase();
  const found = existing.find((item) => item.email.toLowerCase() === normalized);
  if (found) {
    return { record: found, duplicate: true };
  }
  return {
    record: {
      id: `sub-${Date.now()}`,
      email: normalized,
      createdAt: new Date().toISOString(),
    },
    duplicate: false,
  };
}
