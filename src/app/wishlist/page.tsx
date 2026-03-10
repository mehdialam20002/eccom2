import { PageHero } from "@/components/ui/page-hero";
import { WishlistView } from "@/components/wishlist/wishlist-view";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Wishlist");

export default function WishlistPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Wishlist"
        title="Saved pieces for later."
        description="Wishlist support rounds out the shopping flow and gives the storefront a more complete customer journey."
      />
      <WishlistView />
    </div>
  );
}
