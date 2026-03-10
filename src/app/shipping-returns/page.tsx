import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Shipping & Returns");

export default function ShippingReturnsPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Shipping & Returns"
        title="Clear logistics and exchange policy."
        description="This keeps the storefront realistic and complete, while giving customers the operational details they expect."
      />
      <section className="mx-auto grid max-w-5xl gap-6 px-6 lg:grid-cols-2 lg:px-10">
        <PolicyCard
          title="Shipping"
          body="Orders are processed within 24 to 48 hours. Domestic shipping typically takes 2 to 4 business days. International orders take 5 to 8 business days depending on destination."
        />
        <PolicyCard
          title="Returns"
          body="Eligible full-price items may be returned within 7 days of delivery. Merchandise must be unworn with original tags and packaging intact."
        />
        <PolicyCard
          title="Exchanges"
          body="Size exchanges are prioritized for the same item. If stock is unavailable, store credit is issued immediately after item inspection."
        />
        <PolicyCard
          title="Damaged Orders"
          body="If your order arrives damaged, contact support within 48 hours with product photos and your order number for a quick resolution."
        />
      </section>
    </div>
  );
}

function PolicyCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[2rem] border border-black/8 bg-white/85 p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-black/45">{title}</p>
      <p className="mt-4 text-sm leading-7 text-black/65">{body}</p>
    </div>
  );
}
