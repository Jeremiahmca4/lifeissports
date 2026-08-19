import type Stripe from "stripe";
import { getStripeClientForBrand } from "./client";

/**
 * Verifies and parses a Stripe webhook request. Each brand has its own
 * webhook signing secret (Stripe gives you one per configured endpoint), so
 * pass the brand's env prefix in.
 */
export function constructStripeEvent(
  brandEnvPrefix: string,
  payload: string | Buffer,
  signature: string
): Stripe.Event {
  const stripe = getStripeClientForBrand(brandEnvPrefix);
  const webhookSecret = process.env[`${brandEnvPrefix}_STRIPE_WEBHOOK_SECRET`];
  if (!webhookSecret) {
    throw new Error(
      `[@lis/stripe] Missing env var ${brandEnvPrefix}_STRIPE_WEBHOOK_SECRET for this brand.`
    );
  }
  return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
}
