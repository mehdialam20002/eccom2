"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useStore } from "@/components/providers/store-provider";
import { ethnicCategories, navigation } from "@/data/store";

export function SiteHeader() {
  const pathname = usePathname();
  const { cartCount, hydrated, wishlistCount } = useStore();
  const mainNavigation = [
    navigation[0],
    navigation[1],
    navigation[2],
    navigation[3],
    navigation[7],
  ];
  const categoryNavigation = ethnicCategories.slice(0, 6);

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(33,42,49,0.08)] bg-[rgba(235,233,225,0.94)] backdrop-blur-xl">
      <div className="bg-[linear-gradient(90deg,#124e66,#2e3944,#212a31)] px-6 py-2 text-center text-[11px] uppercase tracking-[0.28em] text-white">
        Resellers Most Welcome / India Shipping / COD Available
      </div>

      <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="flex min-w-fit items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(116,141,146,0.45)] bg-[linear-gradient(135deg,#f5f7f6,#d3d9d4)] text-sm font-semibold text-[var(--color-rust)]">
              NM
            </div>
            <div>
              <p className="font-serif text-2xl leading-none tracking-[0.16em] text-[var(--color-ink)] uppercase">
                Noor Mahal
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.34em] text-[rgba(45,33,28,0.45)]">
                Ethnic Couture
              </p>
            </div>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-8 xl:flex">
            {mainNavigation.map((item) => {
              const active = pathname === item.href && item.href !== "/shop";

              return (
                <Link
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  className={`text-sm uppercase tracking-[0.22em] transition ${
                    active
                    ? "text-[var(--color-rust)]"
                    : "text-[rgba(33,42,49,0.78)] hover:text-[var(--color-rust)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className="hidden rounded-full border border-[rgba(33,42,49,0.1)] bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[rgba(33,42,49,0.56)] lg:inline-flex"
            >
              Search
            </Link>
            <Link
              href="/wishlist"
              className="button-secondary rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em]"
              suppressHydrationWarning
            >
              Saved {hydrated && wishlistCount > 0 ? `(${wishlistCount})` : ""}
            </Link>
            <Link
              href="/cart"
              className="button-primary rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em]"
              suppressHydrationWarning
            >
              Bag {hydrated && cartCount > 0 ? `(${cartCount})` : ""}
            </Link>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3 overflow-x-auto border-t border-[rgba(45,33,28,0.08)] pt-4">
          <span className="shrink-0 text-[11px] uppercase tracking-[0.3em] text-[rgba(45,33,28,0.4)]">
            Shop By
          </span>
          {categoryNavigation.map((item) => (
            <Link
              key={`${item.href}-${item.title}-category`}
              href={item.href}
              className="shrink-0 rounded-full border border-[rgba(33,42,49,0.1)] bg-[rgba(255,255,255,0.78)] px-4 py-2 text-xs uppercase tracking-[0.22em] text-[rgba(33,42,49,0.72)] transition hover:border-[rgba(18,78,102,0.28)] hover:text-[var(--color-rust)]"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
