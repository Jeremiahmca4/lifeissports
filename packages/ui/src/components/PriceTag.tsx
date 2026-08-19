import { formatMoney, type Money } from "@lis/commerce";
import { clsx } from "clsx";

export function PriceTag({ price, className }: { price: Money; className?: string }) {
  return <span className={clsx("font-body tabular-nums", className)}>{formatMoney(price)}</span>;
}
