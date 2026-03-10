import Link from "next/link";

import { PageHero } from "@/components/ui/page-hero";
import { RemoteImage } from "@/components/ui/remote-image";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Lookbook");

const looks = [
  {
    title: "City Tailoring",
    imageUrl:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "After Dark",
    imageUrl:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Weekend Texture",
    imageUrl:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Resort Layers",
    imageUrl:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Studio Uniform",
    imageUrl:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Soft Formal",
    imageUrl:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function LookbookPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Lookbook"
        title="Campaign-style outfit inspiration."
        description="A visual merchandising page that helps shoppers imagine full outfits, not just standalone products."
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-3 lg:px-10">
        {looks.map((look, index) => (
          <div
            key={look.title}
            className={`relative overflow-hidden rounded-[2.4rem] p-8 text-[#201a16] ${
              index % 3 === 0
                ? "bg-gradient-to-br from-[#f6e3cb] via-[#eedcc9] to-[#b49475]"
                : index % 3 === 1
                  ? "bg-gradient-to-br from-[#22242f] via-[#4a4d62] to-[#14151b] text-white"
                  : "bg-gradient-to-br from-[#dfddd9] via-[#b8b2aa] to-[#81786f]"
            }`}
          >
            <RemoteImage
              src={look.imageUrl}
              alt={look.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(39,24,20,0.1),rgba(39,24,20,0.58))]" />
            <p className="text-xs uppercase tracking-[0.3em] opacity-50">Look {index + 1}</p>
            <div className="relative mt-72">
              <h2 className="font-serif text-4xl">{look.title}</h2>
              <p className="mt-3 max-w-xs text-sm leading-7 opacity-75">
                Built with layered tailoring, tonal accessories, and silhouette contrast to guide outfit-based shopping.
              </p>
              <Link href="/shop" className="mt-6 inline-block text-xs uppercase tracking-[0.28em]">
                Shop This Mood
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
