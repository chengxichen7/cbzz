import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { getCategory, getProduct, products } from "@/data/products";
import { AddToCart } from "@/components/AddToCart";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductGrid } from "@/components/ProductCard";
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

  return (
    <div className="container-page py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
        <Link href="/shop" className="hover:text-ink">
          Shop
        </Link>
        {category && (
          <>
            {" / "}
            <Link href={`/collections/${category.slug}`} className="hover:text-ink">
              {category.name}
            </Link>
          </>
        )}
        {" / "}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div className="lg:py-4">
          {product.badge && (
            <span className="mb-4 inline-block rounded-full bg-sand px-3 py-1 text-xs font-semibold">
              {product.badge}
            </span>
          )}
          <h1 className="font-serif text-4xl font-semibold md:text-5xl">{product.name}</h1>
          {product.heritage && (
            <p className="mt-2 text-sm text-muted">
              <span lang="zh-CN" className="text-base text-accent">
                {product.heritage.chineseName}
              </span>{" "}
              · {product.heritage.origin}
            </p>
          )}
          {product.rating && (
            <div className="mt-3">
              <Stars rating={product.rating.average} count={product.rating.count} />
            </div>
          )}
          <p className="mt-5 text-lg text-muted">{product.shortDescription}</p>

          <div className="mt-8">
            <AddToCart product={product} />
          </div>

          <ul className="mt-8 grid gap-3 rounded-2xl bg-white p-5 text-sm ring-1 ring-stone/60 sm:grid-cols-3">
            <li>
              <p className="font-semibold">Free shipping</p>
              <p className="text-muted">on orders {formatMoney(site.shipping.freeThreshold)}+</p>
            </li>
            <li>
              <p className="font-semibold">Ships fast</p>
              <p className="text-muted">in {site.shipping.processingDays}</p>
            </li>
            <li>
              <p className="font-semibold">Easy returns</p>
              <p className="text-muted">within {site.returnWindowDays} days</p>
            </li>
          </ul>

          <div className="mt-10 divide-y divide-stone/70 border-y border-stone/70">
            <details open className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Description <span className="transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{product.description}</p>
            </details>
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Details <span className="transition group-open:rotate-45">+</span>
              </summary>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </details>
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                Shipping & returns <span className="transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted">
                Orders ship in {site.shipping.processingDays} and arrive in {site.shipping.deliveryEstimate}.
                Returns accepted within {site.returnWindowDays} days.{" "}
                <Link href="/policies/shipping" className="underline">
                  Learn more
                </Link>
              </p>
            </details>
          </div>
        </div>
      </div>

      {product.heritage && (
        <section className="mt-20 overflow-hidden rounded-3xl bg-brand text-white">
          <div className="grid gap-8 p-8 md:grid-cols-[auto_1fr] md:items-center md:p-14">
            <p
              lang="zh-CN"
              className="font-serif text-5xl leading-tight text-white/90 md:max-w-[8em] md:text-6xl"
              aria-hidden
            >
              {product.heritage.chineseName.replace(/（.*）/, "")}
            </p>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">The craft</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold">
                {product.heritage.pinyin}{" "}
                <span lang="zh-CN" className="sr-only">
                  {product.heritage.chineseName}
                </span>
              </h2>
              <p className="mt-1 text-sm text-white/70">
                {product.heritage.origin} · {product.heritage.listing}
              </p>
              <p className="mt-5 max-w-2xl leading-relaxed text-white/85">{product.heritage.story}</p>
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 font-serif text-3xl font-semibold">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
