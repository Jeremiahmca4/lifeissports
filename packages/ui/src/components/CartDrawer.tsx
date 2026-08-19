"use client";

import { cartSubtotal } from "@lis/commerce";
import { useCartStore } from "../cart-context";
import { PriceTag } from "./PriceTag";
import { Button } from "./Button";

export function CartDrawer({ onCheckout }: { onCheckout: () => void | Promise<void> }) {
  const isOpen = useCartStore((s) => s.isOpen);
  const items = useCartStore((s) => s.items);
  const close = useCartStore((s) => s.close);
  const removeItem = useCartStore((s) => s.removeItem);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const subtotal = cartSubtotal(items);

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={close}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-brand-background shadow-xl transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-brand-border px-6 py-4">
          <h2 className="font-display text-sm uppercase tracking-widest text-brand-foreground">
            Your Bag
          </h2>
          <button onClick={close} aria-label="Close cart" className="text-brand-foreground/70 hover:text-brand-foreground">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="mt-8 text-center font-body text-sm text-brand-muted-foreground">
              Your bag is empty.
            </p>
          ) : (
            <ul className="flex flex-col gap-6">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-brand bg-brand-muted">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="font-body text-sm font-medium text-brand-foreground">{item.name}</p>
                      <p className="font-body text-xs text-brand-muted-foreground">{item.variantName}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setQuantity(item.variantId, item.quantity - 1)}
                          className="h-6 w-6 rounded border border-brand-border text-brand-foreground"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-4 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => setQuantity(item.variantId, item.quantity + 1)}
                          className="h-6 w-6 rounded border border-brand-border text-brand-foreground"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <PriceTag price={item.price} className="text-sm text-brand-foreground" />
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.variantId)}
                    aria-label={`Remove ${item.name}`}
                    className="self-start text-brand-muted-foreground hover:text-brand-foreground"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-brand-border px-6 py-4">
            <div className="mb-4 flex items-center justify-between font-body text-sm text-brand-foreground">
              <span>Subtotal</span>
              <PriceTag price={subtotal} className="font-semibold" />
            </div>
            <Button onClick={onCheckout} className="w-full" size="lg">
              Checkout
            </Button>
            <p className="mt-2 text-center text-xs text-brand-muted-foreground">
              Shipping and taxes calculated at checkout.
            </p>
          </div>
        ) : null}
      </aside>
    </>
  );
}
