"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { getVariantPrice } from "@/data/products";
import { cart } from "@/lib/cart";
import { Price } from "@/components/Price";

export function AddToCart({ product }: { product: Product }) {
  const firstAvailable = product.variants?.find((v) => v.inStock !== false);
  const [variantId, setVariantId] = useState(firstAvailable?.id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = product.variants?.find((v) => v.id === variantId);
  const soldOut = product.variants ? !variant || variant.inStock === false : false;
  const price = getVariantPrice(product, variantId);

  function add() {
    cart.add(product.id, variantId, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 4000);
  }

  return (
    <div className="space-y-6">
      <Price
        price={price}
        compareAt={variant?.price ? undefined : product.compareAtPrice}
        className="text-2xl font-semibold"
      />

      {product.variants && (
        <fieldset>
          <legend className="mb-3 text-sm font-medium">
            Option: <span className="text-muted">{variant?.name}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => {
              const disabled = v.inStock === false;
              return (
                <button
                  key={v.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => setVariantId(v.id)}
                  aria-pressed={v.id === variantId}
                  className={`rounded-none border px-4 py-2 text-sm transition ${
                    v.id === variantId ? "border-paper bg-paper text-ink" : "border-line bg-ink-2 hover:border-gold"
                  } ${disabled ? "cursor-not-allowed line-through opacity-40" : ""}`}
                >
                  {v.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="flex gap-3">
        <div className="flex items-center rounded-none border border-line bg-ink-2">
          <button
            type="button"
            className="h-12 w-11 text-lg"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center tabular-nums" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            className="h-12 w-11 text-lg"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button type="button" onClick={add} disabled={soldOut} className="btn btn-primary flex-1">
          {soldOut ? "Sold out" : "Add to cart"}
        </button>
      </div>

      {added && (
        <div role="status" className="flex items-center justify-between rounded-none bg-gold/10 px-4 py-3 text-sm">
          <span>Added to your cart ✓</span>
          <Link href="/cart" className="font-semibold underline">
            View cart & checkout
          </Link>
        </div>
      )}
    </div>
  );
}
