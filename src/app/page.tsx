import Link from "next/link";

import { RemoteImage } from "@/components/ui/remote-image";
import { ProductCard } from "@/components/ui/product-card";
import {
  ethnicCategories,
  featurePromos,
  featuredStats,
  journalPosts,
  products,
  testimonials,
} from "@/data/store";

export default function Home() {
  const featuredProducts = products.slice(0, 5);
  const sareeStyleProducts = products.slice(1, 5);
  const heroImage = {
    title: products[1].name,
    description: products[1].description,
    imageUrl: products[1].imageUrl,
  };
  const heroSecondary = {
    title: products[4].name,
    imageUrl: products[4].imageUrl,
  };

  return (
    <div className="pb-20">
      <section className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <div className="overflow-hidden rounded-[2.5rem] border border-[rgba(33,42,49,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0.42))] p-4 shadow-[0_24px_70px_rgba(33,42,49,0.12)] lg:p-5">
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2.1rem] bg-[linear-gradient(135deg,#212a31_0%,#2e3944_32%,#124e66_100%)] px-8 py-10 text-white">
              <div className="mb-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/88">
                  Wedding Wear
                </span>
                <span className="rounded-full bg-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/88">
                  Festive Edit
                </span>
              </div>
              <p className="text-xs uppercase tracking-[0.34em] text-[#d3d9d4]">
                Modern ethnic storefront
              </p>
              <h1 className="mt-5 max-w-xl font-serif text-6xl leading-[0.92] text-white sm:text-7xl">
                More visual depth, cleaner hierarchy, stronger readability.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-[#e6ece8]">
                Reworked hero section with layered imagery, sharper contrast, and darker text treatment so the first fold feels premium instead of flat.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/shop" className="rounded-full bg-[#D3D9D4] px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-[#124E66] shadow-[0_12px_24px_rgba(18,78,102,0.16)]">
                  Shop New Arrivals
                </Link>
                <Link href="/collections" className="rounded-full border border-white/30 bg-white/8 px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white">
                  Explore Collections
                </Link>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative min-h-[32rem] overflow-hidden rounded-[2.1rem]">
                <RemoteImage
                  src={heroImage.imageUrl}
                  alt={heroImage.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(33,42,49,0.08),rgba(33,42,49,0.72))]" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/70">Featured Story</p>
                  <h2 className="mt-3 font-serif text-4xl">{heroImage.title}</h2>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/82">{heroImage.description}</p>
                </div>
              </div>

              <div className="grid gap-5">
                <div className="relative min-h-60 overflow-hidden rounded-[2rem]">
                  <RemoteImage
                    src={heroSecondary.imageUrl}
                    alt={heroSecondary.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,78,102,0.12),rgba(33,42,49,0.78))]" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-xs uppercase tracking-[0.26em] text-white/68">Spotlight</p>
                    <h3 className="mt-2 font-serif text-3xl">{heroSecondary.title}</h3>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                  {featuredStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[1.5rem] border border-[rgba(33,42,49,0.08)] bg-[rgba(255,255,255,0.76)] p-5 text-[var(--color-ink)]"
                    >
                      <p className="font-serif text-4xl">{stat.value}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.26em] text-[rgba(33,42,49,0.68)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
          {ethnicCategories.map((item) => (
            <Link key={item.title} href={item.href} className="group text-center">
              <div className={`mx-auto flex h-44 w-44 items-end justify-center rounded-full border-2 border-[rgba(194,138,44,0.88)] bg-gradient-to-br ${item.accent} p-6 shadow-[0_18px_35px_rgba(39,24,20,0.08)] transition group-hover:scale-[1.03]`}>
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <RemoteImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-lg font-medium text-[rgba(39,24,20,0.84)]">{item.title}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-10">
        <div className="overflow-hidden rounded-[2.4rem] border border-[rgba(33,42,49,0.08)] bg-[linear-gradient(90deg,#212a31_0%,#2e3944_26%,#124e66_62%,#748d92_100%)] px-8 py-12 text-white">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="grid gap-4 sm:grid-cols-3">
              {featurePromos.map((promo) => (
                <div key={promo.title} className="relative min-h-80 overflow-hidden rounded-[2rem]">
                  <RemoteImage
                    src={promo.imageUrl}
                    alt={promo.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-b ${promo.accent} opacity-35`} />
                </div>
              ))}
            </div>
            <div className="flex flex-col justify-center space-y-6">
              <p className="text-xs uppercase tracking-[0.34em] text-white/66">Winter Collection</p>
              <h2 className="font-serif text-6xl leading-none">Velvet tones, festive embroidery, and statement drape.</h2>
              <p className="max-w-md text-base leading-8 text-white/78">
                This hero block mirrors the visual density of your reference, but with a more cinematic palette and cleaner CTA treatment.
              </p>
              <div>
                <Link href="/shop" className="inline-flex rounded-full border border-white/28 bg-[rgba(33,42,49,0.26)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white backdrop-blur">
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-6 lg:px-10">
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-rust)]">Shop By Occasion</p>
            <h2 className="mt-3 font-serif text-5xl text-[var(--color-ink)]">Signature ethnic collections.</h2>
          </div>
          <Link href="/collections" className="button-secondary rounded-full px-5 py-3 text-sm uppercase tracking-[0.24em]">
            View All
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featurePromos.map((promo) => (
            <div key={promo.title} className="relative min-h-[26rem] overflow-hidden rounded-[2rem] p-8 text-white">
              <RemoteImage
                src={promo.imageUrl}
                alt={promo.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${promo.accent} opacity-55`} />
              <div className="relative flex h-full flex-col justify-end">
                <p className="text-xs uppercase tracking-[0.28em] text-white/62">Collection</p>
                <h3 className="mt-4 font-serif text-4xl">{promo.title}</h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-white/82">{promo.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-rust)]">Trending Products</p>
            <h2 className="mt-3 font-serif text-5xl">Best sellers in the current edit.</h2>
          </div>
          <Link href="/shop" className="button-secondary rounded-full px-5 py-3 text-sm uppercase tracking-[0.24em]">
            View All Products
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-rust)]">Sarees</p>
          <h2 className="mt-3 font-serif text-5xl">Soft drape, stronger presentation.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {sareeStyleProducts.map((product) => (
            <div key={product.id} className="overflow-hidden rounded-[1.8rem] bg-[rgba(255,252,247,0.92)] shadow-[0_20px_40px_rgba(39,24,20,0.05)]">
              <div className="relative h-[28rem]">
                <RemoteImage
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="font-serif text-3xl">{product.name}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.12em] text-[rgba(39,24,20,0.56)]">{product.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <div className="rounded-[2.5rem] bg-[linear-gradient(180deg,#212a31_0%,#124e66_100%)] p-8 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Why This Direction Works</p>
          <h2 className="mt-5 max-w-md font-serif text-5xl leading-none">
            Familiar Indian ecommerce structure, but calmer spacing and stronger premium colors.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <div key={item.name} className="luxury-card rounded-[2rem] p-8">
              <p className="text-lg leading-8 text-black/70">{item.quote}</p>
              <div className="mt-10">
                <p className="font-medium text-black">{item.name}</p>
                <p className="text-sm uppercase tracking-[0.24em] text-black/45">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-rust)]">Journal</p>
            <h2 className="mt-3 font-serif text-5xl">Editorial notes and styling guides.</h2>
          </div>
          <Link href="/journal" className="button-secondary rounded-full px-5 py-3 text-sm uppercase tracking-[0.24em]">
            Read More
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {journalPosts.map((post) => (
            <Link key={post.slug} href={`/journal/${post.slug}`} className="overflow-hidden rounded-[2rem] border border-black/8 bg-white">
              <div className="relative h-56">
                <RemoteImage
                  src={post.imageUrl}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-3 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-black/45">{post.category}</p>
                <h3 className="font-serif text-3xl">{post.title}</h3>
                <p className="text-sm leading-7 text-black/65">{post.excerpt}</p>
                <p className="text-xs uppercase tracking-[0.24em] text-black/45">
                  {post.date} / {post.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
