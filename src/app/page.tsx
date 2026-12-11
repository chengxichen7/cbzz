import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { categories, products } from "@/data/products";
import { ProductGrid } from "@/components/ProductCard";
import { Hero3D } from "@/components/Hero3D";
import { Reveal } from "@/components/Reveal";
import { formatMoney } from "@/lib/format";

const valueProps = [
  { title: "Handmade by heritage artisans", body: "Every piece comes from a workshop practicing a recognized intangible cultural heritage craft." },
  { title: `Free shipping over ${formatMoney(site.shipping.freeThreshold)}`, body: `Insured, tracked delivery in ${site.shipping.deliveryEstimate}.` },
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
      <section className="hero-glow relative isolate overflow-hidden border-b border-line">
        <div className="container-page grid min-h-[calc(100svh-7rem)] items-center gap-10 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-0">
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow">Intangible Cultural Heritage of China</p>
            <h1 className="display mt-6 text-[clamp(3rem,7vw,6.5rem)] text-paper">
              Living traditions,
              <br />
              <span className="italic text-gold-2">made by hand.</span>
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-paper-2 md:text-lg">{site.description}</p>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link href="/shop" className="btn btn-primary">
                Shop the collection
              </Link>
              <Link href="/about" className="btn btn-outline">
                Meet the artisans
              </Link>
            </div>
            <p className="mt-14 hidden items-center gap-3 text-[11px] tracking-[0.2em] text-muted uppercase lg:flex">
              <span className="h-px w-10 bg-gold/60" />
              Longquan celadon · Drag to explore
            </p>
          </div>
          <div className="relative h-[46vh] min-h-[320px] lg:h-[calc(100svh-7rem)]">
            <Hero3D />
            <p
              lang="zh-CN"
              aria-hidden
              className="display pointer-events-none absolute -right-2 top-1/2 -z-10 -translate-y-1/2 select-none text-[clamp(5rem,12vw,11rem)] leading-none text-paper/[0.045] [writing-mode:vertical-rl]"
            >
              非遗之美
            </p>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-b border-line">
        <div className="container-page grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {valueProps.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="display text-xl text-paper">{v.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-page mt-28">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Featured pieces</p>
            <h2 className="display mt-4 text-4xl text-paper md:text-5xl">Crafts passed down for generations</h2>
          </div>
          <Link href="/shop" className="text-[11px] tracking-[0.2em] text-gold uppercase hover:text-gold-2">
            View all →
          </Link>
        </Reveal>
        <ProductGrid products={featured} />
      </section>

      {/* Categories */}
      <section className="container-page mt-32">
        <Reveal className="mb-14">
          <p className="eyebrow">Shop by craft</p>
          <h2 className="display mt-4 text-4xl text-paper md:text-5xl">Four traditions, one standard</h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const first = products.find((p) => p.category === c.slug);
            return (
              <Reveal key={c.slug} delay={i * 0.08}>
                <Link
                  href={`/collections/${c.slug}`}
                  className="card group relative flex aspect-[3/4] items-end overflow-hidden border border-line bg-ink-2 p-6"
                >
                  {first && (
                    <Image
                      src={first.images[0]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <div className="relative">
                    <p lang="zh-CN" className="display text-2xl text-gold">
                      {c.chineseName}
                    </p>
                    <p className="display mt-1 text-2xl text-paper">{c.name}</p>
                    <p className="mt-2 text-sm text-paper-2">{c.description}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Promise */}
      <section className="container-page mt-32">
        <Reveal>
          <div className="grid items-center overflow-hidden border border-line bg-ink-2 md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[480px]">
              <Image src="/images/about.svg" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-8 md:p-16">
              <p className="eyebrow">Our promise</p>
              <h2 className="display mt-4 text-4xl text-paper md:text-5xl">Keeping old crafts alive.</h2>
              <p className="mt-6 leading-relaxed text-paper-2">
                Many heritage crafts have fewer young apprentices every year. We buy directly from family workshops
                and master artisans in China and pay them fairly, so they can keep their craft going.
              </p>
              <Link href="/about" className="btn btn-outline mt-10">
                Meet the artisans
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Testimonials */}
      <section className="container-page mt-32">
        <Reveal className="mb-14 text-center">
          <p className="eyebrow">From our customers</p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} as="figure" delay={i * 0.1} className="border border-line bg-ink-2 p-8">
              <p className="text-sm tracking-[0.3em] text-gold" aria-hidden>
                ★★★★★
              </p>
              <blockquote className="display mt-5 text-2xl leading-snug text-paper">“{t.quote}”</blockquote>
              <figcaption className="mt-6 text-xs tracking-[0.15em] text-muted uppercase">
                {t.name} · {t.place}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
