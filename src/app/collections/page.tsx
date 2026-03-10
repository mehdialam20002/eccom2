import Link from "next/link";

import { PageHero } from "@/components/ui/page-hero";
import { RemoteImage } from "@/components/ui/remote-image";
import { collections } from "@/data/store";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Collections");

export default function CollectionsPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Collections"
        title="Three distinct wardrobe moods."
        description="Collections are organized like fashion edits: clear visual direction, concise copy, and a fast route into product discovery."
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-8 lg:grid-cols-3 lg:px-10">
        {collections.map((collection) => (
          <Link
            key={collection.title}
            href={collection.href}
            className="relative min-h-[32rem] overflow-hidden rounded-[2.5rem] p-8"
          >
            <RemoteImage
              src={collection.imageUrl}
              alt={collection.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${collection.accent} opacity-45`} />
            <p className="text-xs uppercase tracking-[0.3em] text-black/45">Collection</p>
            <div className="relative mt-56 space-y-4">
              <h2 className="font-serif text-5xl">{collection.title}</h2>
              <p className="max-w-sm text-sm leading-7 text-black/65">{collection.description}</p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
