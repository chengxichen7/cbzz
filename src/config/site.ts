/**
 * Global store settings — edit this file first.
 * 店铺全局配置：品牌名、域名、币种、运费规则、联系方式都在这里改。
 */
export const site = {
  name: "Lantern & Loom",
  tagline: "Handmade Chinese heritage crafts",
  description:
    "Silk embroidery, porcelain, paper-cuts and cloisonné, handmade by artisans keeping China's intangible cultural heritage alive. Free shipping on orders over $59.",
  // Your production URL (no trailing slash). Overridden by NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  currency: "USD",
  supportEmail: "support@example.com",
  // Shipping rules (amounts in cents)
  shipping: {
    flatRate: 699,
    freeThreshold: 5900,
    // ISO country codes you ship to (used by Stripe Checkout address collection)
    countries: ["US", "CA", "GB", "AU", "NZ", "IE", "DE", "FR", "NL", "SE", "DK", "NO", "ES", "IT"],
    processingDays: "1–2 business days",
    deliveryEstimate: "5–10 business days",
  },
  returnWindowDays: 30,
  announcement: "Handmade in China by heritage artisans · Free shipping over $59 · 30-day returns",
  social: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    pinterest: "https://pinterest.com/",
  },
  nav: [
    { label: "Shop All", href: "/shop" },
    { label: "Textiles", href: "/collections/textiles" },
    { label: "Porcelain", href: "/collections/ceramics" },
    { label: "Paper & Bamboo", href: "/collections/paper" },
    { label: "Cloisonné", href: "/collections/metalwork" },
    { label: "Our Artisans", href: "/about" },
  ],
} as const;

export type ShippingCountry = (typeof site.shipping.countries)[number];
