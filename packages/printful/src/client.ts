import type {
  PrintfulCreateOrderPayload,
  PrintfulOrder,
  PrintfulSyncProduct,
  PrintfulSyncProductDetail,
} from "./types";

const PRINTFUL_API_BASE = "https://api.printful.com";

export type PrintfulClientConfig = {
  /** Printful API key (store-scoped private token, or OAuth token). One per brand. */
  apiKey: string;
  /** Only needed when the API key has access to multiple stores. */
  storeId?: string;
};

/**
 * Thin, typed wrapper around the Printful REST API.
 *
 * Server-only by design: Printful is our manufacturing/fulfillment backend,
 * never the customer-facing storefront. This client is meant to be called
 * from Next.js server components, route handlers, and server actions —
 * never from a "use client" component or exposed to the browser bundle.
 */
export class PrintfulClient {
  private readonly apiKey: string;
  private readonly storeId?: string;

  constructor(config: PrintfulClientConfig) {
    if (typeof window !== "undefined") {
      throw new Error(
        "[@lis/printful] PrintfulClient must never be instantiated in browser code. " +
          "Call it from a server component, route handler, or server action."
      );
    }
    if (!config.apiKey) {
      throw new Error("[@lis/printful] Missing Printful API key.");
    }
    this.apiKey = config.apiKey;
    this.storeId = config.storeId;
  }

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${PRINTFUL_API_BASE}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
        ...(this.storeId ? { "X-PF-Store-Id": this.storeId } : {}),
        ...init?.headers,
      },
      // Product catalog changes infrequently; brand apps can override per-call.
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(
        `[@lis/printful] Request failed: ${init?.method ?? "GET"} ${path} -> ${res.status} ${body}`
      );
    }

    const json = (await res.json()) as { result: T };
    return json.result;
  }

  listSyncProducts(): Promise<PrintfulSyncProduct[]> {
    return this.request<PrintfulSyncProduct[]>("/store/products");
  }

  getSyncProduct(id: number | string): Promise<PrintfulSyncProductDetail> {
    return this.request<PrintfulSyncProductDetail>(`/store/products/${id}`);
  }

  createOrder(payload: PrintfulCreateOrderPayload): Promise<PrintfulOrder> {
    return this.request<PrintfulOrder>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
      // Never cache mutations.
      cache: "no-store",
    });
  }

  getOrder(id: number | string): Promise<PrintfulOrder> {
    return this.request<PrintfulOrder>(`/orders/${id}`, { cache: "no-store" });
  }

  confirmOrder(id: number | string): Promise<PrintfulOrder> {
    return this.request<PrintfulOrder>(`/orders/${id}/confirm`, {
      method: "POST",
      cache: "no-store",
    });
  }

  estimateOrderCosts(payload: Omit<PrintfulCreateOrderPayload, "confirm">): Promise<PrintfulOrder> {
    return this.request<PrintfulOrder>("/orders/estimate-costs", {
      method: "POST",
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  }
}

/**
 * Brand -> Printful client factory. Each Life Is Sports brand has its own
 * Printful store (own products, own catalog), so each gets its own API key
 * read from a brand-specific env var. See each app's .env.example file.
 */
const clientCache = new Map<string, PrintfulClient>();

export function getPrintfulClientForBrand(brandEnvPrefix: string): PrintfulClient {
  const apiKey = process.env[`${brandEnvPrefix}_PRINTFUL_API_KEY`];
  const storeId = process.env[`${brandEnvPrefix}_PRINTFUL_STORE_ID`];

  if (!apiKey) {
    throw new Error(
      `[@lis/printful] Missing env var ${brandEnvPrefix}_PRINTFUL_API_KEY for this brand.`
    );
  }

  const cacheKey = `${brandEnvPrefix}:${apiKey}`;
  const cached = clientCache.get(cacheKey);
  if (cached) return cached;

  const client = new PrintfulClient({ apiKey, storeId });
  clientCache.set(cacheKey, client);
  return client;
}
