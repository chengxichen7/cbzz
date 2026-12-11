"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/config/site";
import { getProductById, getVariantPrice } from "@/data/products";
import { cart, useCart } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { shippingFor } from "@/lib/pricing";
import { PayPalCheckout } from "@/components/PayPalCheckout";

export function CartView() {
  const items = useCart();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Drop items whose product was removed from the catalog.
  const lines = items.flatMap((item) => {
    const product = getProductById(item.productId);
    if (!product) return [];
    const variant = product.variants?.find((v) => v.id === item.variantId);
    const unitPrice = getVariantPrice(product, item.variantId);
    return [{ item, product, variant, unitPrice, lineTotal: unitPrice * item.quantity }];
  });

  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;
  const remaining = site.shipping.freeThreshold - subtotal;
  const payload = lines.map(({ item }) => ({
    productId: item.productId,
    variantId: item.variantId,
    quantity: item.quantity,
  }));

  async function checkoutWithStripe() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/checkout/stripe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: payload }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout failed.");
      window.location.assign(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed.");
      setLoading(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="rounded-none bg-ink-2 px-6 py-20 text-center">
        <p className="display text-2xl">Your cart is empty</p>
        <p className="mt-2 text-muted">Find something you&apos;ll love.</p>
        <Link href="/shop" className="btn btn-primary mt-8">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <ul className="divide-y divide-line border-y border-line">
        {lines.map(({ item, product, variant, unitPrice, lineTotal }) => (
          <li key={item.key} className="flex gap-4 py-6">
            <Link href={`/products/${product.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-none bg-ink-2 sm:h-28 sm:w-28">
              <Image src={product.images[0]} alt={product.name} fill sizes="112px" className="object-cover" />
            </Link>
            <div className="flex flex-1 flex-col justify-between gap-2 sm:flex-row">
              <div>
                <Link href={`/products/${product.slug}`} className="font-medium hover:underline">
                  {product.name}
                </Link>
                {variant && <p className="text-sm text-muted">{variant.name}</p>}
                <p className="mt-1 text-sm text-muted">{formatMoney(unitPrice)}</p>
              </div>
              <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:justify-between">
                <div className="flex items-center rounded-none border border-line bg-ink-2 text-sm">
                  <button
                    type="button"
                    className="h-9 w-9"
                    onClick={() => cart.setQuantity(item.key, item.quantity - 1)}
                    aria-label={`Decrease quantity of ${product.name}`}
                  >
                    −
                  </button>
                  <span className="w-6 text-center tabular-nums">{item.quantity}</span>
                  <button
                    type="button"
                    className="h-9 w-9"
                    onClick={() => cart.setQuantity(item.key, item.quantity + 1)}
                    aria-label={`Increase quantity of ${product.name}`}
                  >
                    +
                  </button>
                </div>
                <p className="font-semibold tabular-nums">{formatMoney(lineTotal)}</p>
                <button
                  type="button"
                  onClick={() => cart.remove(item.key)}
                  className="text-xs text-muted underline hover:text-gold"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit space-y-5 rounded-none bg-ink-2 p-6  ring-1 ring-line lg:sticky lg:top-32">
        <div>
          {remaining > 0 ? (
            <p className="text-sm">
              You&apos;re <strong>{formatMoney(remaining)}</strong> away from free shipping.
            </p>
          ) : (
            <p className="text-sm font-medium text-gold">You&apos;ve unlocked free shipping!</p>
          )}
          <div className="mt-2 h-1.5 overflow-hidden rounded-none bg-ink-2">
            <div
              className="h-full rounded-none bg-gold transition-all"
              style={{ width: `${Math.min(100, (subtotal / site.shipping.freeThreshold) * 100)}%` }}
            />
          </div>
        </div>

        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd className="tabular-nums">{formatMoney(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Shipping</dt>
            <dd className="tabular-nums">{shipping === 0 ? "Free" : formatMoney(shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd className="tabular-nums">{formatMoney(total)}</dd>
          </div>
        </dl>
        <p className="text-xs text-muted">Taxes and duties, if any, are calculated at checkout.</p>

        <button type="button" onClick={checkoutWithStripe} disabled={loading} className="btn btn-primary w-full">
          {loading ? "Redirecting…" : "Checkout with card"}
        </button>
        <p className="-mt-2 text-center text-xs text-muted">Visa · Mastercard · Amex · Apple Pay · Google Pay</p>

        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="h-px flex-1 bg-stone" />
          or
          <span className="h-px flex-1 bg-stone" />
        </div>

        <PayPalCheckout items={payload} onError={setError} />

        {error && (
          <p role="alert" className="rounded-none border border-cinnabar/60 bg-cinnabar/10 px-4 py-3 text-sm text-paper">
            {error}
          </p>
        )}

        <ul className="space-y-1.5 border-t border-line pt-4 text-xs text-muted">
          <li>🔒 Secure, encrypted checkout</li>
          <li>↩︎ {site.returnWindowDays}-day hassle-free returns</li>
          <li>📦 Ships in {site.shipping.processingDays}</li>
        </ul>
      </aside>
    </div>
  );
}
