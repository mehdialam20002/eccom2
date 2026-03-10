import Link from "next/link";

import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Order Confirmed");

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <div className="rounded-[2.8rem] bg-white/88 p-10 shadow-[0_20px_60px_rgba(24,20,16,0.08)]">
        <p className="text-xs uppercase tracking-[0.35em] text-black/45">Order Confirmed</p>
        <h1 className="mt-5 font-serif text-6xl leading-none">Thank you. Your order is placed.</h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-black/65">
          A confirmation email and tracking details will be shared shortly. You can review recent orders from the account page.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/account" className="rounded-full bg-black px-6 py-3 text-sm uppercase tracking-[0.24em] text-white">
            View Account
          </Link>
          <Link href="/shop" className="rounded-full border border-black/12 px-6 py-3 text-sm uppercase tracking-[0.24em] text-black/65">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
