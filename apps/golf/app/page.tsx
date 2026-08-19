import Link from "next/link";
import { Container, Button, ProductCard } from "@lis/ui";
import { golfBrand } from "@/lib/brand.config";
import { getAllProducts } from "@/lib/products";

export default async function HomePage() {
  const products = await safeGetProducts();

  return (
    <main>
      <section className="border-b border-brand-border bg-brand-secondary">
        <Container className="flex flex-col items-start gap-6 py-24 sm:py-32">
          <h1 className="max-w-2xl font-display text-4xl leading-tight text-brand-secondary-foreground sm:text-6xl">
            {golfBrand.tagline}
          </h1>
          <p className="max-w-xl font-body text-base text-brand-secondary-foreground/80">
            Life Is Golf is apparel and gear for people who don't just play the game — golf is part
            of who they are. Designed for the course, worn everywhere else.
          </p>
          <Button as="a" href="/products" size="lg">
            Shop the Collection
          </Button>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl text-brand-foreground">Featured</h2>
            <Link href="/products" className="font-body text-sm text-brand-muted-foreground hover:text-brand-foreground">
              View all
            </Link>
          </div>

          {products.length === 0 ? (
            <EmptyProductsNotice />
          ) : (
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {products.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} LinkComponent={Link} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}

async function safeGetProducts() {
  try {
    return await getAllProducts();
  } catch {
    // Printful isn't connected yet in this environment — render an empty
    // shop instead of crashing the page. See EmptyProductsNotice below.
    return [];
  }
}

function EmptyProductsNotice() {
  return (
    <div className="rounded-brand border border-dashed border-brand-border bg-brand-muted p-10 text-center">
      <p className="font-body text-sm text-brand-muted-foreground">
        No products yet — connect this brand's Printful store (set{" "}
        <code className="rounded bg-brand-background px-1 py-0.5">GOLF_PRINTFUL_API_KEY</code> in{" "}
        <code className="rounded bg-brand-background px-1 py-0.5">.env.local</code>) to see the live
        catalog here.
      </p>
    </div>
  );
}
