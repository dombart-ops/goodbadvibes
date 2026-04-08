import { notFound } from "next/navigation";
import Link from "next/link";
import { getBrand, BRANDS, BRAND_SLUGS, BrandSlug } from "@/lib/brands";
import { getProductsByBrand } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return BRAND_SLUGS.map((brand) => ({ brand }));
}

export function generateMetadata({ params }: { params: { brand: string } }) {
  const brand = getBrand(params.brand);
  if (!brand) return {};
  return {
    title: brand.name,
    description: brand.tagline,
  };
}

export default function BrandPage({ params }: { params: { brand: string } }) {
  const brand = getBrand(params.brand);
  if (!brand) notFound();

  const products = getProductsByBrand(brand.slug);
  const goodProducts = products.filter((p) => p.side === "good");
  const badProducts = products.filter((p) => p.side === "bad");

  return (
    <>
      {/* Split hero banner */}
      <section className="relative h-64 sm:h-80 flex overflow-hidden">
        <div
          className="w-1/2 flex items-center justify-center p-6"
          style={{ backgroundColor: brand.colors.good }}
        >
          <div className="text-center text-white">
            <p className="text-sm font-bold uppercase tracking-wider opacity-80">Good</p>
            <p className="text-xl sm:text-3xl font-black">{brand.name.replace("Good Bad ", "")}</p>
            <Link
              href={`/${brand.slug}/good`}
              className="inline-block mt-3 text-sm font-bold bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
            >
              Shop Good
            </Link>
          </div>
        </div>
        <div
          className="w-1/2 flex items-center justify-center p-6"
          style={{ backgroundColor: brand.colors.bad }}
        >
          <div className="text-center text-white">
            <p className="text-sm font-bold uppercase tracking-wider opacity-80">Bad</p>
            <p className="text-xl sm:text-3xl font-black">{brand.name.replace("Good Bad ", "")}</p>
            <Link
              href={`/${brand.slug}/bad`}
              className="inline-block mt-3 text-sm font-bold bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
            >
              Shop Bad
            </Link>
          </div>
        </div>
        {/* Center icon overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-5xl sm:text-7xl drop-shadow-lg">{brand.icon}</span>
        </div>
      </section>

      {/* Brand info */}
      <section className="py-8 px-4 text-center border-b border-hub-border">
        <h1 className="text-3xl sm:text-4xl font-black">{brand.name}</h1>
        <p className="text-hub-text-muted mt-1">{brand.tagline}</p>
      </section>

      {/* All products */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-2 mb-8 justify-center">
            <Link
              href={`/${brand.slug}`}
              className="px-5 py-2 bg-hub-text text-white rounded-full font-bold text-sm"
            >
              All ({products.length})
            </Link>
            <Link
              href={`/${brand.slug}/good`}
              className="px-5 py-2 rounded-full font-bold text-sm border border-hub-border hover:border-hub-accent transition"
              style={{ color: brand.colors.good }}
            >
              Good ({goodProducts.length})
            </Link>
            <Link
              href={`/${brand.slug}/bad`}
              className="px-5 py-2 rounded-full font-bold text-sm border border-hub-border hover:border-hub-accent transition"
              style={{ color: brand.colors.bad }}
            >
              Bad ({badProducts.length})
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-xl font-black mb-6">
            If you like {brand.name}, you might also like...
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {brand.relatedBrands.map((slug) => {
              const related = BRANDS[slug];
              return (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  className="flex items-center gap-2 px-6 py-3 bg-white rounded-xl border border-hub-border hover:shadow-md transition font-medium"
                >
                  <span className="text-xl">{related.icon}</span>
                  <span>{related.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
