import type Stripe from "stripe";
import type { CartItem, BrandId } from "@lis/commerce";
import { getStripeClientForBrand } from "./client";

export type CreateCheckoutSessionArgs = {
  brand: BrandId;
  brandEnvPrefix: string;
  items: CartItem[];
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
};

/**
 * Creates a Stripe Checkout Session priced from our own cart contents.
 *
 * We deliberately build line items from `packages/commerce` CartItem data
 * (our source of truth for price) rather than trusting anything from the
 * client, and we stash enough metadata to reconstruct a Printful order in
 * the webhook handler once payment succeeds.
 */
export async function createCheckoutSession({
  brand,
  brandEnvPrefix,
  items,
  successUrl,
  cancelUrl,
  customerEmail,
}: CreateCheckoutSessionArgs): Promise<Stripe.Checkout.Session> {
  const stripe = getStripeClientForBrand(brandEnvPrefix);

  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item) => ({
    quantity: item.quantity,
    price_data: {
      currency: item.price.currency.toLowerCase(),
      unit_amount: item.price.amount,
      product_data: {
        name: `${item.name} — ${item.variantName}`,
        images: item.imageUrl ? [item.imageUrl] : undefined,
        metadata: {
          productId: item.productId,
          variantId: item.variantId,
        },
      },
    },
  }));

  return stripe.checkout.sessions.create({
    mode: "payment",
    line_items,
    success_url: successUrl,
    cancel_url: cancelUrl,
    customer_email: customerEmail,
    shipping_address_collection: { allowed_countries: ["US", "CA"] },
    automatic_tax: { enabled: true },
    metadata: {
      brand,
      // Full cart snapshot so the webhook can create the Printful order
      // without re-querying anything — keeps the two integrations decoupled.
      cart: JSON.stringify(
        items.map((i) => ({ variantId: i.variantId, quantity: i.quantity }))
      ),
    },
  });
}
