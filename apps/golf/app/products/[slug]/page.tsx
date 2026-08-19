import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container, PriceTag, AddToCartButton } from "@lis/ui";
import { buildProductMetadata } from "@lis/seo";
import { productJsonLd } from "@lis/seo";
import { golfBrand } from "@/lib/brand.config";
import { getProductBySlug } from "@/lib/products";

type ProductPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => undefined);
  if (!product) return {};
  return buildProductMetadata(
    {
      name: golfBrand.name,
      tagline: golfBrand.tagline,
      description: golfBrand.tagline,
      url: `https://${golfBrand.domain}`,
      ogImage: `https://${golfBrand.domain}/og.png`,
    },
    product
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => undefined);
  if (!product) notFound();

  const defaultVariant = product.variants[0];
  const jsonLd = productJsonLd(
    {
      name: golfBrand.name,
      tagline: golfBrand.tagline,
      description: golfBrand.tagline,
      url: `https://${golfBrand.domain}`,
      ogImage: `https://${golfBrand.domain}/og.png`,
    },
    product
  );

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container className="grid gap-10 py-16 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-brand bg-brand-muted">
          {product.images[0] ? (
            <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
          ) : null}
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="font-display text-3xl text-brand-foreground">{product.name}</h1>
            {defaultVariant ? (
              <PriceTag price={defaultVariant.price} className="mt-2 block text-lg text-brand-foreground" />
            ) : null}
          </div>

          {product.description ? (
            <p className="font-body text-sm text-brand-muted-foreground">{product.description}</p>
          ) : null}

          {defaultVariant ? <AddToCartButton product={product} variant={defaultVariant} /> : null}
        </div>
      </Container>
    </main>
  );
}
