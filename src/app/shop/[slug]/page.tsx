import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductDetailActions } from "@/components/shop/product-detail-actions";
import { RemoteImage } from "@/components/ui/remote-image";
import { products, getProductBySlug } from "@/data/store";
import { buildMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return buildMetadata("Product");
  }

  return buildMetadata(product.name, product.description);
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[720px] overflow-hidden rounded-[2.8rem]">
          <RemoteImage
            src={product.imageUrl}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${product.image} opacity-35`} />
        </div>
        <div className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/45">{product.category}</p>
            <h1 className="mt-3 font-serif text-6xl leading-none">{product.name}</h1>
            <div className="mt-5 flex items-center gap-4 text-sm text-black/60">
              <span>${product.price}</span>
              <span>{product.rating} / 5</span>
              <span>{product.fit}</span>
            </div>
          </div>

          <p className="text-base leading-8 text-black/68">{product.description}</p>

          <ProductDetailActions product={product} />

          <div className="grid gap-4 rounded-[2rem] border border-black/8 bg-white/75 p-6 sm:grid-cols-3">
            <Spec label="Fabric" value={product.fabric} />
            <Spec label="Fit" value={product.fit} />
            <Spec label="Dispatch" value="Ships in 48 hours" />
          </div>
        </div>
      </div>

      <section className="mt-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/45">Related</p>
            <h2 className="mt-3 font-serif text-4xl">Complete the wardrobe.</h2>
          </div>
          <Link href="/shop" className="text-sm uppercase tracking-[0.24em] text-black/55">
            See More
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} href={`/shop/${item.slug}`} className="overflow-hidden rounded-[2rem] border border-black/8 bg-white">
              <div className="relative h-72">
                <RemoteImage
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-3xl">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-black/60">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-black/45">{label}</p>
      <p className="mt-3 text-sm leading-7 text-black/65">{value}</p>
    </div>
  );
}
