"use client";

import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { site } from "@/config/site";
import type { CartItemInput } from "@/lib/pricing";

const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

export function PayPalCheckout({
  items,
  onError,
}: {
  items: CartItemInput[];
  onError: (message: string | null) => void;
}) {
  const router = useRouter();
  // PayPal keeps the first callbacks it receives, so read the latest cart via a ref.
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  if (!clientId) {
    return (
      <p className="rounded-xl bg-sand/70 px-4 py-3 text-center text-xs text-muted">
        PayPal will appear here once <code>NEXT_PUBLIC_PAYPAL_CLIENT_ID</code> is set.
      </p>
    );
  }

  return (
    <PayPalScriptProvider options={{ clientId, currency: site.currency, intent: "capture" }}>
      <PayPalButtons
        style={{ layout: "vertical", shape: "pill", label: "paypal", height: 48 }}
        fundingSource="paypal"
        createOrder={async () => {
          onError(null);
          const res = await fetch("/api/checkout/paypal/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items: itemsRef.current }),
          });
          const data = (await res.json()) as { id?: string; error?: string };
          if (!res.ok || !data.id) {
            onError(data.error ?? "Could not start PayPal checkout.");
            throw new Error(data.error);
          }
          return data.id;
        }}
        onApprove={async ({ orderID }) => {
          const res = await fetch("/api/checkout/paypal/capture", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId: orderID }),
          });
          const data = (await res.json()) as { id?: string; error?: string };
          if (!res.ok) {
            onError(data.error ?? "PayPal payment failed.");
            return;
          }
          router.push(`/checkout/success?provider=paypal&order=${encodeURIComponent(orderID)}`);
        }}
        onError={() => onError("PayPal ran into a problem. Please try again or pay by card.")}
      />
    </PayPalScriptProvider>
  );
}
