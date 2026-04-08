import { notFound } from "next/navigation";
import Link from "next/link";
import { BRANDS, BrandSlug } from "@/lib/brands";
import { getProductsByBrand } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const RECIPIENT_MAP: Record<
  string,
  { label: string; brands: BrandSlug[]; icon: string; description: string }
> = {
  "for-mom": {
    label: "Gifts for Mom",
    brands: ["mom", "wife"],
    icon: "👩‍👧‍👦",
    description: "Funny, sweet, and brutally honest tees for the mom in your life.",
  },
  "for-dad": {
    label: "Gifts for Dad",
    brands: ["dad", "hubby"],
    icon: "👨‍👧‍👦",
    description: "Dad jokes, dad vibes, dad shirts.",
  },
  "for-wife": {
    label: "Gifts for Wife",
    brands: ["wife", "mom"],
    icon: "💍",
    description: "For the woman who runs everything.",
  },
  "for-husband": {
    label: "Gifts for Husband",
    brands: ["hubby", "dad"],
    icon: "🤵",
    description: "He married up and he knows it.",
  },
  "for-nurse": {
    label: "Gifts for a Nurse",
    brands: ["nurse"],
    icon: "🩺",
    description: "For the hero in scrubs.",
  },
  "for-teacher": {
    label: "Gifts for a Teacher",
    brands: ["teacher"],
    icon: "📚",
    description: "Shaping futures, losing markers.",
  },
  "for-dog-lover": {
    label: "Gifts for a Dog Lover",
    brands: ["dog"],
    icon: "🐾",
    description: "Their dog is their whole personality.",
  },
  "for-anyone": {
    label: "Gifts for Anyone",
    brands: ["lucky"],
    icon: "🍀",
    description: "Universal shirts that work for everyone.",
  },
};

export function generateStaticParams() {
  return Object.keys(RECIPIENT_MAP).map((recipient) => ({ recipient }));
}

export function generateMetadata({
  params,
}: {
  params: { recipient: string };
}) {
  const config = RECIPIENT_MAP[params.recipient];
  if (!config) return {};
  return {
    title: config.label,
    description: config.description,
  };
}

export default function GiftRecipientPage({
  params,
}: {
  params: { recipient: string };
}) {
  const config = RECIPIENT_MAP[params.recipient];
  if (!config) notFound();

  const products = config.brands.flatMap((b) => getProductsByBrand(b));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <nav className="text-sm text-hub-text-muted mb-6">
        <Link href="/" className="hover:text-hub-text">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/gifts" className="hover:text-hub-text">Gifts</Link>
        <span className="mx-2">/</span>
        <span className="text-hub-text">{config.label}</span>
      </nav>

      <div className="text-center mb-10">
        <span className="text-4xl mb-2 inline-block">{config.icon}</span>
        <h1 className="text-3xl font-black">{config.label}</h1>
        <p className="text-hub-text-muted mt-1">{config.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/gifts"
          className="text-hub-accent font-bold hover:underline"
        >
          &larr; Back to Gift Finder
        </Link>
      </div>
    </div>
  );
}
