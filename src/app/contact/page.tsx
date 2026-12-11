import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with the ${site.name} team.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-page max-w-3xl py-16">
      <h1 className="font-serif text-4xl font-semibold md:text-5xl">We&apos;re here to help</h1>
      <p className="mt-4 text-lg text-muted">
        Our team answers every email within one business day (Mon–Fri). Many questions are already answered in our{" "}
        <Link href="/faq" className="underline">
          FAQ
        </Link>
        .
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <a
          href={`mailto:${site.supportEmail}`}
          className="rounded-3xl bg-white p-8 ring-1 ring-stone/60 transition hover:ring-ink"
        >
          <p className="font-semibold">Email us</p>
          <p className="mt-2 text-muted">{site.supportEmail}</p>
        </a>
        <Link href="/policies/returns" className="rounded-3xl bg-white p-8 ring-1 ring-stone/60 transition hover:ring-ink">
          <p className="font-semibold">Start a return</p>
          <p className="mt-2 text-muted">{site.returnWindowDays}-day hassle-free returns</p>
        </Link>
      </div>
      <p className="mt-10 text-sm text-muted">
        When contacting us about an order, please include your order reference and the email used at checkout.
      </p>
    </div>
  );
}
