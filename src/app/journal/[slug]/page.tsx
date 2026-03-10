import { notFound } from "next/navigation";

import { RemoteImage } from "@/components/ui/remote-image";
import { getJournalPostBySlug, journalPosts } from "@/data/store";
import { buildMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPostBySlug(slug);
  return buildMetadata(post?.title ?? "Journal", post?.excerpt);
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.35em] text-black/45">{post.category}</p>
      <h1 className="mt-5 font-serif text-6xl leading-none">{post.title}</h1>
      <p className="mt-6 text-sm uppercase tracking-[0.24em] text-black/45">
        {post.date} / {post.readTime}
      </p>
      <div className="relative mt-10 h-[30rem] overflow-hidden rounded-[2.5rem]">
        <RemoteImage
          src={post.imageUrl}
          alt={post.title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-10 space-y-5 text-black/70">
        <p className="text-lg leading-9">{post.excerpt}</p>
        <p className="text-base leading-8">
          Good fashion commerce needs content that extends beyond the cart. Editorial pages help explain fit, material choices, and how a collection should be worn in real life. That reduces purchase hesitation and increases perceived brand value.
        </p>
        <p className="text-base leading-8">
          For this demo, each article is intentionally concise and structured for maintainability. The content is driven by data, the route is static, and the visual treatment stays aligned with the rest of the storefront.
        </p>
        <p className="text-base leading-8">
          That approach keeps the codebase simple while still delivering the kind of complete ecommerce experience clients usually expect from a mature brand site.
        </p>
      </div>
    </article>
  );
}
