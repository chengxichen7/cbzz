import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { Price } from "@/components/Price";
import { Stars } from "@/components/Stars";
import { Reveal } from "@/components/Reveal";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <Link href={`/products/${product.slug}`} className="card group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04] group-hover:opacity-0"
          priority={priority}
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover opacity-0 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />
        {product.badge && (
          <span className="absolute left-4 top-4 border border-gold/60 px-2.5 py-1 text-[10px] tracking-[0.2em] text-gold uppercase">
            {product.badge}
          </span>
        )}
      </div>
      <div className="mt-5 space-y-1.5">
        {product.heritage && (
          <p className="text-[11px] tracking-[0.2em] text-muted uppercase">
            <span lang="zh-CN" className="mr-2 text-gold">
              {product.heritage.chineseName.replace(/（.*）|制作技艺|传统烧制技艺|烧制技艺|手工制瓷技艺/g, "")}
            </span>
            {product.heritage.origin.split(",")[0]}
          </p>
        )}
        <h3 className="display text-[1.35rem] leading-tight text-paper group-hover:text-gold-2">{product.name}</h3>
        {product.rating && (
          <div>
            <Stars rating={product.rating.average} count={product.rating.count} size={12} />
          </div>
        )}
        <Price price={product.price} compareAt={product.compareAtPrice} className="block text-sm text-paper-2" />
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
      {products.map((p, i) => (
        <Reveal key={p.id} delay={(i % 4) * 0.08}>
          <ProductCard product={p} priority={i < 4} />
        </Reveal>
      ))}
    </div>
  );
}
