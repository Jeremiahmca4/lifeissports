"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { CartProvider, Header, Footer, CartDrawer, type NavLink } from "@lis/ui";
import type { BrandConfig } from "@lis/ui";
import { useCartStore } from "@/lib/cart-store";

export function AppProviders({
  children,
  brand,
  navLinks,
}: {
  children: ReactNode;
  brand: BrandConfig;
  navLinks: NavLink[];
}) {
  const items = useCartStore((s) => s.items);

  async function handleCheckout() {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
      }),
    });

    if (!res.ok) {
      // eslint-disable-next-line no-console
      console.error("Checkout session creation failed", await res.text());
      return;
    }

    const { url } = (await res.json()) as { url: string };
    window.location.href = url;
  }

  return (
    <CartProvider store={useCartStore}>
      <Header
        brandName={brand.name}
        logoSrc={brand.logo.src}
        navLinks={navLinks}
        LinkComponent={Link}
      />
      {children}
      <Footer
        brandName={brand.name}
        tagline={brand.tagline}
        navLinks={navLinks}
        social={brand.social}
        LinkComponent={Link}
      />
      <CartDrawer onCheckout={handleCheckout} />
    </CartProvider>
  );
}
