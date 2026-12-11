import type { Metadata } from "next";
import { site } from "@/config/site";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about shipping, returns and payments.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    q: "Are your products really handmade?",
    a: "Yes. Every piece is made by hand by artisans practicing a traditional craft, so expect small variations in color, glaze and pattern. That's what makes each one unique.",
  },
  {
    q: "What is intangible cultural heritage?",
    a: "It's how UNESCO and the Chinese government recognize living traditions, such as skills, crafts and customs, that communities pass down through generations. Each product page tells you about its craft and where it comes from.",
  },
  {
    q: "How are fragile items packed?",
    a: "Porcelain, ceramics and framed pieces are wrapped and double-boxed. If anything arrives broken, email us a photo within 7 days and we'll send a replacement or a full refund.",
  },
  {
    q: "How long does shipping take?",
    a: `Orders are processed in ${site.shipping.processingDays} and typically arrive in ${site.shipping.deliveryEstimate}. You'll receive a tracking link by email once your order ships.`,
  },
  {
    q: "How much does shipping cost?",
    a: `Shipping is free on orders over ${formatMoney(site.shipping.freeThreshold)}. Below that, standard shipping is a flat ${formatMoney(site.shipping.flatRate)}.`,
  },
  {
    q: "Which countries do you ship to?",
    a: "We currently ship to the US, Canada, the UK, Australia, New Zealand and most of the EU and Nordics.",
  },
  {
    q: "Will I have to pay customs or import duties?",
    a: "Depending on your country, your order may be subject to import duties or taxes, which are the responsibility of the recipient.",
  },
  {
    q: "What is your return policy?",
    a: `If you're not completely happy, you can return unused items within ${site.returnWindowDays} days of delivery for a full refund. See our Returns & Refunds policy for details.`,
  },
  {
    q: "Which payment methods do you accept?",
    a: "We accept Visa, Mastercard, American Express, Apple Pay, Google Pay and PayPal. All payments are processed securely — we never see or store your card details.",
  },
  {
    q: "Can I change or cancel my order?",
    a: `Email ${site.supportEmail} as soon as possible. If your order hasn't shipped yet, we'll be happy to help.`,
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="container-page max-w-3xl py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <h1 className="font-serif text-4xl font-semibold md:text-5xl">Frequently asked questions</h1>
      <div className="mt-10 divide-y divide-stone/70 border-y border-stone/70">
        {faqs.map((f) => (
          <details key={f.q} className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
              {f.q}
              <span className="text-2xl transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
