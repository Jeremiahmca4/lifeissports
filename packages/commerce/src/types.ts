/**
 * Brand-agnostic commerce domain types shared by every Life Is Sports storefront.
 *
 * These are OUR types, not Printful's. packages/printful is responsible for
 * translating Printful's API shapes into these types, so the rest of the
 * platform (ui components, cart, checkout, every brand app) never has to know
 * or care that Printful is the fulfillment provider. If we ever add or swap a
 * fulfillment partner, only packages/printful (or a new packages/<provider>)
 * changes.
 */

export type Money = {
  /** Integer minor units (cents) to avoid floating point errors. */
  amount: number;
  currency: "USD";
};

export type ProductVariant = {
  id: string;
  /** Provider-side identifier (e.g. Printful sync variant id) kept for order placement. */
  providerVariantId: string;
  name: string;
  /** e.g. { size: "L", color: "Black" } */
  options: Record<string, string>;
  price: Money;
  imageUrl: string;
  inStock: boolean;
};

export type Product = {
  id: string;
  slug: string;
  brand: BrandId;
  name: string;
  description: string;
  images: string[];
  variants: ProductVariant[];
  tags: string[];
  /** ISO date string, used for "new arrivals" sections. */
  publishedAt: string;
};

export type BrandId =
  | "life-is-hockey"
  | "life-is-golf"
  | "life-is-football"
  | "life-is-baseball"
  | "life-is-basketball";

export type CartItem = {
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  variantName: string;
  imageUrl: string;
  price: Money;
  quantity: number;
};

export type Address = {
  name: string;
  address1: string;
  address2?: string;
  city: string;
  stateCode: string;
  countryCode: string;
  zip: string;
  email: string;
  phone?: string;
};

export type Order = {
  id: string;
  brand: BrandId;
  items: CartItem[];
  subtotal: Money;
  shipping: Money;
  tax: Money;
  total: Money;
  shippingAddress: Address;
  stripePaymentIntentId: string;
  /** Set once we've successfully created the fulfillment order with Printful. */
  providerOrderId?: string;
  status: "pending" | "paid" | "fulfilling" | "shipped" | "cancelled";
  createdAt: string;
};
