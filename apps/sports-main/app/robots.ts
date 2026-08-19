import type { MetadataRoute } from "next";
import { sportsBrand } from "@/lib/brand.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${sportsBrand.domain}/sitemap.xml`,
  };
}
