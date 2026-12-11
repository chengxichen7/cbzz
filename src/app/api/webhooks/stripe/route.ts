import { getStripe } from "@/lib/stripe";

/**
 * Stripe webhook — point your Stripe dashboard at /api/webhooks/stripe
 * and listen for `checkout.session.completed`.
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return new Response("Stripe webhook not configured", { status: 503 });

  const signature = request.headers.get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  let event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, secret);
  } catch (err) {
    console.error("Stripe webhook signature verification failed", err);
    return new Response("Invalid signature", { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      // TODO(fulfillment): save the order, send to your 3PL / dropshipping supplier,
      // or trigger a confirmation email. Stripe already emails a receipt if enabled.
      console.log("New Stripe order", session.id, session.customer_details?.email, session.amount_total);
      break;
    }
    default:
      break;
  }
  return Response.json({ received: true });
}
