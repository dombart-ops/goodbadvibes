import { notFound } from "next/navigation";
import Link from "next/link";
import { getBrand, BRAND_SLUGS, type Side } from "@/lib/brands";
import { getProductsByBrandAndSide } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  const params: { brand: string; side: string }[] = [];
  for (const brand of BRAND_SLUGS) {
    params.push({ brand, side: "good" });
    params.push({ brand, side: "bad" });
  }
  return params;
}

export function generateMetadata({
  params,
}: {
  params: { brand: string; side: string };
}) {
  const brand = getBrand(params.brand);
  if (!brand) return {};
  const sideLabel = params.side === "good" ? "Good" : "Bad";
  return {
    title: `${sideLabel} ${brand.name.replace("Good Bad ", "")} — ${brand.name}`,
    description: `Shop ${sideLabel} ${brand.name.replace("Good Bad ", "")} t-shirts.`,
  };
}

export default function BrandSidePage({
  params,
}: {
  params: { brand: string; side: string };
}) {
  const brand = getBrand(params.brand);
  const side = params.side as Side;
  if (!brand || (side !== "good" && side !== "bad")) notFound();

  const products = getProductsByBrandAndSide(brand.slug, side);
  const sideColor = side === "good" ? brand.colors.good : brand.colors.bad;
  const sideLabel = side === "good" ? "Good" : "Bad";
  const brandShort = brand.name.replace("Good Bad ", "");

  return (
    <>
      {/* Header */}
      <section
        className="py-16 px-4 text-center text-white"
        style={{ backgroundColor: sideColor }}
      >
        <span className="text-4xl mb-2 inline-block">{brand.icon}</span>
        <h1 className="text-3xl sm:text-4xl font-black">
          {sideLabel} {brandShort}
        </h1>
        <p className="text-white/80 mt-2 max-w-md mx-auto">
          {side === "good"
            ? brand.designDirection.good.split(".")[0]
            : brand.designDirection.bad.split(".")[0]}
        </p>
      </section>

      {/* Navigation */}
      <section className="py-4 px-4 border-b border-hub-border">
        <div className="max-w-7xl mx-auto flex gap-2 justify-center">
          <Link
            href={`/${brand.slug}`}
            className="px-5 py-2 rounded-full font-bold text-sm border border-hub-border hover:border-hub-accent transition"
          >
            All
          </Link>
          <Link
            href={`/${brand.slug}/good`}
            className={`px-5 py-2 rounded-full font-bold text-sm ${
              side === "good"
                ? "text-white"
                : "border border-hub-border hover:border-hub-accent"
            }`}
            style={
              side === "good"
                ? { backgroundColor: brand.colors.good }
                : { color: brand.colors.good }
            }
          >
            Good
          </Link>
          <Link
            href={`/${brand.slug}/bad`}
            className={`px-5 py-2 rounded-full font-bold text-sm ${
              side === "bad"
                ? "text-white"
                : "border border-hub-border hover:border-hub-accent"
            }`}
            style={
              side === "bad"
                ? { backgroundColor: brand.colors.bad }
                : { color: brand.colors.bad }
            }
          >
            Bad
          </Link>
        </div>
      </section>

      {/* Products */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {products.length === 0 && (
            <p className="text-center text-hub-text-muted py-12">
              No products yet. Check back soon!
            </p>
          )}
        </div>
      </section>
    </>
  );
}
