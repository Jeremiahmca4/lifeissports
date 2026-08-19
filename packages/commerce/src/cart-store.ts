"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "./types";
import { addMoney, multiplyMoney, zeroMoney } from "./money";

export type CartState = {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (variantId: string) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

/**
 * Shared cart store used by every brand storefront. Each brand app gets its
 * own persisted storage key (see `createCartStore`) so a customer's Life Is
 * Hockey cart never bleeds into their Life Is Golf cart, even if both are
 * open on the same browser/device.
 */
export function createCartStore(storageKey: string) {
  return create<CartState>()(
    persist(
      (set, get) => ({
        items: [],
        isOpen: false,
        addItem: (item) => {
          const existing = get().items.find((i) => i.variantId === item.variantId);
          if (existing) {
            set({
              items: get().items.map((i) =>
                i.variantId === item.variantId
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            });
          } else {
            set({ items: [...get().items, item] });
          }
          set({ isOpen: true });
        },
        removeItem: (variantId) =>
          set({ items: get().items.filter((i) => i.variantId !== variantId) }),
        setQuantity: (variantId, quantity) =>
          set({
            items: get().items.map((i) =>
              i.variantId === variantId ? { ...i, quantity: Math.max(1, quantity) } : i
            ),
          }),
        clear: () => set({ items: [] }),
        open: () => set({ isOpen: true }),
        close: () => set({ isOpen: false }),
        toggle: () => set({ isOpen: !get().isOpen }),
      }),
      {
        name: storageKey,
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ items: state.items }),
      }
    )
  );
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce(
    (sum, item) => addMoney(sum, multiplyMoney(item.price, item.quantity)),
    zeroMoney()
  );
}

export function cartItemCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
