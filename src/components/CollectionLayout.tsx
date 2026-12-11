import Link from "next/link";
import { categories, products } from "@/data/products";
import { ProductGrid } from "@/components/ProductCard";

export function CollectionLayout({
  title,
  description,
  active,
}: {
  title: string;
  description: string;
  active: string;
}) {
  const list = active === "all" ? products : products.filter((p) => p.category === active);
  return (
    <div className="container-page py-14">
      <h1 className="font-serif text-4xl font-semibold md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-xl text-muted">{description}</p>
      <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2 text-sm">
        {[{ slug: "all", name: "All" }, ...categories].map((c) => (
          <Link
            key={c.slug}
            href={c.slug === "all" ? "/shop" : `/collections/${c.slug}`}
            aria-current={c.slug === active ? "page" : undefined}
            className={`rounded-full border px-4 py-2 ${
              c.slug === active ? "border-ink bg-ink text-white" : "border-stone bg-white hover:border-ink"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </nav>
      <p className="mt-8 mb-6 text-sm text-muted">{list.length} products</p>
      <ProductGrid products={list} />
    </div>
  );
}
