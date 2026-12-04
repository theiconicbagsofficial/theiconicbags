"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEFAULT_PALETTE_ID, type PaletteId } from "@/lib/palettes";
import { IS_UI_PREVIEW } from "@/lib/preview";
import {
  createPreviewOrder,
  getAllProducts,
  getInitialBanners,
  getInitialCategories,
  getInitialDemoCustomer,
  getInitialMessages,
  getInitialNewsletter,
  getInitialOrders,
  getInitialReviews,
  getInitialSettings,
  submitPreviewContactMessage,
  submitPreviewNewsletter,
} from "@/lib/services/storefront";
import type {
  Address,
  AdminUser,
  CartItem,
  Category,
  ContactMessageInput,
  ContactMessageRecord,
  CustomerProfile,
  HeroBanner,
  NewsletterRecord,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  ProductReview,
  SiteSettings,
} from "@/lib/types";

const STORAGE_KEY = "tib_preview_state_v3";

interface PersistedState {
  palette: PaletteId;
  settings: SiteSettings;
  categories: Category[];
  banners: HeroBanner[];
  cart: CartItem[];
  favourites: string[];
  customer: CustomerProfile | null;
  adminUser: AdminUser | null;
  orders: Order[];
  products: Product[];
  reviews: ProductReview[];
  newsletter: NewsletterRecord[];
  contactMessages: ContactMessageRecord[];
}

interface ToastState {
  id: number;
  message: string;
  tone: "default" | "success" | "error";
}

interface StoreContextValue {
  isPreview: boolean;
  hydrated: boolean;
  settings: SiteSettings;
  palette: PaletteId;
  setPalette: (id: PaletteId) => void;
  products: Product[];
  allProducts: Product[];
  categories: Category[];
  allCategories: Category[];
  banners: HeroBanner[];
  allBanners: HeroBanner[];
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  favourites: string[];
  customer: CustomerProfile | null;
  adminUser: AdminUser | null;
  orders: Order[];
  reviews: ProductReview[];
  newsletter: NewsletterRecord[];
  contactMessages: ContactMessageRecord[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  toast: ToastState | null;
  showToast: (message: string, tone?: ToastState["tone"]) => void;
  addToCart: (
    product: Product,
    colorId: string,
    quantity?: number,
    openDrawer?: boolean
  ) => boolean;
  updateCartQty: (productId: string, colorId: string, delta: number) => void;
  removeFromCart: (productId: string, colorId: string) => void;
  clearCart: () => void;
  toggleFavourite: (productId: string, productName?: string) => void;
  isFavourite: (productId: string) => boolean;
  loginDemoCustomer: () => void;
  loginWithEmail: (email: string, name?: string) => void;
  registerCustomer: (data: { name: string; email: string; phone: string }) => void;
  logoutCustomer: () => void;
  updateCustomerProfile: (data: { name: string; phone: string }) => void;
  addCustomerAddress: (addr: Omit<Address, "id">) => void;
  deleteCustomerAddress: (id: string) => void;
  setDefaultCustomerAddress: (id: string) => void;
  placeOrder: (input: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    address: Omit<Address, "id" | "isDefault" | "label"> & { label?: string };
    outcome: "PAID" | "FAILED";
  }) => Order;
  retryFailedOrderPayment: (orderId: string) => Order | undefined;
  cancelOrder: (orderId: string) => boolean;
  canCustomerReviewProduct: (productId: string) => boolean;
  submitProductReview: (input: {
    productId: string;
    rating: number;
    title: string;
    comment: string;
  }) => boolean;
  subscribeNewsletter: (email: string) => { ok: boolean; duplicate: boolean };
  sendContactMessage: (input: ContactMessageInput) => ContactMessageRecord;
  loginAdmin: (email?: string) => void;
  logoutAdmin: () => void;
  saveProduct: (product: Product) => void;
  toggleProductActive: (productId: string) => void;
  deleteProduct: (productId: string) => void;
  saveCategory: (category: Category) => void;
  toggleCategoryActive: (categoryId: string) => void;
  saveBanner: (banner: HeroBanner) => void;
  toggleBannerActive: (bannerId: string) => void;
  deleteBanner: (bannerId: string) => void;
  updateSiteSettings: (nextSettings: SiteSettings) => void;
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    opts?: { courierName?: string; trackingNumber?: string; note?: string }
  ) => void;
  bulkMarkPacking: (orderIds: string[]) => number;
  updateOrderDetails: (
    orderId: string,
    patch: {
      customerName: string;
      customerEmail: string;
      customerPhone: string;
      shippingAddress: Order["shippingAddress"];
      adminNotes?: string;
    }
  ) => void;
  toggleMessageResolved: (messageId: string) => void;
  resetSampleData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function buildInitialState(): PersistedState {
  return {
    palette: DEFAULT_PALETTE_ID,
    settings: getInitialSettings(),
    categories: getInitialCategories(),
    banners: getInitialBanners(),
    cart: [],
    favourites: [],
    customer: null,
    adminUser: null,
    orders: getInitialOrders(),
    products: getAllProducts(),
    reviews: getInitialReviews(),
    newsletter: getInitialNewsletter(),
    contactMessages: getInitialMessages(),
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => buildInitialState());
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState((prev) => ({
          ...prev,
          palette: parsed.palette ?? prev.palette,
          settings: parsed.settings ?? prev.settings,
          categories:
            Array.isArray(parsed.categories) && parsed.categories.length > 0
              ? parsed.categories
              : prev.categories,
          banners:
            Array.isArray(parsed.banners) && parsed.banners.length > 0
              ? parsed.banners
              : prev.banners,
          cart: Array.isArray(parsed.cart) ? parsed.cart : prev.cart,
          favourites: Array.isArray(parsed.favourites) ? parsed.favourites : prev.favourites,
          customer: parsed.customer !== undefined ? parsed.customer : prev.customer,
          adminUser: parsed.adminUser !== undefined ? parsed.adminUser : prev.adminUser,
          orders:
            Array.isArray(parsed.orders) && parsed.orders.length > 0 ? parsed.orders : prev.orders,
          products:
            Array.isArray(parsed.products) && parsed.products.length > 0
              ? parsed.products
              : prev.products,
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : prev.reviews,
          newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : prev.newsletter,
          contactMessages: Array.isArray(parsed.contactMessages)
            ? parsed.contactMessages
            : prev.contactMessages,
        }));
      }
    } catch {
      // Ignore malformed preview storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-palette", state.palette);
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const showToast = useCallback(
    (message: string, tone: ToastState["tone"] = "default") => {
      const id = Date.now();
      setToast({ id, message, tone });
      window.setTimeout(() => {
        setToast((curr) => (curr && curr.id === id ? null : curr));
      }, 3200);
    },
    []
  );

  const setPalette = useCallback((id: PaletteId) => {
    setState((prev) => ({ ...prev, palette: id }));
  }, []);

  const addToCart = useCallback(
    (product: Product, colorId: string, quantity = 1, openDrawer = true): boolean => {
      const variant = product.colors.find((c) => c.id === colorId);
      if (!variant || variant.stock <= 0) {
        showToast("Selected colour is currently sold out.", "error");
        return false;
      }

      const existing = state.cart.find(
        (item) => item.productId === product.id && item.colorId === colorId
      );
      if (existing && existing.quantity + quantity > variant.stock) {
        showToast(`Only ${variant.stock} left in ${variant.colorName}.`, "error");
        return false;
      }

      setState((prev) => {
        const existingIndex = prev.cart.findIndex(
          (item) => item.productId === product.id && item.colorId === colorId
        );
        const nextCart = [...prev.cart];
        if (existingIndex >= 0) {
          const item = nextCart[existingIndex];
          const desired = Math.min(item.quantity + quantity, variant.stock);
          nextCart[existingIndex] = { ...item, quantity: desired, maxStock: variant.stock };
        } else {
          const safeQty = Math.min(quantity, variant.stock);
          nextCart.push({
            productId: product.id,
            productSlug: product.slug,
            productName: product.name,
            categoryName: product.categoryName,
            colorId: variant.id,
            colorName: variant.colorName,
            colorHex: variant.colorHex,
            imageUrl: variant.images[0] ?? "/images/sample/tote-navy.jpg",
            unitPrice: product.price,
            mrp: product.mrp,
            quantity: safeQty,
            maxStock: variant.stock,
          });
        }
        return { ...prev, cart: nextCart };
      });

      showToast(`Added ${product.name} (${variant.colorName}) to your bag.`, "success");
      if (openDrawer) {
        setIsCartOpen(true);
      }
      return true;
    },
    [state.cart, showToast]
  );

  const updateCartQty = useCallback(
    (productId: string, colorId: string, delta: number) => {
      const current = state.cart.find(
        (item) => item.productId === productId && item.colorId === colorId
      );
      if (current && current.quantity + delta > current.maxStock) {
        showToast(`Only ${current.maxStock} available in ${current.colorName}.`, "error");
        return;
      }
      setState((prev) => {
        const nextCart = prev.cart
          .map((item) => {
            if (item.productId !== productId || item.colorId !== colorId) return item;
            const targetQty = item.quantity + delta;
            if (targetQty <= 0) return null;
            if (targetQty > item.maxStock) return item;
            return { ...item, quantity: targetQty };
          })
          .filter((x): x is CartItem => x !== null);
        return { ...prev, cart: nextCart };
      });
    },
    [state.cart, showToast]
  );

  const removeFromCart = useCallback((productId: string, colorId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter(
        (item) => !(item.productId === productId && item.colorId === colorId)
      ),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const toggleFavourite = useCallback(
    (productId: string, productName?: string) => {
      const exists = state.favourites.includes(productId);
      setState((prev) => ({
        ...prev,
        favourites: prev.favourites.includes(productId)
          ? prev.favourites.filter((id) => id !== productId)
          : [...prev.favourites, productId],
      }));
      showToast(
        exists
          ? `Removed${productName ? ` ${productName}` : ""} from favourites.`
          : `Saved${productName ? ` ${productName}` : ""} to favourites.`,
        "default"
      );
    },
    [state.favourites, showToast]
  );

  const isFavourite = useCallback(
    (productId: string) => state.favourites.includes(productId),
    [state.favourites]
  );

  const loginDemoCustomer = useCallback(() => {
    const demo = getInitialDemoCustomer();
    setState((prev) => ({ ...prev, customer: demo }));
    showToast("Signed in as Demo Customer (Aarohi Mehta).", "success");
  }, [showToast]);

  const loginWithEmail = useCallback(
    (email: string, name?: string) => {
      const cleanEmail = email.trim().toLowerCase();
      const demo = getInitialDemoCustomer();
      if (cleanEmail === demo.email.toLowerCase()) {
        setState((prev) => ({ ...prev, customer: demo }));
        showToast("Signed in to Demo Account.", "success");
        return;
      }
      const nextCustomer: CustomerProfile = {
        id: "cust-demo-1",
        name: name?.trim() || cleanEmail.split("@")[0],
        email: cleanEmail,
        phone: "9000000001",
        addresses: demo.addresses,
      };
      setState((prev) => ({ ...prev, customer: nextCustomer }));
      showToast("Signed in (Preview mode).", "success");
    },
    [showToast]
  );

  const registerCustomer = useCallback(
    (data: { name: string; email: string; phone: string }) => {
      const nextCustomer: CustomerProfile = {
        id: "cust-demo-1",
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone.trim(),
        addresses: [],
      };
      setState((prev) => ({ ...prev, customer: nextCustomer }));
      showToast("Account created (Preview mode).", "success");
    },
    [showToast]
  );

  const logoutCustomer = useCallback(() => {
    setState((prev) => ({ ...prev, customer: null }));
    showToast("Signed out.");
  }, [showToast]);

  const updateCustomerProfile = useCallback(
    (data: { name: string; phone: string }) => {
      setState((prev) => {
        if (!prev.customer) return prev;
        return {
          ...prev,
          customer: {
            ...prev.customer,
            name: data.name.trim(),
            phone: data.phone.trim(),
          },
        };
      });
      showToast("Profile updated.", "success");
    },
    [showToast]
  );

  const addCustomerAddress = useCallback(
    (addr: Omit<Address, "id">) => {
      setState((prev) => {
        if (!prev.customer) return prev;
        const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
        const existing = addr.isDefault
          ? prev.customer.addresses.map((a) => ({ ...a, isDefault: false }))
          : prev.customer.addresses;
        return {
          ...prev,
          customer: {
            ...prev.customer,
            addresses: [newAddr, ...existing],
          },
        };
      });
      showToast("Address saved.", "success");
    },
    [showToast]
  );

  const deleteCustomerAddress = useCallback((id: string) => {
    setState((prev) => {
      if (!prev.customer) return prev;
      return {
        ...prev,
        customer: {
          ...prev.customer,
          addresses: prev.customer.addresses.filter((a) => a.id !== id),
        },
      };
    });
    showToast("Address removed.");
  }, [showToast]);

  const setDefaultCustomerAddress = useCallback((id: string) => {
    setState((prev) => {
      if (!prev.customer) return prev;
      return {
        ...prev,
        customer: {
          ...prev.customer,
          addresses: prev.customer.addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        },
      };
    });
    showToast("Default delivery address updated.", "success");
  }, [showToast]);

  const placeOrder = useCallback(
    (input: {
      customerName: string;
      customerEmail: string;
      customerPhone: string;
      address: Omit<Address, "id" | "isDefault" | "label"> & { label?: string };
      outcome: "PAID" | "FAILED";
    }): Order => {
      const orderItems: OrderItem[] = state.cart.map((item, idx) => ({
        id: `oi-${Date.now()}-${idx}`,
        productId: item.productId,
        productSlug: item.productSlug,
        productName: item.productName,
        colorId: item.colorId,
        colorName: item.colorName,
        colorHex: item.colorHex,
        imageUrl: item.imageUrl,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        mrp: item.mrp,
        lineTotal: item.unitPrice * item.quantity,
      }));

      const newOrder = createPreviewOrder({
        existingOrders: state.orders,
        customerId: state.customer?.id ?? "cust-guest",
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        customerPhone: input.customerPhone,
        address: input.address,
        items: orderItems,
        outcome: input.outcome,
      });

      setState((prev) => {
        let nextProducts = prev.products;
        if (input.outcome === "PAID") {
          nextProducts = prev.products.map((product) => ({
            ...product,
            colors: product.colors.map((color) => {
              const ordered = orderItems.find(
                (oi) => oi.productId === product.id && oi.colorId === color.id
              );
              if (!ordered) return color;
              return {
                ...color,
                stock: Math.max(0, color.stock - ordered.quantity),
              };
            }),
          }));
        }

        return {
          ...prev,
          products: nextProducts,
          orders: [newOrder, ...prev.orders],
          cart: input.outcome === "PAID" ? [] : prev.cart,
        };
      });

      return newOrder;
    },
    [state.cart, state.orders, state.customer]
  );

  const retryFailedOrderPayment = useCallback(
    (orderId: string): Order | undefined => {
      const target = state.orders.find(
        (o) => o.id === orderId || o.orderNumber === orderId
      );
      if (!target) return undefined;

      const nowIso = new Date().toISOString();
      const updatedOrder: Order = {
        ...target,
        status: "CONFIRMED",
        paymentStatus: "PAID",
        paymentReference: `pay_preview_retry_${Date.now()}`,
        updatedAt: nowIso,
        statusHistory: [
          ...target.statusHistory,
          {
            status: "CONFIRMED",
            label: "Preview retry payment confirmed",
            timestamp: nowIso,
          },
        ],
      };

      setState((prev) => {
        const nextProducts = prev.products.map((product) => ({
          ...product,
          colors: product.colors.map((color) => {
            const ordered = target.items.find(
              (oi) => oi.productId === product.id && oi.colorId === color.id
            );
            if (!ordered) return color;
            return { ...color, stock: Math.max(0, color.stock - ordered.quantity) };
          }),
        }));
        return {
          ...prev,
          products: nextProducts,
          orders: prev.orders.map((o) => (o.id === target.id ? updatedOrder : o)),
          cart: [],
        };
      });

      return updatedOrder;
    },
    [state.orders]
  );

  const cancelOrder = useCallback(
    (orderId: string): boolean => {
      const target = state.orders.find((o) => o.id === orderId);
      if (
        !target ||
        (target.status !== "PENDING" &&
          target.status !== "CONFIRMED" &&
          target.status !== "PACKING")
      ) {
        showToast("Only unshipped orders can be cancelled.", "error");
        return false;
      }

      const nowIso = new Date().toISOString();
      setState((prev) => {
        const nextOrders = prev.orders.map((o) => {
          if (o.id !== orderId) return o;
          return {
            ...o,
            status: "CANCELLED" as const,
            paymentStatus: o.paymentStatus === "PAID" ? ("REFUNDED" as const) : o.paymentStatus,
            refundStatus: o.paymentStatus === "PAID" ? ("PROCESSED" as const) : o.refundStatus,
            refundedAmount: o.paymentStatus === "PAID" ? o.totalAmount : 0,
            updatedAt: nowIso,
            statusHistory: [
              ...o.statusHistory,
              {
                status: "CANCELLED" as const,
                label: "Cancelled by customer prior to dispatch · Full refund initiated",
                timestamp: nowIso,
              },
            ],
          };
        });

        const nextProducts = prev.products.map((product) => ({
          ...product,
          colors: product.colors.map((color) => {
            const item = target.items.find(
              (oi) => oi.productId === product.id && oi.colorId === color.id
            );
            if (!item || target.paymentStatus !== "PAID") return color;
            return { ...color, stock: color.stock + item.quantity };
          }),
        }));

        return { ...prev, orders: nextOrders, products: nextProducts };
      });

      showToast("Order cancelled and preview refund initiated.", "success");
      return true;
    },
    [state.orders, showToast]
  );

  const canCustomerReviewProduct = useCallback(
    (productId: string): boolean => {
      if (!state.customer) return false;
      return state.orders.some(
        (o) =>
          o.status === "DELIVERED" &&
          (o.customerId === state.customer?.id ||
            o.customerEmail.toLowerCase() === state.customer?.email.toLowerCase()) &&
          o.items.some((i) => i.productId === productId)
      );
    },
    [state.customer, state.orders]
  );

  const submitProductReview = useCallback(
    (input: { productId: string; rating: number; title: string; comment: string }): boolean => {
      if (!state.customer) return false;
      const newRev: ProductReview = {
        id: `rev-${Date.now()}`,
        productId: input.productId,
        customerId: state.customer.id,
        authorName: state.customer.name.replace(" (Demo Customer)", ""),
        rating: input.rating,
        title: input.title.trim(),
        comment: input.comment.trim(),
        createdAt: new Date().toISOString(),
        verifiedPurchase: true,
      };
      setState((prev) => {
        const nextReviews = [newRev, ...prev.reviews];
        const prodRevs = nextReviews.filter((r) => r.productId === input.productId);
        const avg =
          prodRevs.reduce((sum, r) => sum + r.rating, 0) / Math.max(1, prodRevs.length);
        const nextProducts = prev.products.map((p) =>
          p.id === input.productId
            ? { ...p, reviewCount: prodRevs.length, ratingAverage: Number(avg.toFixed(1)) }
            : p
        );
        return { ...prev, reviews: nextReviews, products: nextProducts };
      });
      showToast("Thank you — your review has been added.", "success");
      return true;
    },
    [state.customer, showToast]
  );

  const subscribeNewsletter = useCallback(
    (email: string): { ok: boolean; duplicate: boolean } => {
      const trimmed = email.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        showToast("Please enter a valid email address.", "error");
        return { ok: false, duplicate: false };
      }
      const res = submitPreviewNewsletter(trimmed, state.newsletter);
      if (!res.duplicate) {
        setState((prev) => ({ ...prev, newsletter: [res.record, ...prev.newsletter] }));
      }
      showToast("You are subscribed to The Iconic Bags updates.", "success");
      return { ok: true, duplicate: res.duplicate };
    },
    [state.newsletter, showToast]
  );

  const sendContactMessage = useCallback(
    (input: ContactMessageInput): ContactMessageRecord => {
      const rec = submitPreviewContactMessage(input);
      setState((prev) => ({
        ...prev,
        contactMessages: [rec, ...prev.contactMessages],
      }));
      showToast("Message received. We will reply shortly (Preview).", "success");
      return rec;
    },
    [showToast]
  );

  const loginAdmin = useCallback(
    (email?: string) => {
      const cleanEmail = (email ?? "admin@theiconicbags.example").trim() || "admin@theiconicbags.example";
      setState((prev) => ({
        ...prev,
        adminUser: { email: cleanEmail, name: "Tanya Agarwal (Owner Preview)" },
      }));
      showToast("Signed in to Admin Panel (Preview mode).", "success");
    },
    [showToast]
  );

  const logoutAdmin = useCallback(() => {
    setState((prev) => ({ ...prev, adminUser: null }));
    showToast("Signed out of Admin Panel.");
  }, [showToast]);

  const saveProduct = useCallback(
    (product: Product) => {
      setState((prev) => {
        const exists = prev.products.some((p) => p.id === product.id);
        const nextProducts = exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...prev.products];
        return { ...prev, products: nextProducts };
      });
      showToast(`Saved product "${product.name}".`, "success");
    },
    [showToast]
  );

  const toggleProductActive = useCallback(
    (productId: string) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === productId ? { ...p, isActive: !p.isActive } : p
        ),
      }));
      showToast("Product visibility updated.", "default");
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== productId),
      }));
      showToast("Product removed from catalog preview.", "default");
    },
    [showToast]
  );

  const saveCategory = useCallback(
    (category: Category) => {
      setState((prev) => {
        const exists = prev.categories.some((c) => c.id === category.id);
        const nextCategories = exists
          ? prev.categories.map((c) => (c.id === category.id ? category : c))
          : [...prev.categories, category];
        // Keep matching category labels synced on existing products
        const nextProducts = prev.products.map((p) =>
          p.categoryId === category.id
            ? { ...p, categoryName: category.name, categorySlug: category.slug }
            : p
        );
        return { ...prev, categories: nextCategories, products: nextProducts };
      });
      showToast(`Saved category "${category.name}".`, "success");
    },
    [showToast]
  );

  const toggleCategoryActive = useCallback(
    (categoryId: string) => {
      setState((prev) => ({
        ...prev,
        categories: prev.categories.map((c) =>
          c.id === categoryId ? { ...c, isActive: !c.isActive } : c
        ),
      }));
      showToast("Category status updated.", "default");
    },
    [showToast]
  );

  const saveBanner = useCallback(
    (banner: HeroBanner) => {
      setState((prev) => {
        const exists = prev.banners.some((b) => b.id === banner.id);
        const nextBanners = exists
          ? prev.banners.map((b) => (b.id === banner.id ? banner : b))
          : [...prev.banners, banner];
        return { ...prev, banners: nextBanners };
      });
      showToast(`Saved banner "${banner.title}".`, "success");
    },
    [showToast]
  );

  const toggleBannerActive = useCallback(
    (bannerId: string) => {
      setState((prev) => ({
        ...prev,
        banners: prev.banners.map((b) =>
          b.id === bannerId ? { ...b, isActive: !b.isActive } : b
        ),
      }));
      showToast("Banner visibility updated.", "default");
    },
    [showToast]
  );

  const deleteBanner = useCallback(
    (bannerId: string) => {
      setState((prev) => ({
        ...prev,
        banners: prev.banners.filter((b) => b.id !== bannerId),
      }));
      showToast("Banner removed.", "default");
    },
    [showToast]
  );

  const updateSiteSettings = useCallback(
    (nextSettings: SiteSettings) => {
      setState((prev) => ({ ...prev, settings: nextSettings }));
      showToast("Store settings updated across storefront preview.", "success");
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (
      orderId: string,
      status: OrderStatus,
      opts?: { courierName?: string; trackingNumber?: string; note?: string }
    ) => {
      const target = state.orders.find((o) => o.id === orderId);
      if (!target) return;

      const nowIso = new Date().toISOString();
      const shouldRestoreStock =
        status === "CANCELLED" &&
        target.status !== "CANCELLED" &&
        target.paymentStatus === "PAID";

      const labelMap: Record<OrderStatus, string> = {
        PENDING: "Order marked Pending",
        CONFIRMED: "Order confirmed by atelier",
        PACKING: "Packed and quality-checked",
        SHIPPED: opts?.courierName
          ? `Dispatched via ${opts.courierName}`
          : "Order dispatched",
        DELIVERED: "Delivered to recipient",
        CANCELLED: "Cancelled by admin · Full prepaid refund initiated",
      };

      setState((prev) => {
        const nextOrders = prev.orders.map((o) => {
          if (o.id !== orderId) return o;
          return {
            ...o,
            status,
            paymentStatus:
              shouldRestoreStock
                ? ("REFUNDED" as const)
                : status === "CONFIRMED" && o.paymentStatus === "PENDING"
                ? ("PAID" as const)
                : o.paymentStatus,
            refundStatus: shouldRestoreStock ? ("PROCESSED" as const) : o.refundStatus,
            refundedAmount: shouldRestoreStock ? o.totalAmount : o.refundedAmount,
            courierName: opts?.courierName !== undefined ? opts.courierName : o.courierName,
            trackingNumber:
              opts?.trackingNumber !== undefined ? opts.trackingNumber : o.trackingNumber,
            updatedAt: nowIso,
            statusHistory: [
              ...o.statusHistory,
              {
                status,
                label: opts?.note?.trim() || labelMap[status],
                timestamp: nowIso,
              },
            ],
          };
        });

        const nextProducts = shouldRestoreStock
          ? prev.products.map((product) => ({
              ...product,
              colors: product.colors.map((color) => {
                const item = target.items.find(
                  (oi) => oi.productId === product.id && oi.colorId === color.id
                );
                return item ? { ...color, stock: color.stock + item.quantity } : color;
              }),
            }))
          : prev.products;

        return { ...prev, orders: nextOrders, products: nextProducts };
      });
      showToast(`Order ${target.orderNumber} updated to ${status}.`, "success");
    },
    [state.orders, showToast]
  );

  const bulkMarkPacking = useCallback(
    (orderIds: string[]): number => {
      if (orderIds.length === 0) return 0;
      const nowIso = new Date().toISOString();
      let updated = 0;

      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => {
          if (!orderIds.includes(o.id) || o.status !== "CONFIRMED") return o;
          updated += 1;
          return {
            ...o,
            status: "PACKING" as const,
            updatedAt: nowIso,
            statusHistory: [
              ...o.statusHistory,
              {
                status: "PACKING" as const,
                label: "Moved to Packing via bulk selection",
                timestamp: nowIso,
              },
            ],
          };
        }),
      }));
      showToast(`Updated eligible confirmed orders to Packing.`, "success");
      return updated;
    },
    [showToast]
  );

  const updateOrderDetails = useCallback(
    (
      orderId: string,
      patch: {
        customerName: string;
        customerEmail: string;
        customerPhone: string;
        shippingAddress: Order["shippingAddress"];
        adminNotes?: string;
      }
    ) => {
      const nowIso = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                customerName: patch.customerName.trim(),
                customerEmail: patch.customerEmail.trim(),
                customerPhone: patch.customerPhone.trim(),
                shippingAddress: patch.shippingAddress,
                adminNotes: patch.adminNotes,
                updatedAt: nowIso,
              }
            : o
        ),
      }));
      showToast("Order details & notes saved.", "success");
    },
    [showToast]
  );

  const toggleMessageResolved = useCallback(
    (messageId: string) => {
      setState((prev) => ({
        ...prev,
        contactMessages: prev.contactMessages.map((m) =>
          m.id === messageId
            ? { ...m, status: m.status === "RESOLVED" ? "NEW" : "RESOLVED" }
            : m
        ),
      }));
      showToast("Message status updated.", "default");
    },
    [showToast]
  );

  const resetSampleData = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    const fresh = buildInitialState();
    setState((prev) => ({
      ...fresh,
      // Keep admin session active if triggered from inside Admin panel
      adminUser: prev.adminUser,
    }));
    showToast("Sample data restored to default preview state.", "success");
  }, [showToast]);

  const activeProducts = useMemo(
    () =>
      [...state.products]
        .filter((p) => p.isActive)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [state.products]
  );

  const allProductsSorted = useMemo(
    () => [...state.products].sort((a, b) => a.displayOrder - b.displayOrder),
    [state.products]
  );

  const activeCategories = useMemo(
    () =>
      [...state.categories]
        .filter((c) => c.isActive)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [state.categories]
  );

  const allCategoriesSorted = useMemo(
    () => [...state.categories].sort((a, b) => a.displayOrder - b.displayOrder),
    [state.categories]
  );

  const activeBanners = useMemo(
    () =>
      [...state.banners]
        .filter((b) => b.isActive)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [state.banners]
  );

  const allBannersSorted = useMemo(
    () => [...state.banners].sort((a, b) => a.displayOrder - b.displayOrder),
    [state.banners]
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, i) => sum + i.quantity, 0),
    [state.cart]
  );
  const cartSubtotal = useMemo(
    () => state.cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
    [state.cart]
  );
  const cartMrpTotal = useMemo(
    () => state.cart.reduce((sum, i) => sum + i.mrp * i.quantity, 0),
    [state.cart]
  );

  const value: StoreContextValue = {
    isPreview: IS_UI_PREVIEW,
    hydrated,
    settings: state.settings,
    palette: state.palette,
    setPalette,
    products: activeProducts,
    allProducts: allProductsSorted,
    categories: activeCategories,
    allCategories: allCategoriesSorted,
    banners: activeBanners,
    allBanners: allBannersSorted,
    cart: state.cart,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    favourites: state.favourites,
    customer: state.customer,
    adminUser: state.adminUser,
    orders: state.orders,
    reviews: state.reviews,
    newsletter: state.newsletter,
    contactMessages: state.contactMessages,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    toast,
    showToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleFavourite,
    isFavourite,
    loginDemoCustomer,
    loginWithEmail,
    registerCustomer,
    logoutCustomer,
    updateCustomerProfile,
    addCustomerAddress,
    deleteCustomerAddress,
    setDefaultCustomerAddress,
    placeOrder,
    retryFailedOrderPayment,
    cancelOrder,
    canCustomerReviewProduct,
    submitProductReview,
    subscribeNewsletter,
    sendContactMessage,
    loginAdmin,
    logoutAdmin,
    saveProduct,
    toggleProductActive,
    deleteProduct,
    saveCategory,
    toggleCategoryActive,
    saveBanner,
    toggleBannerActive,
    deleteBanner,
    updateSiteSettings,
    updateOrderStatus,
    bulkMarkPacking,
    updateOrderDetails,
    toggleMessageResolved,
    resetSampleData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
