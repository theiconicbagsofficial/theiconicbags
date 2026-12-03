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
  getInitialDemoCustomer,
  getInitialOrders,
  getInitialReviews,
  getStoreSettings,
  submitPreviewContactMessage,
  submitPreviewNewsletter,
} from "@/lib/services/storefront";
import type {
  Address,
  CartItem,
  ContactMessageInput,
  ContactMessageRecord,
  CustomerProfile,
  NewsletterRecord,
  Order,
  OrderItem,
  Product,
  ProductReview,
  SiteSettings,
} from "@/lib/types";

const STORAGE_KEY = "tib_preview_state_v1";

interface PersistedState {
  palette: PaletteId;
  cart: CartItem[];
  favourites: string[];
  customer: CustomerProfile | null;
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
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  favourites: string[];
  customer: CustomerProfile | null;
  orders: Order[];
  reviews: ProductReview[];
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
  resetSampleData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function buildInitialState(): PersistedState {
  return {
    palette: DEFAULT_PALETTE_ID,
    cart: [],
    favourites: [],
    customer: null,
    orders: getInitialOrders(),
    products: getAllProducts(),
    reviews: getInitialReviews(),
    newsletter: [],
    contactMessages: [],
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => buildInitialState());
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const settings = useMemo(() => getStoreSettings(), []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState((prev) => ({
          ...prev,
          palette: parsed.palette ?? prev.palette,
          cart: Array.isArray(parsed.cart) ? parsed.cart : prev.cart,
          favourites: Array.isArray(parsed.favourites) ? parsed.favourites : prev.favourites,
          customer: parsed.customer !== undefined ? parsed.customer : prev.customer,
          orders: Array.isArray(parsed.orders) && parsed.orders.length > 0 ? parsed.orders : prev.orders,
          products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : prev.products,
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

  const resetSampleData = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setState(buildInitialState());
    showToast("Sample data restored to default preview state.", "success");
  }, [showToast]);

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
    settings,
    palette: state.palette,
    setPalette,
    products: state.products,
    cart: state.cart,
    cartCount,
    cartSubtotal,
    cartMrpTotal,
    favourites: state.favourites,
    customer: state.customer,
    orders: state.orders,
    reviews: state.reviews,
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
