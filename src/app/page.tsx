import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { categories, products } from "@/data/products";
import { ProductGrid } from "@/components/ProductCard";
import { formatMoney } from "@/lib/format";

const valueProps = [
  { title: "Handmade by heritage artisans", body: "Every piece comes from a workshop practicing a recognized intangible cultural heritage craft." },
  { title: `Free shipping over ${formatMoney(site.shipping.freeThreshold)}`, body: `Tracked delivery in ${site.shipping.deliveryEstimate}.` },
  { title: `${site.returnWindowDays}-day returns`, body: "Not in love? Send it back for a full refund — no questions asked." },
];

// Placeholder testimonials — FAKE. Replace with real customer reviews or delete before launch.
const testimonials = [
  { quote: "The embroidery is so fine it looks like a painting until you get close. It's the centerpiece of our living room.", name: "Sarah K.", place: "Portland, OR" },
  { quote: "The celadon bowl glows in the morning light. It came beautifully wrapped, with a card about the kiln.", name: "James T.", place: "Manchester, UK" },
  { quote: "I bought paper-cuts as Lunar New Year gifts for the whole family. Everyone wanted to know the story behind them.", name: "Priya M.", place: "Toronto, CA" },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/hero.svg" alt="" fill priority className="-z-10 object-cover" sizes="100vw" />
        <div className="container-page py-28 md:py-40">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/70">Intangible Cultural Heritage of China</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-semibold md:text-7xl">
              Living traditions, made by hand.
            </h1>
            <p className="mt-6 text-lg text-ink/80">{site.description}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary">
                Shop the collection
              </Link>
              <Link href="/about" className="btn btn-outline">
                Meet the artisans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-b border-stone/60 bg-white">
        <div className="container-page grid gap-8 py-10 md:grid-cols-3">
          {valueProps.map((v) => (
            <div key={v.title}>
              <p className="font-semibold">{v.title}</p>
              <p className="mt-1 text-sm text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-page mt-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">Featured pieces</h2>
            <p className="mt-2 text-muted">Crafts passed down for generations, from Suzhou silk to Longquan celadon.</p>
          </div>
          <Link href="/shop" className="hidden text-sm font-semibold underline sm:block">
            Shop all
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      {/* Categories */}
      <section className="container-page mt-24">
        <h2 className="mb-10 font-serif text-3xl font-semibold md:text-4xl">Shop by craft</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const cover = products.find((p) => p.category === c.slug)?.images[0];
            return (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-3xl bg-sand p-6"
              >
                {cover && (
                  <Image src={cover} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                )}
                <div className="relative rounded-2xl bg-white/90 px-5 py-4 backdrop-blur">
                  <p className="font-serif text-2xl">{c.name}</p>
                  <p className="text-sm text-muted">{c.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Story */}
      <section className="container-page mt-24">
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-brand text-white md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[420px]">
            <Image src="/images/about.svg" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-8 md:p-14">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Our promise</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">Keeping old crafts alive.</h2>
            <p className="mt-5 text-white/80">
              Many heritage crafts have fewer young apprentices every year. We buy directly from family workshops
              and master artisans in China and pay them fairly, so they can keep their craft going.
            </p>
            <Link href="/about" className="btn mt-8 bg-white text-ink hover:bg-cream">
              Meet the artisans
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page mt-24">
        <h2 className="mb-10 text-center font-serif text-3xl font-semibold md:text-4xl">From our customers</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-3xl bg-white p-8 ring-1 ring-stone/60">
              <p className="text-accent" aria-hidden>
                ★★★★★
              </p>
              <blockquote className="mt-4 font-serif text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-5 text-sm text-muted">
                {t.name} · {t.place}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
