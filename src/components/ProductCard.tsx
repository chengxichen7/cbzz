import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { Price } from "@/components/Price";
import { Stars } from "@/components/Stars";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-sand">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition duration-500 group-hover:opacity-0"
          priority={priority}
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover opacity-0 transition duration-500 group-hover:opacity-100"
          />
        )}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold">
            {product.badge}
          </span>
        )}
      </div>
      <div className="mt-4 space-y-1">
        <h3 className="font-medium group-hover:underline">{product.name}</h3>
        {product.rating && (
          <div>
            <Stars rating={product.rating.average} count={product.rating.count} size={12} />
          </div>
        )}
        <Price price={product.price} compareAt={product.compareAtPrice} className="block text-sm font-semibold" />
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < 4} />
      ))}
    </div>
  );
}
