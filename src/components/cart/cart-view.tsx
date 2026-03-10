"use client";

import Link from "next/link";

import { useStore } from "@/components/providers/store-provider";
import { RemoteImage } from "@/components/ui/remote-image";

export function CartView() {
  const { cartItems, removeFromCart, totals, updateCartQuantity } = useStore();

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-5">
        {cartItems.length === 0 ? (
          <div className="luxury-card rounded-[2rem] p-8">
            <h2 className="font-serif text-4xl">Your cart is empty.</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-black/60">
              Add a few pieces from the current drop to see shipping totals and continue to checkout.
            </p>
            <Link href="/shop" className="button-primary mt-6 inline-block rounded-full px-6 py-3 text-sm uppercase tracking-[0.24em]">
              Browse Shop
            </Link>
          </div>
        ) : (
          cartItems.map((item) => (
            <div key={`${item.product.id}-${item.size}-${item.color}`} className="luxury-card grid gap-4 rounded-[2rem] p-5 sm:grid-cols-[12rem_1fr]">
              <div className="relative h-56 overflow-hidden rounded-[1.5rem]">
                <RemoteImage
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-black/45">{item.product.category}</p>
                      <h2 className="mt-2 font-serif text-3xl">{item.product.name}</h2>
                    </div>
                    <p className="text-sm text-[var(--color-rust)]">${item.product.price}</p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-black/60">{item.product.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-black/65">
                  <span className="rounded-full border border-black/12 px-4 py-2">Size {item.size}</span>
                  <span className="rounded-full border border-black/12 px-4 py-2">{item.color}</span>
                  <div className="flex items-center rounded-full border border-black/12 bg-white/70">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.product.id, item.size, item.color, item.quantity - 1)
                      }
                      className="px-4 py-2 text-lg"
                    >
                      -
                    </button>
                    <span className="min-w-10 text-center">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.product.id, item.size, item.color, item.quantity + 1)
                      }
                      className="px-4 py-2 text-lg"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                    className="rounded-full border border-[rgba(164,75,36,0.18)] px-4 py-2 text-[var(--color-rust)]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <aside className="rounded-[2.4rem] bg-[linear-gradient(180deg,#221814_0%,#2a1912_55%,#153f38_100%)] p-8 text-white">
        <p className="text-xs uppercase tracking-[0.3em] text-white/45">Summary</p>
        <div className="mt-8 space-y-4 text-sm">
          <SummaryRow label="Subtotal" value={`$${totals.subtotal.toFixed(2)}`} />
          <SummaryRow label="Shipping" value={totals.shipping === 0 ? "Free" : `$${totals.shipping.toFixed(2)}`} />
          <SummaryRow label="Tax" value={`$${totals.tax.toFixed(2)}`} />
          <SummaryRow label="Total" value={`$${totals.total.toFixed(2)}`} strong />
        </div>
        <Link
          href={cartItems.length > 0 ? "/checkout" : "/shop"}
          className="mt-10 block rounded-full bg-white px-6 py-4 text-center text-sm uppercase tracking-[0.24em] text-[var(--color-ink)]"
        >
          {cartItems.length > 0 ? "Proceed to Checkout" : "Go to Shop"}
        </Link>
        <Link href="/shop" className="mt-4 block text-center text-xs uppercase tracking-[0.28em] text-white/55">
          Continue Shopping
        </Link>
      </aside>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between ${strong ? "border-t border-white/10 pt-4 text-base font-medium" : ""}`}>
      <span className="text-white/70">{label}</span>
      <span>{value}</span>
    </div>
  );
}
