import Stripe from "stripe";

/**
 * Brand -> Stripe client factory. Each brand can either share one Stripe
 * account (simplest — recommended to start) or use its own Stripe account
 * later if the business ever wants separate payouts/statements per brand.
 * Either way, the secret key is read per-brand via env var so switching is a
 * config change, not a code change.
 */
const clientCache = new Map<string, Stripe>();

export function getStripeClientForBrand(brandEnvPrefix: string): Stripe {
  const secretKey = process.env[`${brandEnvPrefix}_STRIPE_SECRET_KEY`];
  if (!secretKey) {
    throw new Error(
      `[@lis/stripe] Missing env var ${brandEnvPrefix}_STRIPE_SECRET_KEY for this brand.`
    );
  }

  const cached = clientCache.get(secretKey);
  if (cached) return cached;

  const client = new Stripe(secretKey, {
    apiVersion: "2025-02-24.acacia",
    appInfo: { name: "life-is-sports" },
  });
  clientCache.set(secretKey, client);
  return client;
}
