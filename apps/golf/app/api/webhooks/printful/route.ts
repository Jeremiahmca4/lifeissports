import { NextResponse } from "next/server";
import { parsePrintfulWebhookEvent, verifyPrintfulWebhookSecret } from "@lis/printful";

export const runtime = "nodejs";

/**
 * Printful order/shipping status updates land here (e.g. `package_shipped`).
 * Configure this route's URL + a shared secret in the Printful dashboard
 * (Settings > Stores > Webhooks), e.g.
 * https://lifeisgolf.com/api/webhooks/printful?secret=...
 *
 * This is a stub: log the event for now, wire up order-status persistence /
 * "shipped" customer emails once there's a database for orders.
 */
export async function POST(request: Request) {
  const url = new URL(request.url);
  const secret = url.searchParams.get("secret");
  const expected = process.env.GOLF_PRINTFUL_WEBHOOK_SECRET ?? "";

  if (!verifyPrintfulWebhookSecret(secret, expected)) {
    return NextResponse.json({ error: "Invalid webhook secret." }, { status: 401 });
  }

  const body = await request.json();
  const event = parsePrintfulWebhookEvent(body);

  // eslint-disable-next-line no-console
  console.log(`[printful webhook] ${event.type}`, event.data);

  return NextResponse.json({ received: true });
}
