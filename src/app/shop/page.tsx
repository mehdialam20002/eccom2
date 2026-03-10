import { PageHero } from "@/components/ui/page-hero";
import { ShopView } from "@/components/shop/shop-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Shop",
  "Browse premium clothing, tailoring, dresses, knitwear, and wardrobe essentials.",
);

export default function ShopPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Shop"
        title="Every piece in the current collection."
        description="A clean catalog layout with strong product cards, layered content, and category filters designed for actual browsing."
      />

      <ShopView />
    </div>
  );
}
