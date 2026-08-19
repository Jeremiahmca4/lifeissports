import "server-only";
import type { Product } from "@lis/commerce";
import { printfulToProduct } from "@lis/printful";
import { getPrintful } from "./printful";

/**
 * Fetches every product in this brand's Printful store and maps it into our
 * own Product type. Printful has no "list full product detail" endpoint, so
 * this does one list call + one detail call per product; Next's fetch cache
 * (see packages/printful client.ts `next.revalidate`) keeps this cheap.
 */
export async function getAllProducts(): Promise<Product[]> {
  const printful = getPrintful();
  const syncProducts = await printful.listSyncProducts();
  const details = await Promise.all(
    syncProducts.map((p) => printful.getSyncProduct(p.id))
  );
  return details.map((detail) => printfulToProduct(detail, "life-is-golf"));
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((p) => p.slug === slug);
}
