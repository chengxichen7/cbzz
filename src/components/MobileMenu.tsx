"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-sand"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        <nav
          aria-label="Mobile"
          className="fixed inset-x-0 top-[6.25rem] z-50 h-[calc(100dvh-6.25rem)] overflow-y-auto flex flex-col gap-1 bg-cream px-5 py-6"
        >
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="border-b border-stone/60 py-4 font-serif text-2xl">
              {item.label}
            </Link>
          ))}
          <Link href="/faq" className="py-4 text-muted">
            FAQ
          </Link>
          <Link href="/contact" className="py-1 text-muted">
            Contact
          </Link>
        </nav>
      )}
    </div>
  );
}
