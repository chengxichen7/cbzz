import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { getCategory, getProduct, products } from "@/data/products";
import { AddToCart } from "@/components/AddToCart";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductGrid } from "@/components/ProductCard";
import { ProductViewer } from "@/components/ProductViewer";
import { Reveal } from "@/components/Reveal";
import { Stars } from "@/components/Stars";
import { formatMoney, toDecimalString } from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: product.shortDescription, images: product.images },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const url = `${site.url}/products/${product.slug}`;

  // Structured data so Google can show price, stock and rating in search results.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((src) => `${site.url}${src}`),
    sku: product.id,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: site.currency,
      price: toDecimalString(product.price),
      availability:
        product.variants && product.variants.every((v) => v.inStock === false)
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
    ...(product.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating.average,
        reviewCount: product.rating.count,
      },
    }),
  };

  const accordion = "flex cursor-pointer list-none items-center justify-between text-[11px] tracking-[0.2em] text-paper uppercase";

  return (
    <div className="container-page py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="mb-10 text-[11px] tracking-[0.15em] text-muted uppercase">
        <Link href="/shop" className="hover:text-gold">
          Shop
        </Link>
        {category && (
          <>
            {" / "}
            <Link href={`/collections/${category.slug}`} className="hover:text-gold">
              {category.name}
            </Link>
          </>
        )}
        {" / "}
        <span className="text-paper-2">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="space-y-4">
          {product.model ? (
            <div className="relative aspect-square border border-line bg-ink-2">
              <ProductViewer src={product.model} poster={product.images[0]} name={product.name} />
              <p className="pointer-events-none absolute bottom-4 left-4 text-[10px] tracking-[0.2em] text-muted uppercase">
                Drag to rotate · Scroll to zoom
              </p>
            </div>
          ) : null}
          <ProductGallery images={product.images} name={product.name} />
        </div>

        <div className="lg:py-6">
          {product.heritage && (
            <p className="eyebrow">
              <span lang="zh-CN" className="mr-3 text-base tracking-normal normal-case">
                {product.heritage.chineseName}
              </span>
              {product.heritage.origin}
            </p>
          )}
          <h1 className="display mt-5 text-4xl text-paper md:text-[3.4rem]">{product.name}</h1>
          {product.rating && (
            <div className="mt-4">
              <Stars rating={product.rating.average} count={product.rating.count} />
            </div>
          )}
          <p className="mt-6 text-lg leading-relaxed text-paper-2">{product.shortDescription}</p>

          <div className="mt-10">
            <AddToCart product={product} />
          </div>

          <ul className="mt-10 grid gap-4 border-y border-line py-6 text-sm sm:grid-cols-3">
            <li>
              <p className="text-paper">Free shipping</p>
              <p className="text-muted">on orders {formatMoney(site.shipping.freeThreshold)}+</p>
            </li>
            <li>
              <p className="text-paper">Ships in {site.shipping.processingDays}</p>
              <p className="text-muted">insured &amp; tracked</p>
            </li>
            <li>
              <p className="text-paper">{site.returnWindowDays}-day returns</p>
              <p className="text-muted">no questions asked</p>
            </li>
          </ul>

          <div className="divide-y divide-line">
            <details open className="group py-6">
              <summary className={accordion}>
                Description <span className="text-gold transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 leading-relaxed text-paper-2">{product.description}</p>
            </details>
            <details className="group py-6">
              <summary className={accordion}>
                Details <span className="text-gold transition group-open:rotate-45">+</span>
              </summary>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-paper-2">
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </details>
            <details className="group py-6">
              <summary className={accordion}>
                Shipping &amp; returns <span className="text-gold transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-paper-2">
                Orders ship in {site.shipping.processingDays} and arrive in {site.shipping.deliveryEstimate}. Returns
                accepted within {site.returnWindowDays} days.{" "}
                <Link href="/policies/shipping" className="text-gold underline-offset-4 hover:underline">
                  Learn more
                </Link>
              </p>
            </details>
          </div>
        </div>
      </div>

      {product.heritage && (
        <Reveal as="section" className="mt-28 border border-line bg-ink-2">
          <div className="grid gap-10 p-8 md:grid-cols-[auto_1fr] md:items-center md:p-16">
            <p
              lang="zh-CN"
              className="display text-6xl leading-none text-gold md:max-w-[7em] md:text-7xl"
              aria-hidden
            >
              {product.heritage.chineseName.replace(/（.*）/, "")}
            </p>
            <div>
              <p className="eyebrow">The craft</p>
              <h2 className="display mt-3 text-4xl text-paper">
                {product.heritage.pinyin}{" "}
                <span lang="zh-CN" className="sr-only">
                  {product.heritage.chineseName}
                </span>
              </h2>
              <p className="mt-2 text-sm text-muted">
                {product.heritage.origin} · {product.heritage.listing}
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-2">{product.heritage.story}</p>
            </div>
          </div>
        </Reveal>
      )}

      {related.length > 0 && (
        <section className="mt-28">
          <Reveal className="mb-12">
            <p className="eyebrow">You may also like</p>
          </Reveal>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
