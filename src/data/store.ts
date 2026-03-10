export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  colors: string[];
  sizes: string[];
  description: string;
  fabric: string;
  fit: string;
  accent: string;
  image: string;
  imageUrl: string;
  tags: string[];
};

export type JournalPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  accent: string;
  imageUrl: string;
};

export type CartEntry = {
  product: Product;
  size: string;
  color: string;
  quantity: number;
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Kurtis" },
  { href: "/shop", label: "Dress Material" },
  { href: "/lookbook", label: "Sarees" },
  { href: "/shop", label: "Salwar Kameez" },
  { href: "/collections", label: "Lehenga" },
  { href: "/shop", label: "Mens Wear" },
  { href: "/journal", label: "Blog" },
];

export const featuredStats = [
  { value: "48H", label: "dispatch window" },
  { value: "4.9/5", label: "average fit rating" },
  { value: "12", label: "curated seasonal drops" },
];

export const collections = [
  {
    title: "Resort Linen",
    description: "Breathable tailoring and fluid silhouettes for warm-city dressing.",
    href: "/shop?collection=resort-linen",
    accent: "from-[#f2dfc8] via-[#f7efe3] to-[#ead7c0]",
    imageUrl:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Night Shift",
    description: "Satin, mesh, and deep neutrals built for after-hours energy.",
    href: "/shop?collection=night-shift",
    accent: "from-[#1e1f2c] via-[#31344b] to-[#13141d]",
    imageUrl:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Studio Basics",
    description: "Elevated essentials with sharp fits and clean construction.",
    href: "/shop?collection=studio-basics",
    accent: "from-[#d8d7d3] via-[#f0ede8] to-[#cbc8c3]",
    imageUrl:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  },
];

export const ethnicCategories = [
  {
    title: "Kurtis",
    href: "/collections",
    accent: "from-[#7d2037] via-[#b46b7a] to-[#f3d6cc]",
    imageUrl:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Dress Material",
    href: "/shop",
    accent: "from-[#d6b26f] via-[#f3dfb4] to-[#fff3d9]",
    imageUrl:
      "https://images.unsplash.com/photo-1583391733981-84905d8de70c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Sarees",
    href: "/lookbook",
    accent: "from-[#183c58] via-[#476d8d] to-[#d8e4ef]",
    imageUrl:
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Salwar Kameez",
    href: "/shop",
    accent: "from-[#4a1f27] via-[#8f5a62] to-[#e9cbcb]",
    imageUrl:
      "https://images.unsplash.com/photo-1610030469668-1f6522afb4df?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Lehenga",
    href: "/collections",
    accent: "from-[#b26a1c] via-[#e1b16b] to-[#f8e4c2]",
    imageUrl:
      "https://images.unsplash.com/photo-1610030469661-6c2d37dfec66?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Ready To Wear",
    href: "/shop",
    accent: "from-[#24493f] via-[#5a8374] to-[#d7ede4]",
    imageUrl:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Mens Wear",
    href: "/shop",
    accent: "from-[#2a2238] via-[#746786] to-[#ddd6ec]",
    imageUrl:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
  },
];

export const featurePromos = [
  {
    title: "Festive Edit",
    description: "Handworked silhouettes, zari details, and richer jewel tones for wedding season.",
    accent: "from-[#44141d] via-[#8f2d4f] to-[#efcfbf]",
    imageUrl:
      "https://images.unsplash.com/photo-1610030469988-4fd5b9b8d57d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Bridal Trousseau",
    description: "Statement lehengas, heirloom sarees, and occasion sets styled for modern celebrations.",
    accent: "from-[#7e4a19] via-[#d0a260] to-[#f7e5c8]",
    imageUrl:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Everyday Luxe",
    description: "Soft pastels, breathable fabrics, and easy kurtis designed for daily elegance.",
    accent: "from-[#204d46] via-[#6da39a] to-[#dcefe9]",
    imageUrl:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=80",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    slug: "solstice-linen-blazer",
    name: "Solstice Linen Blazer",
    category: "Outerwear",
    price: 229,
    rating: 4.9,
    colors: ["Sand", "Bone", "Cocoa"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "An unstructured linen blazer cut with a relaxed shoulder and elongated line for effortless summer layering.",
    fabric: "55% linen, 45% cotton",
    fit: "Relaxed tailored fit",
    accent: "#dec4a6",
    image: "from-[#f5e2ca] via-[#f1ede7] to-[#d8c1a3]",
    imageUrl:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    tags: ["Best Seller", "Lightweight"],
  },
  {
    id: "p2",
    slug: "nova-satin-slip-dress",
    name: "Nova Satin Slip Dress",
    category: "Dresses",
    price: 189,
    rating: 4.8,
    colors: ["Onyx", "Merlot", "Pearl"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Bias-cut satin slip dress with a low back, adjustable straps, and a soft liquid drape.",
    fabric: "100% recycled satin",
    fit: "Body-skimming fit",
    accent: "#7f4b5d",
    image: "from-[#322330] via-[#6f4757] to-[#1d1621]",
    imageUrl:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    tags: ["Event Edit", "Limited"],
  },
  {
    id: "p3",
    slug: "district-wide-leg-trouser",
    name: "District Wide-Leg Trouser",
    category: "Bottoms",
    price: 149,
    rating: 4.7,
    colors: ["Stone", "Coal", "Olive"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "High-rise trouser with front pleats, full-length leg, and an easy drape that works from office to dinner.",
    fabric: "Wool blend suiting",
    fit: "Wide-leg fit",
    accent: "#72806c",
    image: "from-[#d5d1c8] via-[#9ea08e] to-[#666f60]",
    imageUrl:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    tags: ["Editor Pick"],
  },
  {
    id: "p4",
    slug: "afterglow-knit-polo",
    name: "Afterglow Knit Polo",
    category: "Tops",
    price: 109,
    rating: 4.9,
    colors: ["Cream", "Espresso", "Marine"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Fine gauge knit polo with a neat collar and fitted body, designed to sit cleanly under tailoring.",
    fabric: "Merino-viscose blend",
    fit: "Slim fit",
    accent: "#38506b",
    image: "from-[#f0ece2] via-[#8c6a52] to-[#3b4e66]",
    imageUrl:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    tags: ["New In"],
  },
  {
    id: "p5",
    slug: "atelier-denim-overshirt",
    name: "Atelier Denim Overshirt",
    category: "Outerwear",
    price: 159,
    rating: 4.6,
    colors: ["Vintage Blue", "Ink"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A boxy overshirt in washed denim with utility pockets and clean hidden snap closures.",
    fabric: "Organic cotton denim",
    fit: "Boxy fit",
    accent: "#4f6b8d",
    image: "from-[#cad6e4] via-[#6f89a7] to-[#31445b]",
    imageUrl:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
    tags: ["Core Line"],
  },
  {
    id: "p6",
    slug: "monarch-pleated-midi-skirt",
    name: "Monarch Pleated Midi Skirt",
    category: "Bottoms",
    price: 139,
    rating: 4.8,
    colors: ["Smoke", "Rosewood"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Knife-pleated midi skirt with a fluid waistband and crisp movement through every step.",
    fabric: "Technical crepe",
    fit: "High-rise midi fit",
    accent: "#8d6b66",
    image: "from-[#efe3de] via-[#ac8883] to-[#6c4e49]",
    imageUrl:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    tags: ["Occasion"],
  },
];

export const journalPosts: JournalPost[] = [
  {
    slug: "how-to-build-a-capsule-wardrobe",
    title: "How to Build a Capsule Wardrobe That Still Feels Personal",
    category: "Styling",
    excerpt:
      "A practical system for reducing clutter without sacrificing texture, contrast, or individuality.",
    date: "March 2, 2026",
    readTime: "6 min read",
    accent: "from-[#e7dfd2] via-[#d2cabd] to-[#b9aa95]",
    imageUrl:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "behind-the-resort-linen-drop",
    title: "Behind the Resort Linen Drop",
    category: "Inside Atelier",
    excerpt:
      "Why the line started with tailoring, what changed in the fittings, and how the palette was finalized.",
    date: "February 18, 2026",
    readTime: "4 min read",
    accent: "from-[#f6ead7] via-[#efd6b3] to-[#dbbb8e]",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "fit-notes-for-wide-leg-trousers",
    title: "Fit Notes for Wide-Leg Trousers",
    category: "Guides",
    excerpt:
      "Hem length, rise, drape, and shoes: the adjustments that make wide-leg trousers look intentional.",
    date: "January 30, 2026",
    readTime: "5 min read",
    accent: "from-[#dcd8d0] via-[#a4a096] to-[#79766e]",
    imageUrl:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
  },
];

export const testimonials = [
  {
    quote:
      "The UI drew me in, the tailoring kept me. Every piece feels considered and the checkout was frictionless.",
    name: "Riya Malhotra",
    title: "Creative Director",
  },
  {
    quote:
      "It feels like an editorial store instead of a template storefront. Product pages are especially strong.",
    name: "Aditya Sen",
    title: "Brand Strategist",
  },
];

export const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Metro deliveries typically arrive within 2 to 4 business days. International dispatch takes 5 to 8 business days depending on customs processing.",
  },
  {
    question: "Can I return sale items?",
    answer:
      "Sale items can be exchanged for store credit within 7 days if they are unworn, tagged, and in original condition.",
  },
  {
    question: "Do you offer size guidance?",
    answer:
      "Every product page includes fit notes, model measurements, and garment intent. If you are between sizes, contact our styling desk for a precise recommendation.",
  },
  {
    question: "Is cash on delivery available?",
    answer:
      "Cash on delivery is available in select Indian pin codes for orders below INR 15,000. Prepaid orders receive priority dispatch.",
  },
];

export const defaultCartItems: CartEntry[] = [
  {
    product: products[0],
    size: "M",
    color: "Sand",
    quantity: 1,
  },
  {
    product: products[3],
    size: "L",
    color: "Cream",
    quantity: 2,
  },
];

export const orderDefaults = {
  shippingThreshold: 300,
  shippingFee: 18,
  taxRate: 0.06,
};

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getJournalPostBySlug(slug: string) {
  return journalPosts.find((post) => post.slug === slug);
}
