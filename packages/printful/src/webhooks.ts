import type { PrintfulWebhookEvent } from "./types";

/**
 * Printful webhooks aren't HMAC-signed like Stripe's — Printful instead lets
 * you set a shared secret as part of the callback URL (e.g.
 * /api/webhooks/printful?secret=...). This helper centralizes that check so
 * every brand's webhook route handler does it the same way.
 */
export function verifyPrintfulWebhookSecret(
  requestSecret: string | null,
  expectedSecret: string
): boolean {
  if (!requestSecret || !expectedSecret) return false;
  return requestSecret === expectedSecret;
}

export function parsePrintfulWebhookEvent(body: unknown): PrintfulWebhookEvent {
  if (
    typeof body !== "object" ||
    body === null ||
    !("type" in body) ||
    !("data" in body)
  ) {
    throw new Error("[@lis/printful] Malformed webhook payload.");
  }
  return body as PrintfulWebhookEvent;
}
