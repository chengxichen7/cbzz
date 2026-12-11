import { site } from "@/config/site";
import { buildOrder, CartValidationError } from "@/lib/pricing";
import { getStripe } from "@/lib/stripe";
import type Stripe from "stripe";

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return Response.json(
      { error: "Card payments aren't set up yet. Add STRIPE_SECRET_KEY to your environment." },
      { status: 503 },
    );
  }

  try {
    const { items } = (await request.json()) as { items: unknown };
    const order = buildOrder(items);
    const origin = request.headers.get("origin") ?? site.url;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: order.lines.map((l) => ({
        quantity: l.quantity,
        price_data: {
          currency: site.currency.toLowerCase(),
          unit_amount: l.unitPrice,
          product_data: {
            name: l.product.name,
            description: l.variantName,
            images: l.product.images
              .filter((src) => !src.endsWith(".svg"))
              .slice(0, 1)
              .map((src) => new URL(src, origin).toString()),
            metadata: { productId: l.product.id, variantId: l.variantId ?? "" },
          },
        },
      })),
      shipping_address_collection: {
        allowed_countries: [
          ...site.shipping.countries,
        ] as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: order.shipping === 0 ? "Free standard shipping" : "Standard shipping",
            fixed_amount: { amount: order.shipping, currency: site.currency.toLowerCase() },
            delivery_estimate: {
              minimum: { unit: "business_day", value: 5 },
              maximum: { unit: "business_day", value: 10 },
            },
          },
        },
      ],
      phone_number_collection: { enabled: true },
      allow_promotion_codes: true,
      metadata: {
        cart: JSON.stringify(
          order.lines.map((l) => ({ id: l.product.id, v: l.variantId, q: l.quantity })),
        ).slice(0, 500),
      },
      success_url: `${origin}/checkout/success?provider=stripe&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });

    return Response.json({ url: session.url });
  } catch (err) {
    if (err instanceof CartValidationError) {
      return Response.json({ error: err.message }, { status: 400 });
    }
    console.error("Stripe checkout error", err);
    return Response.json({ error: "Could not start checkout. Please try again." }, { status: 500 });
  }
}
