import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ClearCart } from "@/components/ClearCart";
import { getStripe } from "@/lib/stripe";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Thank you for your order",
  robots: { index: false },
};

export default function SuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  return (
    <div className="container-page max-w-2xl py-24 text-center">
      <ClearCart />
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand text-2xl text-white">
        ✓
      </div>
      <h1 className="mt-8 font-serif text-4xl font-semibold">Thank you for your order!</h1>
      <Suspense fallback={<p className="mt-4 text-muted">Confirming your payment…</p>}>
        <OrderDetails searchParams={searchParams} />
      </Suspense>
      <p className="mt-4 text-muted">
        Orders ship within {site.shipping.processingDays}. You&apos;ll get a tracking number as soon as your package is
        on its way. Questions? Email{" "}
        <a href={`mailto:${site.supportEmail}`} className="underline">
          {site.supportEmail}
        </a>
        .
      </p>
      <Link href="/shop" className="btn btn-primary mt-10">
        Continue shopping
      </Link>
    </div>
  );
}

async function OrderDetails({ searchParams }: { searchParams: PageProps<"/checkout/success">["searchParams"] }) {
  const params = await searchParams;
  const sessionId = typeof params.session_id === "string" ? params.session_id : undefined;
  const paypalOrder = typeof params.order === "string" ? params.order : undefined;

  let email: string | null | undefined;
  let reference = paypalOrder;
  if (sessionId) {
    const stripe = getStripe();
    const session = await stripe?.checkout.sessions.retrieve(sessionId).catch(() => null);
    email = session?.customer_details?.email;
    reference = session ? session.id.slice(-10).toUpperCase() : undefined;
  }

  return (
    <p className="mt-4 text-muted">
      {email ? (
        <>
          A confirmation has been sent to <strong className="text-ink">{email}</strong>.
        </>
      ) : (
        "A confirmation email is on its way."
      )}
      {reference && (
        <>
          <br />
          Order reference: <strong className="text-ink">{reference}</strong>
        </>
      )}
    </p>
  );
}
