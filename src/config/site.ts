/**
 * Global store settings — edit this file first.
 * 店铺全局配置：品牌名、域名、币种、运费规则、联系方式都在这里改。
 */
export const site = {
  name: "Harbor & Pine",
  tagline: "Thoughtfully made goods for everyday living",
  description:
    "Harbor & Pine makes durable, beautifully simple goods for the home and everyday carry. Free shipping on orders over $59.",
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
  announcement: "Free shipping on orders over $59 · 30-day hassle-free returns",
  social: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    pinterest: "https://pinterest.com/",
  },
  nav: [
    { label: "Shop All", href: "/shop" },
    { label: "Home", href: "/collections/home" },
    { label: "Kitchen", href: "/collections/kitchen" },
    { label: "Carry", href: "/collections/carry" },
    { label: "About", href: "/about" },
  ],
} as const;

export type ShippingCountry = (typeof site.shipping.countries)[number];
