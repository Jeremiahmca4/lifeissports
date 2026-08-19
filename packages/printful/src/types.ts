/**
 * Minimal typed slices of the Printful API (v1 REST). Not exhaustive — extend
 * as we use more of the API surface. See https://developers.printful.com/docs/
 *
 * Printful is fulfillment infrastructure only. Nothing in this file, or in
 * this package, should ever be imported by client-side/browser code — see
 * the runtime guard in client.ts.
 */

export type PrintfulSyncVariant = {
  id: number;
  external_id: string;
  sync_product_id: number;
  name: string;
  synced: boolean;
  variant_id: number;
  retail_price: string;
  currency: string;
  is_ignored: boolean;
  files: { type: string; preview_url: string }[];
};

export type PrintfulSyncProduct = {
  id: number;
  external_id: string;
  name: string;
  variants: number;
  synced: number;
  thumbnail_url: string;
};

export type PrintfulSyncProductDetail = {
  sync_product: PrintfulSyncProduct;
  sync_variants: PrintfulSyncVariant[];
};

export type PrintfulAddress = {
  name: string;
  address1: string;
  address2?: string;
  city: string;
  state_code: string;
  country_code: string;
  zip: string;
  email: string;
  phone?: string;
};

export type PrintfulOrderItem = {
  sync_variant_id: number;
  quantity: number;
  retail_price?: string;
};

export type PrintfulCreateOrderPayload = {
  external_id: string;
  recipient: PrintfulAddress;
  items: PrintfulOrderItem[];
  /** false = draft (review before charging Printful), true = submit immediately for fulfillment. */
  confirm: boolean;
};

export type PrintfulOrder = {
  id: number;
  external_id: string;
  status: string;
  shipping: string;
  costs: {
    subtotal: string;
    shipping: string;
    tax: string;
    total: string;
    currency: string;
  };
};

export type PrintfulWebhookEvent = {
  type:
    | "package_shipped"
    | "package_returned"
    | "order_created"
    | "order_updated"
    | "order_failed"
    | "order_canceled"
    | "product_synced"
    | string;
  created: number;
  retries: number;
  store: number;
  data: Record<string, unknown>;
};
