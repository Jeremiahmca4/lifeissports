import type { MetadataRoute } from "next";
import { golfBrand } from "@/lib/brand.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${golfBrand.domain}/sitemap.xml`,
  };
}
