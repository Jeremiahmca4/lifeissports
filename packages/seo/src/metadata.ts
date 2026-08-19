import type { Metadata } from "next";
import type { Product } from "@lis/commerce";

export type SiteInfo = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  twitterHandle?: string;
};

/** Base <head> metadata every brand page should start from, then override per-page. */
export function buildBaseMetadata(site: SiteInfo): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} — ${site.tagline}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    openGraph: {
      type: "website",
      url: site.url,
      siteName: site.name,
      title: `${site.name} — ${site.tagline}`,
      description: site.description,
      images: [{ url: site.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      site: site.twitterHandle,
      title: `${site.name} — ${site.tagline}`,
      description: site.description,
      images: [site.ogImage],
    },
    icons: { icon: "/favicon.ico" },
  };
}

export function buildProductMetadata(site: SiteInfo, product: Product): Metadata {
  const price = product.variants[0]?.price;
  return {
    title: product.name,
    description: product.description || `${product.name} — available now at ${site.name}.`,
    openGraph: {
      type: "website",
      url: `${site.url}/products/${product.slug}`,
      title: product.name,
      description: product.description,
      images: product.images.slice(0, 1).map((url) => ({ url })),
    },
    other: price ? { "product:price:currency": price.currency } : undefined,
  };
}
