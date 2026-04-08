import Link from "next/link";
import { BRANDS, BRAND_SLUGS } from "@/lib/brands";
import { getTrendingProducts } from "@/lib/products";
import BrandCard from "@/components/BrandCard";
import ProductCard from "@/components/ProductCard";
import EmailSignup from "@/components/EmailSignup";

const GIFT_PILLS = [
  { label: "Mom", href: "/gifts/for-mom", icon: "👩‍👧‍👦" },
  { label: "Dad", href: "/gifts/for-dad", icon: "👨‍👧‍👦" },
  { label: "Wife", href: "/gifts/for-wife", icon: "💍" },
  { label: "Husband", href: "/gifts/for-husband", icon: "🤵" },
  { label: "Nurse", href: "/gifts/for-nurse", icon: "🩺" },
  { label: "Teacher", href: "/gifts/for-teacher", icon: "📚" },
  { label: "Dog Lover", href: "/gifts/for-dog-lover", icon: "🐾" },
  { label: "Anyone", href: "/gifts/for-anyone", icon: "🍀" },
];

export default function HomePage() {
  const trending = getTrendingProducts();

  return (
    <>
      {/* HERO — Brand Wall */}
      <section className="py-12 sm:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-3">
              Pick your <span className="text-hub-accent">side</span>.
            </h1>
            <p className="text-hub-text-muted text-lg max-w-xl mx-auto">
              T-shirts for every personality. 8 brands, one store.
              Everyone&apos;s a little good and a little bad.
            </p>
          </div>

          {/* Brand Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRAND_SLUGS.map((slug) => (
              <BrandCard key={slug} brand={BRANDS[slug]} />
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-black">Trending now</h2>
            <Link
              href="/shop"
              className="text-hub-accent font-bold text-sm hover:underline"
            >
              Shop all &rarr;
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible sm:pb-0">
            {trending.slice(0, 8).map((product) => (
              <div
                key={product.id}
                className="min-w-[260px] snap-start sm:min-w-0"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GIFT FINDER */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-3">
            Find the perfect gift
          </h2>
          <p className="text-hub-text-muted mb-6">Shopping for a...</p>
          <div className="flex flex-wrap justify-center gap-3">
            {GIFT_PILLS.map((pill) => (
              <Link
                key={pill.label}
                href={pill.href}
                className="flex items-center gap-2 px-5 py-3 bg-white rounded-full border border-hub-border hover:border-hub-accent hover:shadow-md transition font-medium text-sm"
              >
                <span>{pill.icon}</span>
                {pill.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUIZ CTA */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-r from-hub-accent to-orange-600 rounded-3xl p-8 sm:p-12 text-white text-center overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-4xl font-black mb-3">
                Think you know which side you&apos;re on?
              </h2>
              <p className="text-white/80 mb-6 max-w-lg mx-auto">
                Take the Good Bad Quiz. Find out which brands match your personality
                &mdash; and whether you&apos;re more good or more bad.
              </p>
              <Link
                href="/quiz"
                className="inline-block bg-white text-hub-accent font-bold px-8 py-4 rounded-xl hover:bg-white/90 transition text-lg"
              >
                Take the Quiz
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>
        </div>
      </section>

      {/* EMAIL SIGNUP */}
      <EmailSignup />
    </>
  );
}
