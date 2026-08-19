import { getPrintfulClientForBrand } from "@lis/printful";

/**
 * Reads GOLF_PRINTFUL_API_KEY / GOLF_PRINTFUL_STORE_ID from env. Server-only.
 *
 * Deliberately a function, not a top-level constant — deferring the
 * "missing env var" throw to call time (instead of import time) is what
 * lets pages render an empty-catalog state during local dev/build before
 * this brand's Printful store is actually connected, instead of crashing
 * the whole build. See lib/products.ts, which every caller wraps in .catch().
 */
export function getPrintful() {
  return getPrintfulClientForBrand("GOLF");
}
