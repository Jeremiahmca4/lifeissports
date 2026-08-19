"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { CartState } from "@lis/commerce";

type CartStoreHook = <T>(selector: (state: CartState) => T) => T;

const CartStoreContext = createContext<CartStoreHook | null>(null);

/**
 * Wrap the app in this once, passing the brand-specific store created via
 * `createCartStore()` from @lis/commerce. Every shared ui component (Header,
 * CartDrawer, AddToCartButton) reads/writes the cart through this context
 * instead of importing a store directly, which is what lets them stay
 * identical across brands while each brand's cart data stays isolated.
 */
export function CartProvider({
  store,
  children,
}: {
  store: CartStoreHook;
  children: ReactNode;
}) {
  return <CartStoreContext.Provider value={store}>{children}</CartStoreContext.Provider>;
}

export function useCartStore<T>(selector: (state: CartState) => T): T {
  const store = useContext(CartStoreContext);
  if (!store) {
    throw new Error("[@lis/ui] useCartStore must be used within a <CartProvider>.");
  }
  return store(selector);
}
