import Link from "next/link";
import { site } from "@/config/site";
import { NewsletterForm } from "@/components/NewsletterForm";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "Home", href: "/collections/home" },
      { label: "Kitchen", href: "/collections/kitchen" },
      { label: "Carry", href: "/collections/carry" },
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
      { label: "Our Story", href: "/about" },
      { label: "Privacy Policy", href: "/policies/privacy" },
      { label: "Terms of Service", href: "/policies/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-stone/60 bg-sand/60">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
        <div className="max-w-sm">
          <p className="font-serif text-2xl font-semibold">{site.name}</p>
          <p className="mt-3 text-sm text-muted">
            Join our list for early access to new drops and 10% off your first order.
          </p>
          <NewsletterForm />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold">{col.title}</p>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-stone/60">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted sm:flex-row">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            {Object.entries(site.social).map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-ink">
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
        <li key={m} className="rounded border border-stone bg-white px-2 py-1 text-[10px] font-semibold text-ink/70">
          {m}
        </li>
      ))}
    </ul>
  );
}
