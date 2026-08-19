import Link from "next/link";
import type { Metadata } from "next";
import { Container, ProductCard } from "@lis/ui";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
};

export default async function ProductsPage() {
  const products = await getAllProducts().catch(() => []);

  return (
    <main>
      <Container className="py-16">
        <h1 className="mb-10 font-display text-3xl text-brand-foreground">Shop All</h1>

        {products.length === 0 ? (
          <p className="font-body text-sm text-brand-muted-foreground">
            No products available yet. Once this brand's Printful store is connected, every synced
            product will appear here automatically.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} LinkComponent={Link} />
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
