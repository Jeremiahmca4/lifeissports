import { NextResponse } from "next/server";
import type { CartItem } from "@lis/commerce";
import { createCheckoutSession } from "@lis/stripe";
import { getAllProducts } from "@/lib/products";

export const runtime = "nodejs";

type CheckoutRequestItem = { variantId: string; quantity: number };

/**
 * Creates a Stripe Checkout Session for this brand's cart.
 *
 * Deliberately re-prices everything from our own product catalog rather than
 * trusting the client-sent price — the request body only carries
 * variantId + quantity, never a dollar amount.
 */
export async function POST(request: Request) {
  const { items } = (await request.json()) as { items: CheckoutRequestItem[] };

  if (!items?.length) {
    return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
  }

  const products = await getAllProducts();
  const variantIndex = new Map(
    products.flatMap((product) => product.variants.map((variant) => [variant.id, { product, variant }]))
  );

  const cartItems: CartItem[] = items.map(({ variantId, quantity }) => {
    const match = variantIndex.get(variantId);
    if (!match) {
      throw new Error(`Unknown variant in checkout request: ${variantId}`);
    }
    return {
      productId: match.product.id,
      variantId: match.variant.id,
      slug: match.product.slug,
      name: match.product.name,
      variantName: match.variant.name,
      imageUrl: match.variant.imageUrl,
      price: match.variant.price,
      quantity,
    };
  });

  const origin = request.headers.get("origin") ?? new URL(request.url).origin;

  const session = await createCheckoutSession({
    brand: "life-is-golf",
    brandEnvPrefix: "GOLF",
    items: cartItems,
    successUrl: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${origin}/products`,
  });

  return NextResponse.json({ url: session.url });
}
