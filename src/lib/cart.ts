"use client";

import { useSyncExternalStore } from "react";
import type { CartItemInput } from "@/lib/pricing";

/**
 * Tiny cart store persisted in localStorage. No backend needed —
 * prices are recalculated on the server at checkout.
 */
export type CartItem = CartItemInput & { key: string };

const STORAGE_KEY = "hp-cart-v1";
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (Array.isArray(parsed)) items = parsed;
  } catch {
    items = EMPTY;
  }
}

function emit(next: CartItem[]) {
  items = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    loaded = false;
    load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const keyOf = (productId: string, variantId?: string) => `${productId}:${variantId ?? ""}`;

export const cart = {
  add(productId: string, variantId: string | undefined, quantity = 1) {
    load();
    const key = keyOf(productId, variantId);
    const existing = items.find((i) => i.key === key);
    emit(
      existing
        ? items.map((i) => (i.key === key ? { ...i, quantity: Math.min(20, i.quantity + quantity) } : i))
        : [...items, { key, productId, variantId, quantity }],
    );
  },
  setQuantity(key: string, quantity: number) {
    load();
    emit(
      quantity <= 0
        ? items.filter((i) => i.key !== key)
        : items.map((i) => (i.key === key ? { ...i, quantity: Math.min(20, quantity) } : i)),
    );
  },
  remove(key: string) {
    load();
    emit(items.filter((i) => i.key !== key));
  },
  clear() {
    emit(EMPTY);
  },
};

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return items;
    },
    () => EMPTY,
  );
}

export function useCartCount() {
  return useCart().reduce((n, i) => n + i.quantity, 0);
}
