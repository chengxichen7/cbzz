import Link from "next/link";
import { site } from "@/config/site";
import { categories } from "@/data/products";
import { NewsletterForm } from "@/components/NewsletterForm";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      ...categories.map((c) => ({ label: c.name, href: `/collections/${c.slug}` })),
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
      { label: "Shipping Policy", href: "/policies/shipping" },
      { label: "Returns & Refunds", href: "/policies/returns" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Artisans", href: "/about" },
      { label: "Privacy Policy", href: "/policies/privacy" },
      { label: "Terms of Service", href: "/policies/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line bg-ink-2">
      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <p className="display text-3xl text-paper">{site.name}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Stories from the workshops, new pieces, and 10% off your first order.
          </p>
          <NewsletterForm />
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="eyebrow">{col.title}</p>
              <ul className="mt-5 space-y-3 text-sm text-paper-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted sm:flex-row">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <div className="flex gap-6 tracking-[0.15em] uppercase">
            {Object.entries(site.social).map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold">
                {name}
              </a>
            ))}
          </div>
          <PaymentIcons />
        </div>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

function PaymentIcons() {
  const marks = ["Visa", "Mastercard", "Amex", "Apple Pay", "PayPal"];
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Accepted payment methods">
      {marks.map((m) => (
        <li key={m} className="border border-line px-2 py-1 text-[10px] font-medium text-paper-2">
          {m}
        </li>
      ))}
    </ul>
  );
}
