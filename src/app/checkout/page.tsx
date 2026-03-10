import { CheckoutForm } from "@/components/checkout/checkout-form";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Checkout");

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.35em] text-black/45">Checkout</p>
        <h1 className="mt-4 font-serif text-6xl leading-none">Secure and fast checkout flow.</h1>
      </div>

      <CheckoutForm />
    </div>
  );
}
