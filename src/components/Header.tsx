import Link from "next/link";
import { site } from "@/config/site";
import { CartLink } from "@/components/CartLink";
import { MobileMenu } from "@/components/MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <div className="border-b border-line/60 py-2 text-center text-[11px] tracking-[0.18em] text-paper-2 uppercase">
        {site.announcement}
      </div>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <MobileMenu />
          <Link href="/" className="display text-[1.7rem] text-paper">
            {site.name}
          </Link>
        </div>
        <nav aria-label="Main" className="hidden items-center gap-9 text-[0.72rem] font-medium tracking-[0.2em] uppercase md:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-paper-2 transition hover:text-gold">
              {item.label}
            </Link>
          ))}
        </nav>
        <CartLink />
      </div>
    </header>
  );
}
