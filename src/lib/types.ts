export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PACKING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
}

export interface ProductColorVariant {
  id: string;
  colorName: string;
  colorHex: string;
  stock: number;
  images: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  mrp: number;
  price: number;
  shortDescription: string;
  description: string;
  material: string;
  dimensions: string;
  careInstructions: string;
  isNew: boolean;
  isBestseller: boolean;
  isActive: boolean;
  displayOrder: number;
  ratingAverage: number;
  reviewCount: number;
  colors: ProductColorVariant[];
}

export interface ProductReview {
  id: string;
  productId: string;
  customerId?: string;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  verifiedPurchase: boolean;
}

export interface HeroBanner {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
}

export interface CartItem {
  productId: string;
  productSlug: string;
  productName: string;
  categoryName: string;
  colorId: string;
  colorName: string;
  colorHex: string;
  imageUrl: string;
  unitPrice: number;
  mrp: number;
  quantity: number;
  maxStock: number;
}

export interface OrderItem {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  colorId: string;
  colorName: string;
  colorHex: string;
  imageUrl: string;
  quantity: number;
  unitPrice: number;
  mrp: number;
  lineTotal: number;
}

export interface OrderStatusEvent {
  status: OrderStatus;
  label: string;
  timestamp: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  invoiceNumber: string;
  customerId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Omit<Address, "id" | "isDefault" | "label"> & { label?: string };
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: "RAZORPAY_PREPAID";
  paymentReference?: string;
  courierName?: string;
  trackingNumber?: string;
  adminNotes?: string;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalAmount: number;
  refundStatus?: "NONE" | "PROCESSED";
  refundedAmount?: number;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
  statusHistory: OrderStatusEvent[];
}

export interface SiteSettings {
  businessName: string;
  tagline: string;
  announcementText: string;
  contactPerson?: string;
  contactEmail: string;
  ownerEmail?: string;
  contactPhone: string;
  whatsappNumbers: string[];
  address: string;
  state: string;
  instagramUrl: string;
  instagramHandle: string;
  freeShippingLabel: string;
  isPreviewSampleContact: boolean;
}

export interface ContactMessageInput {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ContactMessageRecord extends ContactMessageInput {
  id: string;
  createdAt: string;
  status?: "NEW" | "RESOLVED";
}

export interface NewsletterRecord {
  id: string;
  email: string;
  createdAt: string;
}

export interface AdminUser {
  email: string;
  name: string;
}

export interface ShopFilterParams {
  category?: string;
  filter?: "all" | "bestsellers" | "new";
  color?: string;
  q?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sort?: "featured" | "newest" | "price-asc" | "price-desc" | "rating";
  page?: number;
}
