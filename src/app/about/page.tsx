import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Artisans",
  description: `How ${site.name} works with heritage artisans across China.`,
  alternates: { canonical: "/about" },
};

// Placeholder brand story — rewrite in your own words.
export default function AboutPage() {
  return (
    <>
      <section className="container-page py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Our artisans</p>
        <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-semibold md:text-6xl">
          Every piece carries centuries of skill, and the hands that keep it alive.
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
            title: "Living heritage",
            body: "We only carry crafts recognized as intangible cultural heritage, from Suzhou embroidery to Longquan celadon, each with a story worth telling.",
          },
          {
            title: "Direct from the workshop",
            body: "We visit and buy directly from the family workshops and artisans who make each piece, with no middlemen in between.",
          },
          {
            title: "Fair to the makers",
            body: "We pay fair prices up front, so masters can afford to take on apprentices and keep the craft going.",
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
