import type { MetadataRoute } from "next";
import { sportsBrand } from "@/lib/brand.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `https://${sportsBrand.domain}`, changeFrequency: "weekly", priority: 1 }];
}
