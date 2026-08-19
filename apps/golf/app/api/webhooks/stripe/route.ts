import { NextResponse } from "next/server";
import { constructStripeEvent, type Stripe } from "@lis/stripe";
import { getPrintful } from "@/lib/printful";

export const runtime = "nodejs";

/**
 * On successful payment: place the matching order with Printful for
 * fulfillment. This is the seam between "we own checkout" (Stripe) and
 * "Printful manufactures + ships it" (Printful order creation).
 *
 * Configure this route's URL as a webhook endpoint in the Stripe Dashboard
 * for this brand, subscribed to `checkout.session.completed`.
 */
export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const payload = await request.text();

  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = constructStripeEvent("GOLF", payload, signature);
  } catch (err) {
    return NextResponse.json(
      { error: `Webhook signature verification failed: ${(err as Error).message}` },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const cart = JSON.parse(session.metadata?.cart ?? "[]") as {
      variantId: string;
      quantity: number;
    }[];
    const shipping = session.shipping_details ?? session.customer_details;

    if (shipping?.address && session.customer_details?.email) {
      await getPrintful().createOrder({
        external_id: session.id,
        confirm: true,
        recipient: {
          name: shipping.name ?? "",
          address1: shipping.address.line1 ?? "",
          address2: shipping.address.line2 ?? undefined,
          city: shipping.address.city ?? "",
          state_code: shipping.address.state ?? "",
          country_code: shipping.address.country ?? "US",
          zip: shipping.address.postal_code ?? "",
          email: session.customer_details.email,
        },
        items: cart.map((item) => ({
          sync_variant_id: Number(item.variantId),
          quantity: item.quantity,
        })),
      });
    }
  }

  return NextResponse.json({ received: true });
}
