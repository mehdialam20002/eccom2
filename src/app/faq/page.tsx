import { PageHero } from "@/components/ui/page-hero";
import { faqs } from "@/data/store";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("FAQ");

export default function FAQPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="FAQ"
        title="Common questions, answered clearly."
        description="A support-oriented page that reduces friction before checkout and after purchase."
      />
      <section className="mx-auto max-w-4xl space-y-4 px-6 lg:px-10">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-[1.8rem] border border-black/8 bg-white/85 p-6">
            <h2 className="font-medium text-black">{faq.question}</h2>
            <p className="mt-3 text-sm leading-7 text-black/65">{faq.answer}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
