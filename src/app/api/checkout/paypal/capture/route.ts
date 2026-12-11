import { capturePayPalOrder, paypalConfigured } from "@/lib/paypal";

export async function POST(request: Request) {
  if (!paypalConfigured()) {
    return Response.json({ error: "PayPal isn't set up yet." }, { status: 503 });
  }
  try {
    const { orderId } = (await request.json()) as { orderId?: unknown };
    if (typeof orderId !== "string" || !/^[A-Z0-9]{5,40}$/i.test(orderId)) {
      return Response.json({ error: "Invalid order id." }, { status: 400 });
    }
    const captured = await capturePayPalOrder(orderId);
    if (captured.status !== "COMPLETED") {
      return Response.json({ error: "Payment was not completed." }, { status: 402 });
    }
    // TODO(fulfillment): save the order / notify your warehouse here.
    console.log("PayPal order captured", captured.id, captured.payer?.email_address);
    return Response.json({ id: captured.id, status: captured.status });
  } catch (err) {
    console.error("PayPal capture error", err);
    return Response.json({ error: "Could not complete PayPal payment." }, { status: 500 });
  }
}
