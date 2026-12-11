import { site } from "@/config/site";
import { getProductById, getVariantPrice, type Product } from "@/data/products";

export type CartItemInput = {
  productId: string;
  variantId?: string;
  quantity: number;
};

export type OrderLine = {
  product: Product;
  variantId?: string;
  variantName?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type Order = {
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
};

export const MAX_QTY_PER_LINE = 20;

export function shippingFor(subtotal: number) {
  if (subtotal === 0) return 0;
  return subtotal >= site.shipping.freeThreshold ? 0 : site.shipping.flatRate;
}

export class CartValidationError extends Error {}

/**
 * Rebuilds an order from untrusted cart input using the server-side catalog.
 * Never trust prices sent by the browser — only ids and quantities.
 */
export function buildOrder(input: unknown): Order {
  if (!Array.isArray(input) || input.length === 0) {
    throw new CartValidationError("Your cart is empty.");
  }
  if (input.length > 50) throw new CartValidationError("Too many items in cart.");

  const lines: OrderLine[] = input.map((raw) => {
    const item = raw as Partial<CartItemInput>;
    const product = typeof item.productId === "string" ? getProductById(item.productId) : undefined;
    if (!product) throw new CartValidationError("A product in your cart is no longer available.");

    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QTY_PER_LINE) {
      throw new CartValidationError(`Invalid quantity for ${product.name}.`);
    }

    let variantName: string | undefined;
    if (product.variants?.length) {
      const variant = product.variants.find((v) => v.id === item.variantId);
      if (!variant) throw new CartValidationError(`Please choose an option for ${product.name}.`);
      if (variant.inStock === false) {
        throw new CartValidationError(`${product.name} (${variant.name}) is sold out.`);
      }
      variantName = variant.name;
    }

    const unitPrice = getVariantPrice(product, item.variantId);
    return {
      product,
      variantId: product.variants?.length ? item.variantId : undefined,
      variantName,
      quantity,
      unitPrice,
      lineTotal: unitPrice * quantity,
    };
  });

  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const shipping = shippingFor(subtotal);
  return { lines, subtotal, shipping, total: subtotal + shipping };
}
