import Link from "next/link";
import { site } from "@/config/site";
import { CartLink } from "@/components/CartLink";
import { MobileMenu } from "@/components/MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone/60 bg-cream">
      <div className="bg-brand py-2 text-center text-xs font-medium tracking-wide text-white">
        {site.announcement}
      </div>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <MobileMenu />
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            {site.name}
          </Link>
        </div>
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-medium md:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-brand">
              {item.label}
            </Link>
          ))}
        </nav>
        <CartLink />
      </div>
    </header>
  );
}
