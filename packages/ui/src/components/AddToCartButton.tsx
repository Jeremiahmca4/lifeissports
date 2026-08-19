"use client";

import { useState } from "react";
import type { Product, ProductVariant } from "@lis/commerce";
import { useCartStore } from "../cart-context";
import { Button } from "./Button";

export function AddToCartButton({
  product,
  variant,
}: {
  product: Product;
  variant: ProductVariant;
}) {
  const addItem = useCartStore((s) => s.addItem);
  const [justAdded, setJustAdded] = useState(false);

  return (
    <Button
      size="lg"
      className="w-full"
      disabled={!variant.inStock}
      onClick={() => {
        addItem({
          productId: product.id,
          variantId: variant.id,
          slug: product.slug,
          name: product.name,
          variantName: variant.name,
          imageUrl: variant.imageUrl,
          price: variant.price,
          quantity: 1,
        });
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1500);
      }}
    >
      {!variant.inStock ? "Sold Out" : justAdded ? "Added ✓" : "Add to Bag"}
    </Button>
  );
}
