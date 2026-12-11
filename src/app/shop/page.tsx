import type { Metadata } from "next";
import { CollectionLayout } from "@/components/CollectionLayout";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Shop handmade Chinese heritage crafts: silk embroidery, porcelain, paper-cuts, oil-paper umbrellas and cloisonné.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return <CollectionLayout title="Shop All" description="Every piece is made by hand in a living craft tradition, so no two are exactly alike." active="all" />;
}
