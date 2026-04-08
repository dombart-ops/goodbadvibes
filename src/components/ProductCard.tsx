import Link from "next/link";
import { Product } from "@/lib/products";
import { BRANDS } from "@/lib/brands";

export default function ProductCard({ product }: { product: Product }) {
  const brand = BRANDS[product.brand];
  const sideColor = product.side === "good" ? brand.colors.good : brand.colors.bad;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-hub-border hover:shadow-lg transition-all hover:-translate-y-1"
    >
      {/* Mockup area */}
      <div className="relative aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
        {/* Placeholder — shows slogan as design preview */}
        <div
          className="w-full h-full flex items-center justify-center p-8"
          style={{ background: `linear-gradient(135deg, ${brand.colors.good}15, ${brand.colors.bad}15)` }}
        >
          <div className="w-48 h-56 bg-gray-200 rounded-lg shadow-inner flex items-center justify-center p-4 relative">
            {/* T-shirt silhouette placeholder */}
            <p
              className="text-center font-black text-sm leading-tight"
              style={{ color: sideColor }}
            >
              {product.slogan}
            </p>
          </div>
        </div>

        {/* Badge */}
        <span
          className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full text-white"
          style={{ backgroundColor: sideColor }}
        >
          {product.side === "good" ? "Good" : "Bad"} {brand.name.replace("Good Bad ", "")}
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="font-bold text-sm text-hub-text leading-snug group-hover:text-hub-accent transition line-clamp-2">
          &ldquo;{product.slogan}&rdquo;
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-hub-accent font-bold">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs text-hub-text-muted flex items-center gap-1">
            {brand.icon} {brand.name.replace("Good Bad ", "")}
          </span>
        </div>
      </div>
    </Link>
  );
}
