import { CartView } from "@/components/cart/cart-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Cart");

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.35em] text-black/45">Cart</p>
        <h1 className="mt-4 font-serif text-6xl leading-none">Review your bag.</h1>
      </div>

      <CartView />
    </div>
  );
}
