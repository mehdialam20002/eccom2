"use client";

import { useMemo, useState } from "react";

import { ProductCard } from "@/components/ui/product-card";
import { products } from "@/data/store";

const filters = ["All", "Outerwear", "Dresses", "Bottoms", "Tops"];

export function ShopView() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") {
      return products;
    }

    return products.filter((product) => product.category === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-6 lg:px-10">
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => {
            const active = filter === activeFilter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-3 text-sm uppercase tracking-[0.24em] transition ${
                  active
                    ? "button-primary"
                    : "button-secondary hover:border-[rgba(164,75,36,0.24)]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-10 md:grid-cols-2 xl:grid-cols-3 lg:px-10">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  );
}
