import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_SLUGS, BRANDS } from "@/lib/brands";

export const metadata: Metadata = {
  title: "About",
  description: "About GoodBadVibes — the home of personality-driven t-shirts.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl sm:text-4xl font-black mb-6">
        About GoodBadVibes
      </h1>

      <div className="prose prose-lg max-w-none">
        <p className="text-hub-text-muted text-lg leading-relaxed">
          Everyone&apos;s a little good and a little bad. We celebrate both sides
          with t-shirts that are funny, bold, and always on point.
        </p>

        <p className="text-hub-text-muted leading-relaxed mt-4">
          GoodBadVibes is the home of {BRAND_SLUGS.length} personality-driven
          brands, each capturing the duality of a different part of life. Whether
          you&apos;re a dog owner, a nurse, a mom, a dad, or just someone who
          thinks they&apos;re lucky — we&apos;ve got a shirt for both your best
          and worst moments.
        </p>

        <h2 className="text-xl font-black mt-10 mb-4">Our Brands</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {BRAND_SLUGS.map((slug) => {
            const brand = BRANDS[slug];
            return (
              <Link
                key={slug}
                href={`/${slug}`}
                className="flex items-center gap-3 p-4 rounded-xl border border-hub-border hover:shadow-md transition"
              >
                <span className="text-2xl">{brand.icon}</span>
                <div>
                  <p className="font-bold">{brand.name}</p>
                  <p className="text-sm text-hub-text-muted">{brand.tagline}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <h2 id="faq" className="text-xl font-black mt-10 mb-4">FAQ</h2>

        <div className="space-y-4">
          <div>
            <h3 className="font-bold">What are the shirts made of?</h3>
            <p className="text-hub-text-muted text-sm">
              All shirts are Bella+Canvas 3001 Unisex Staple T-Shirts — 100%
              ring-spun cotton, soft and comfortable.
            </p>
          </div>
          <div>
            <h3 className="font-bold">How does shipping work?</h3>
            <p className="text-hub-text-muted text-sm">
              All products are printed on demand by Printful and shipped directly
              to you. Standard shipping is 5-7 business days.
            </p>
          </div>
          <div>
            <h3 className="font-bold">Can I buy from multiple brands in one order?</h3>
            <p className="text-hub-text-muted text-sm">
              Yes! One cart, one checkout, no matter how many brands you shop.
            </p>
          </div>
          <div>
            <h3 className="font-bold">Do you offer refunds?</h3>
            <p className="text-hub-text-muted text-sm">
              Since every item is made to order, we can&apos;t accept returns for
              change of mind. If there&apos;s a quality issue, we&apos;ll make it
              right.
            </p>
          </div>
        </div>

        <h2 id="returns" className="text-xl font-black mt-10 mb-4">Returns</h2>
        <p className="text-hub-text-muted text-sm">
          Products are made to order — we don&apos;t accept returns unless
          there&apos;s a defect or quality issue. Contact us and we&apos;ll sort
          it out.
        </p>

        <h2 id="contact" className="text-xl font-black mt-10 mb-4">Contact</h2>
        <p className="text-hub-text-muted text-sm">
          Email us at{" "}
          <a href="mailto:hello@goodbadvibes.com" className="text-hub-accent hover:underline">
            hello@goodbadvibes.com
          </a>
        </p>

        <h2 id="privacy" className="text-xl font-black mt-10 mb-4">Privacy</h2>
        <p className="text-hub-text-muted text-sm">
          We collect only what&apos;s needed to process your order. We don&apos;t
          sell your data. Payment processing is handled securely by Stripe.
        </p>

        <h2 id="terms" className="text-xl font-black mt-10 mb-4">Terms</h2>
        <p className="text-hub-text-muted text-sm">
          By purchasing from GoodBadVibes, you agree that all sales are final for
          made-to-order products, except in cases of defects. All designs are
          original and owned by Rusty Roof Media.
        </p>

        <div className="mt-12 pt-8 border-t border-hub-border text-center">
          <p className="text-sm text-hub-text-muted">
            A <strong>Rusty Roof Media</strong> brand
          </p>
        </div>
      </div>
    </div>
  );
}
