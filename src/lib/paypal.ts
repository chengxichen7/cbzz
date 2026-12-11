import "server-only";
import { site } from "@/config/site";
import { toDecimalString } from "@/lib/format";
import type { Order } from "@/lib/pricing";

/**
 * Minimal PayPal Orders v2 REST client (no SDK needed).
 * Docs: https://developer.paypal.com/docs/api/orders/v2/
 */
function baseUrl() {
  return process.env.PAYPAL_ENV === "live"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";
}

export function paypalConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
}

async function accessToken() {
  const id = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) throw new Error("PayPal is not configured.");

  const res = await fetch(`${baseUrl()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`PayPal auth failed (${res.status})`);
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

async function paypalFetch(path: string, init: RequestInit) {
  const token = await accessToken();
  const res = await fetch(`${baseUrl()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error("PayPal API error", res.status, JSON.stringify(data));
    throw new Error(`PayPal request failed (${res.status})`);
  }
  return data;
}

export async function createPayPalOrder(order: Order) {
  const currency = site.currency;
  const body = {
    intent: "CAPTURE",
    purchase_units: [
      {
        description: `${site.name} order`,
        amount: {
          currency_code: currency,
          value: toDecimalString(order.total),
          breakdown: {
            item_total: { currency_code: currency, value: toDecimalString(order.subtotal) },
            shipping: { currency_code: currency, value: toDecimalString(order.shipping) },
          },
        },
        items: order.lines.map((l) => ({
          name: (l.variantName ? `${l.product.name} - ${l.variantName}` : l.product.name).slice(0, 127),
          sku: [l.product.id, l.variantId].filter(Boolean).join("-"),
          quantity: String(l.quantity),
          unit_amount: { currency_code: currency, value: toDecimalString(l.unitPrice) },
          category: "PHYSICAL_GOODS",
        })),
      },
    ],
    payment_source: {
      paypal: {
        experience_context: {
          brand_name: site.name,
          shipping_preference: "GET_FROM_FILE",
          user_action: "PAY_NOW",
        },
      },
    },
  };
  return (await paypalFetch("/v2/checkout/orders", {
    method: "POST",
    body: JSON.stringify(body),
  })) as { id: string; status: string };
}

export async function capturePayPalOrder(orderId: string) {
  return (await paypalFetch(`/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: "POST",
  })) as {
    id: string;
    status: string;
    payer?: { email_address?: string; name?: { given_name?: string } };
  };
}
