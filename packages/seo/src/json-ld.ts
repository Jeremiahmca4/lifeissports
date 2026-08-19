import type { Product } from "@lis/commerce";
import type { SiteInfo } from "./metadata";

/** Organization/WebSite JSON-LD for a brand's homepage. */
export function organizationJsonLd(site: SiteInfo) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    logo: site.ogImage,
  };
}

/** Product JSON-LD for a PDP, driving rich results in search. */
export function productJsonLd(site: SiteInfo, product: Product) {
  const cheapest = [...product.variants].sort((a, b) => a.price.amount - b.price.amount)[0];
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: cheapest?.price.currency ?? "USD",
      lowPrice: cheapest ? cheapest.price.amount / 100 : undefined,
      offerCount: product.variants.length,
      url: `${site.url}/products/${product.slug}`,
      availability: product.variants.some((v) => v.inStock)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };
}
