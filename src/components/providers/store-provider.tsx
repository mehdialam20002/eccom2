"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { defaultCartItems, orderDefaults, products, type CartEntry, type Product } from "@/data/store";

type Totals = {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
};

type StoreContextValue = {
  hydrated: boolean;
  cartItems: CartEntry[];
  wishlist: Product[];
  cartCount: number;
  wishlistCount: number;
  totals: Totals;
  addToCart: (product: Product, options?: { size?: string; color?: string; quantity?: number }) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "atelier-cart";
const WISHLIST_STORAGE_KEY = "atelier-wishlist";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartEntry[]>(defaultCartItems);
  const [wishlistIds, setWishlistIds] = useState<string[]>(
    [products[1]?.id, products[2]?.id].filter((value): value is string => Boolean(value)),
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Hydrate persisted cart state after mount to avoid SSR/client mismatches.
    queueMicrotask(() => {
      setCartItems(readStorage(CART_STORAGE_KEY, defaultCartItems));
      setWishlistIds(
        readStorage(
          WISHLIST_STORAGE_KEY,
          [products[1]?.id, products[2]?.id].filter((value): value is string => Boolean(value)),
        ),
      );
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems, hydrated]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds, hydrated]);

  const wishlist = useMemo(
    () => products.filter((product) => wishlistIds.includes(product.id)),
    [wishlistIds],
  );

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
    const shipping =
      subtotal === 0 || subtotal >= orderDefaults.shippingThreshold
        ? 0
        : orderDefaults.shippingFee;
    const tax = Number((subtotal * orderDefaults.taxRate).toFixed(2));

    return {
      subtotal,
      shipping,
      tax,
      total: subtotal + shipping + tax,
    };
  }, [cartItems]);

  const value = useMemo<StoreContextValue>(() => {
    return {
      hydrated,
      cartItems,
      wishlist,
      cartCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      wishlistCount: wishlist.length,
      totals,
      addToCart(product, options) {
        const size = options?.size ?? product.sizes[0] ?? "One Size";
        const color = options?.color ?? product.colors[0] ?? "Default";
        const quantity = options?.quantity ?? 1;

        setCartItems((current) => {
          const existingIndex = current.findIndex(
            (entry) =>
              entry.product.id === product.id &&
              entry.size === size &&
              entry.color === color,
          );

          if (existingIndex >= 0) {
            return current.map((entry, index) =>
              index === existingIndex
                ? { ...entry, quantity: entry.quantity + quantity }
                : entry,
            );
          }

          return [...current, { product, size, color, quantity }];
        });
      },
      removeFromCart(productId, size, color) {
        setCartItems((current) =>
          current.filter(
            (entry) =>
              !(
                entry.product.id === productId &&
                entry.size === size &&
                entry.color === color
              ),
          ),
        );
      },
      updateCartQuantity(productId, size, color, quantity) {
        setCartItems((current) =>
          current.flatMap((entry) => {
            if (
              entry.product.id !== productId ||
              entry.size !== size ||
              entry.color !== color
            ) {
              return entry;
            }

            if (quantity <= 0) {
              return [];
            }

            return { ...entry, quantity };
          }),
        );
      },
      clearCart() {
        setCartItems([]);
      },
      toggleWishlist(product) {
        setWishlistIds((current) =>
          current.includes(product.id)
            ? current.filter((id) => id !== product.id)
            : [...current, product.id],
        );
      },
      isWishlisted(productId) {
        return wishlistIds.includes(productId);
      },
    };
  }, [cartItems, hydrated, totals, wishlist, wishlistIds]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }

  return context;
}

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  const rawValue = window.localStorage.getItem(key);

  if (!rawValue) {
    return fallback;
  }

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    window.localStorage.removeItem(key);
    return fallback;
  }
}
