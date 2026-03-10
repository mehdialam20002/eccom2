import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Privacy");

export default function PrivacyPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Privacy"
        title="How customer data is handled."
        description="Policy pages complete the ecommerce foundation and make the storefront credible for launch readiness."
      />
      <section className="mx-auto max-w-4xl space-y-6 px-6 text-sm leading-8 text-black/68 lg:px-10">
        <PolicySection title="Information We Collect" body="We collect customer name, shipping details, payment metadata through secure processors, and order activity required to fulfill purchases and provide support." />
        <PolicySection title="Why We Use It" body="Data is used to process orders, prevent fraud, personalize communication, and improve shopping experiences across the site." />
        <PolicySection title="Marketing Preferences" body="Promotional communication is optional and users can unsubscribe at any time through email settings or direct support requests." />
      </section>
    </div>
  );
}

function PolicySection({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[2rem] border border-black/8 bg-white/85 p-6">
      <h2 className="font-serif text-3xl text-[#201a16]">{title}</h2>
      <p className="mt-3">{body}</p>
    </div>
  );
}
