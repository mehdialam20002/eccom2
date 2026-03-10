import Link from "next/link";

import { PageHero } from "@/components/ui/page-hero";
import { RemoteImage } from "@/components/ui/remote-image";
import { journalPosts } from "@/data/store";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Journal");

export default function JournalPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Journal"
        title="Style notes, fit guides, and brand stories."
        description="Content pages matter in fashion storefronts. This editorial section makes the site feel premium and complete."
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-3 lg:px-10">
        {journalPosts.map((post) => (
          <Link key={post.slug} href={`/journal/${post.slug}`} className="overflow-hidden rounded-[2rem] border border-black/8 bg-white">
            <div className="relative h-72">
              <RemoteImage
                src={post.imageUrl}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-black/45">{post.category}</p>
              <h2 className="font-serif text-4xl leading-none">{post.title}</h2>
              <p className="text-sm leading-7 text-black/65">{post.excerpt}</p>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">
                {post.date} / {post.readTime}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
