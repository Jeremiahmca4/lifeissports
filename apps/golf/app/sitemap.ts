import type { MetadataRoute } from "next";
import { buildSitemap } from "@lis/seo";
import { golfBrand } from "@/lib/brand.config";
import { getAllProducts } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts().catch(() => []);
  return buildSitemap(`https://${golfBrand.domain}`, products);
}
