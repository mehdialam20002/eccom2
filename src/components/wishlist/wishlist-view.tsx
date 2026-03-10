"use client";

import Link from "next/link";

import { useStore } from "@/components/providers/store-provider";
import { ProductCard } from "@/components/ui/product-card";

export function WishlistView() {
  const { wishlist } = useStore();

  if (wishlist.length === 0) {
    return (
      <section className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="luxury-card rounded-[2rem] p-8">
          <h2 className="font-serif text-4xl">Nothing saved yet.</h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-black/60">
            Tap the wishlist action on any product card or detail page and your saved edit will appear here.
          </p>
          <Link href="/shop" className="button-primary mt-6 inline-block rounded-full px-6 py-3 text-sm uppercase tracking-[0.24em]">
            Explore Shop
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-3 lg:px-10">
      {wishlist.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
