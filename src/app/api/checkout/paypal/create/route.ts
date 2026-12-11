import { createPayPalOrder, paypalConfigured } from "@/lib/paypal";
import { buildOrder, CartValidationError } from "@/lib/pricing";

export async function POST(request: Request) {
  if (!paypalConfigured()) {
    return Response.json({ error: "PayPal isn't set up yet." }, { status: 503 });
  }
  try {
    const { items } = (await request.json()) as { items: unknown };
    const order = buildOrder(items);
    const created = await createPayPalOrder(order);
    return Response.json({ id: created.id });
  } catch (err) {
    if (err instanceof CartValidationError) {
      return Response.json({ error: err.message }, { status: 400 });
    }
    console.error("PayPal create order error", err);
    return Response.json({ error: "Could not start PayPal checkout." }, { status: 500 });
  }
}
