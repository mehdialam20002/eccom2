import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Terms");

export default function TermsPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Terms"
        title="Store terms and purchase conditions."
        description="A polished legal section closes the loop on a production-style commerce website."
      />
      <section className="mx-auto max-w-4xl space-y-6 px-6 text-sm leading-8 text-black/68 lg:px-10">
        <TermSection title="Orders" body="All orders are subject to product availability and payment authorization. Atelier Co. reserves the right to cancel orders flagged for pricing errors or fraud review." />
        <TermSection title="Pricing" body="Prices shown on the site may be updated without prior notice. Taxes and final delivery charges are calculated during checkout before purchase confirmation." />
        <TermSection title="Intellectual Property" body="All content, branding, copy, and design elements on this storefront are protected and may not be reproduced without written permission." />
      </section>
    </div>
  );
}

function TermSection({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[2rem] border border-black/8 bg-white/85 p-6">
      <h2 className="font-serif text-3xl text-[#201a16]">{title}</h2>
      <p className="mt-3">{body}</p>
    </div>
  );
}
