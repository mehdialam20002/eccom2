import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("About");

export default function AboutPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="About"
        title="Designed like an independent fashion label."
        description="This page gives the storefront brand depth: a point of view, production philosophy, and reasons to trust the label."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <div className="rounded-[2.5rem] bg-[#201a16] p-8 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Manifesto</p>
          <h2 className="mt-5 font-serif text-5xl leading-none">Clothing should feel directional, not disposable.</h2>
        </div>
        <div className="rounded-[2.5rem] border border-black/8 bg-white/82 p-8 text-base leading-8 text-black/68">
          <p>
            Atelier Co. is built around controlled silhouettes, tactile fabrics, and styling-first merchandising. The product range is intentionally focused so the storefront feels edited instead of crowded.
          </p>
          <p className="mt-5">
            This demo storefront uses a modular structure: route-based pages, centralized data, reusable cards, and a cohesive design system. That keeps the experience polished while staying easy to scale with CMS or backend integrations later.
          </p>
        </div>
      </section>
    </div>
  );
}
