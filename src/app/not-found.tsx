import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">404</p>
      <h1 className="mt-4 font-serif text-4xl font-semibold">We couldn&apos;t find that page</h1>
      <p className="mt-3 text-muted">It may have moved, or the product is no longer available.</p>
      <Link href="/shop" className="btn btn-primary mt-10">
        Browse the shop
      </Link>
    </div>
  );
}
