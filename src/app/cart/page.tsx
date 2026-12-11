import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="container-page py-14">
      <h1 className="mb-10 font-serif text-4xl font-semibold">Your cart</h1>
      <CartView />
    </div>
  );
}
