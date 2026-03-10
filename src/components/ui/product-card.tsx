"use client";

import Link from "next/link";

import { useStore } from "@/components/providers/store-provider";
import type { Product } from "@/data/store";
import { RemoteImage } from "@/components/ui/remote-image";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const activeWishlist = isWishlisted(product.id);
  const indianPrice = new Intl.NumberFormat("en-IN").format(
    Math.round(product.price * 89),
  );

  return (
    <article className="luxury-card flex h-full flex-col overflow-hidden rounded-[1.8rem]">
      <div className={`relative h-80 bg-gradient-to-br ${product.image} p-5`}>
        <RemoteImage
          src={product.imageUrl}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(39,24,20,0.08),rgba(39,24,20,0.2))]" />
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-[rgba(255,248,236,0.9)] px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[var(--color-rust)]">
            {product.category}
          </span>
          <button
            type="button"
            aria-label={activeWishlist ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleWishlist(product)}
            className={`rounded-full px-3 py-2 text-[10px] uppercase tracking-[0.25em] ${
              activeWishlist
                ? "bg-white text-[var(--color-rust)]"
                : "border border-white/60 bg-white/20 text-white backdrop-blur"
            }`}
          >
            {activeWishlist ? "Saved" : "Wishlist"}
          </button>
        </div>

        <div className="absolute inset-x-4 bottom-4 rounded-[1.2rem] bg-[linear-gradient(180deg,rgba(39,24,20,0.08),rgba(39,24,20,0.76))] px-4 py-4 text-white">
          <h3 className="font-serif text-2xl leading-none">{product.name}</h3>
          <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/72">
            {product.fabric}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/shop/${product.slug}`} className="block">
          <p className="line-clamp-4 min-h-[7.5rem] text-sm leading-8 text-[rgba(33,42,49,0.8)]">
            {product.description}
          </p>
        </Link>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-serif text-3xl text-[var(--color-rust)]">Rs. {indianPrice}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[rgba(39,24,20,0.45)]">
              {product.rating} rated
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.colors.slice(0, 2).map((color) => (
              <span
                key={color}
                className="rounded-full border border-[rgba(33,42,49,0.12)] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[rgba(33,42,49,0.72)]"
              >
                {color}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="button-primary mt-5 w-full rounded-full px-4 py-3 text-sm uppercase tracking-[0.24em]"
        >
          Add to Bag
        </button>
      </div>
    </article>
  );
}
