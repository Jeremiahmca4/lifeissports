"use client";

import { useEffect } from "react";
import { Container, Button } from "@lis/ui";
import { useCartStore } from "@/lib/cart-store";

export default function CheckoutSuccessPage() {
  const clear = useCartStore((s) => s.clear);

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <Container className="flex flex-col items-center gap-6 py-24 text-center">
      <h1 className="font-display text-3xl text-brand-foreground">You're in the bag.</h1>
      <p className="max-w-md font-body text-sm text-brand-muted-foreground">
        Thanks for your order — a confirmation email is on its way. We'll send tracking as soon as
        it ships.
      </p>
      <Button as="a" href="/products">
        Keep Shopping
      </Button>
    </Container>
  );
}
