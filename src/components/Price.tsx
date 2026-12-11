import { formatMoney } from "@/lib/format";

export function Price({ price, compareAt, className = "" }: { price: number; compareAt?: number; className?: string }) {
  const onSale = compareAt && compareAt > price;
  return (
    <span className={`inline-flex items-baseline gap-2 tabular-nums ${className}`}>
      <span className={onSale ? "text-cinnabar" : undefined}>{formatMoney(price)}</span>
      {onSale && (
        <span className="text-[0.85em] text-muted line-through">
          <span className="sr-only">Was </span>
          {formatMoney(compareAt)}
        </span>
      )}
    </span>
  );
}
