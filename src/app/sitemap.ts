import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { categories, products } from "@/data/products";
import { policies } from "@/data/policies";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/shop",
    "/about",
    "/faq",
    "/contact",
    ...categories.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...policies.map((p) => `/policies/${p.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
