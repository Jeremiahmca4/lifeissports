import type { Product } from "@lis/commerce";
import { PriceTag } from "./PriceTag";

/**
 * `LinkComponent` lets each app pass its framework's Link (Next's `next/link`)
 * without this package needing a direct dependency on Next's router.
 */
export function ProductCard({
  product,
  LinkComponent = "a",
}: {
  product: Product;
  LinkComponent?: any;
}) {
  const Link = LinkComponent;
  const cheapest = [...product.variants].sort((a, b) => a.price.amount - b.price.amount)[0];

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="aspect-square w-full overflow-hidden rounded-brand bg-brand-muted">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="font-body text-sm font-medium text-brand-foreground">{product.name}</h3>
        {cheapest ? <PriceTag price={cheapest.price} className="text-sm text-brand-muted-foreground" /> : null}
      </div>
    </Link>
  );
}
