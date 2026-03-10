"use client";

import Link from "next/link";
import { useState } from "react";

import { useStore } from "@/components/providers/store-provider";
import type { Product } from "@/data/store";

export function ProductDetailActions({ product }: { product: Product }) {
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "Default");
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "One Size");
  const [quantity, setQuantity] = useState(1);

  const activeWishlist = isWishlisted(product.id);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/45">Color</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`rounded-full px-4 py-2 text-sm ${
                  selectedColor === color
                    ? "button-primary"
                    : "border border-black/12 text-black/65"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/45">Size</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`rounded-full px-4 py-2 text-sm ${
                  selectedSize === size
                    ? "button-primary"
                    : "border border-black/12 text-black/65"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs uppercase tracking-[0.3em] text-black/45">Quantity</span>
        <div className="flex items-center rounded-full border border-black/12 bg-white/70">
          <button
            type="button"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            className="px-4 py-2 text-lg"
          >
            -
          </button>
          <span className="min-w-10 text-center text-sm">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((current) => current + 1)}
            className="px-4 py-2 text-lg"
          >
            +
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href="/cart"
          onClick={() => addToCart(product, { color: selectedColor, size: selectedSize, quantity })}
          className="button-primary rounded-full px-6 py-4 text-center text-sm uppercase tracking-[0.25em] text-white"
        >
          Add to Cart
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className={`rounded-full px-6 py-4 text-center text-sm uppercase tracking-[0.25em] ${
            activeWishlist
              ? "bg-[rgba(164,75,36,0.12)] text-[var(--color-rust)]"
              : "border border-black/12 text-black/65"
          }`}
        >
          {activeWishlist ? "Saved to Wishlist" : "Save to Wishlist"}
        </button>
      </div>
    </>
  );
}
