import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(33,42,49,0.08)] bg-[linear-gradient(180deg,#212a31_0%,#2e3944_52%,#124e66_100%)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10">
        <div className="space-y-4">
          <p className="font-serif text-3xl">Atelier Co.</p>
          <p className="max-w-md text-sm leading-7 text-white/70">
            Elevated clothing for city days, dinner plans, weekend travel, and every outfit that needs clean structure with sharp ease.
          </p>
        </div>

        <FooterColumn
          title="Shop"
          links={[
            { href: "/shop", label: "All Products" },
            { href: "/collections", label: "Collections" },
            { href: "/lookbook", label: "Lookbook" },
            { href: "/wishlist", label: "Wishlist" },
          ]}
        />
        <FooterColumn
          title="Support"
          links={[
            { href: "/faq", label: "FAQ" },
            { href: "/shipping-returns", label: "Shipping & Returns" },
            { href: "/terms", label: "Terms" },
            { href: "/privacy", label: "Privacy" },
          ]}
        />
        <FooterColumn
          title="Company"
          links={[
            { href: "/about", label: "About" },
            { href: "/journal", label: "Journal" },
            { href: "/contact", label: "Contact" },
            { href: "/account", label: "Account" },
          ]}
        />
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/45">{title}</p>
      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="text-sm text-white/78 transition hover:text-white">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
