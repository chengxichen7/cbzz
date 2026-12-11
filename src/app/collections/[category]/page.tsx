import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/products";
import { CollectionLayout } from "@/components/CollectionLayout";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[category]">): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/collections/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: PageProps<"/collections/[category]">) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  return <CollectionLayout title={category.name} description={category.description} active={category.slug} />;
}
