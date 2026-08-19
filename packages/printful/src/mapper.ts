import type { BrandId, Product, ProductVariant } from "@lis/commerce";
import type { PrintfulSyncProductDetail } from "./types";

/**
 * Translates a Printful sync product + variants into our own brand-agnostic
 * Product/ProductVariant shape (packages/commerce). This is the ONLY place
 * that should know about Printful's response format — everything downstream
 * (ui components, cart, brand apps) works with @lis/commerce types only.
 */
export function printfulToProduct(
  detail: PrintfulSyncProductDetail,
  brand: BrandId
): Product {
  const { sync_product, sync_variants } = detail;

  const variants: ProductVariant[] = sync_variants
    .filter((v) => v.synced && !v.is_ignored)
    .map((v) => ({
      id: String(v.id),
      providerVariantId: String(v.id),
      name: v.name,
      options: parseOptionsFromName(v.name, sync_product.name),
      price: {
        amount: Math.round(parseFloat(v.retail_price) * 100),
        currency: (v.currency as "USD") ?? "USD",
      },
      imageUrl: v.files.find((f) => f.type === "preview")?.preview_url ?? sync_product.thumbnail_url,
      inStock: true,
    }));

  return {
    id: String(sync_product.id),
    slug: slugify(sync_product.name),
    brand,
    name: sync_product.name,
    description: "",
    images: [sync_product.thumbnail_url, ...variants.map((v) => v.imageUrl)].filter(
      (img, i, arr) => arr.indexOf(img) === i
    ),
    variants,
    tags: [],
    publishedAt: new Date().toISOString(),
  };
}

/** Printful variant names are typically "<Product Name> - <Color> / <Size>". */
function parseOptionsFromName(variantName: string, productName: string): Record<string, string> {
  const suffix = variantName.replace(productName, "").replace(/^[\s-]+/, "");
  const [colorPart, sizePart] = suffix.split("/").map((s) => s.trim());
  const options: Record<string, string> = {};
  if (colorPart) options.color = colorPart;
  if (sizePart) options.size = sizePart;
  return options;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
