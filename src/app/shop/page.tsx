import type { Metadata } from "next";
import { CollectionLayout } from "@/components/CollectionLayout";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Browse the full collection of home, kitchen and everyday carry goods.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return <CollectionLayout title="Shop All" description="Everything we make, in one place." active="all" />;
}
