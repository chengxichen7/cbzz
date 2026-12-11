import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: `Why we started ${site.name} and how we make our products.`,
  alternates: { canonical: "/about" },
};

// Placeholder brand story — rewrite in your own words.
export default function AboutPage() {
  return (
    <>
      <section className="container-page py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Our story</p>
        <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-semibold md:text-6xl">
          We believe the things you use every day should be made well.
        </h1>
      </section>
      <div className="container-page">
        <div className="relative aspect-[16/7] overflow-hidden rounded-3xl bg-sand">
          <Image src="/images/about.svg" alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>
      <section className="container-page grid gap-12 py-20 md:grid-cols-3">
        {[
          {
            title: "Thoughtful materials",
            body: "Linen, stoneware, full-grain leather, solid wood. We choose materials that age gracefully and can be repaired, not replaced.",
          },
          {
            title: "Small workshops",
            body: "We partner with family-run makers who share our obsession with detail, and we visit every one of them.",
          },
          {
            title: "Direct to you",
            body: "Selling online, without wholesalers or stores, lets us put more into the product and less into the markup.",
          },
        ].map((b) => (
          <div key={b.title}>
            <h2 className="font-serif text-2xl font-semibold">{b.title}</h2>
            <p className="mt-3 leading-relaxed text-muted">{b.body}</p>
          </div>
        ))}
      </section>
      <section className="container-page text-center">
        <Link href="/shop" className="btn btn-primary">
          Explore the collection
        </Link>
      </section>
    </>
  );
}
