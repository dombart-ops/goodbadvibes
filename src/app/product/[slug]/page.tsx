"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getProductBySlug, ALL_PRODUCTS } from "@/lib/products";
import { BRANDS } from "@/lib/brands";
import { addToCart } from "@/lib/cart";
import ProductCard from "@/components/ProductCard";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-black mb-2">Product not found</h1>
        <Link href="/shop" className="text-hub-accent hover:underline">
          Back to shop
        </Link>
      </div>
    );
  }

  const brand = BRANDS[product.brand];
  const sideColor = product.side === "good" ? brand.colors.good : brand.colors.bad;
  const sideLabel = product.side === "good" ? "Good" : "Bad";
  const brandShort = brand.name.replace("Good Bad ", "");

  // Related products: same brand + related brands
  const related = ALL_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.brand === product.brand ||
        brand.relatedBrands.includes(p.brand))
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto px-4 py-4 text-sm text-hub-text-muted">
        <Link href="/" className="hover:text-hub-text">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/${brand.slug}`} className="hover:text-hub-text">{brand.name}</Link>
        <span className="mx-2">/</span>
        <Link href={`/${brand.slug}/${product.side}`} className="hover:text-hub-text">
          {sideLabel} {brandShort}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-hub-text">&ldquo;{product.slogan}&rdquo;</span>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product image */}
          <div
            className="aspect-square rounded-2xl flex items-center justify-center p-12"
            style={{
              background: `linear-gradient(135deg, ${brand.colors.good}15, ${brand.colors.bad}15)`,
            }}
          >
            <div className="w-full max-w-sm aspect-[3/4] bg-gray-200 rounded-xl shadow-inner flex items-center justify-center p-8">
              <p
                className="text-center font-black text-xl leading-tight"
                style={{ color: sideColor }}
              >
                {product.slogan}
              </p>
            </div>
          </div>

          {/* Product info */}
          <div>
            {/* Brand badge */}
            <div className="flex items-center gap-2 mb-4">
              <span
                className="text-xs font-bold px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: sideColor }}
              >
                {sideLabel} {brandShort}
              </span>
              <span className="text-sm text-hub-text-muted">
                {brand.icon} {brand.name}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black mb-2">
              &ldquo;{product.slogan}&rdquo;
            </h1>
            <p className="text-3xl font-black text-hub-accent mb-6">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-hub-text-muted mb-6">
              Bella+Canvas 3001 Unisex Staple T-Shirt. Soft cotton, true to size.
              Machine washable. Printed on demand — made just for you.
            </p>

            {/* Color selector */}
            <div className="mb-6">
              <p className="font-bold text-sm mb-2">
                Color {selectedColor && `— ${selectedColor}`}
              </p>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                      selectedColor === color
                        ? "border-hub-accent bg-hub-accent/10 text-hub-accent"
                        : "border-hub-border hover:border-hub-accent"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-6">
              <p className="font-bold text-sm mb-2">
                Size {selectedSize && `— ${selectedSize}`}
              </p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg text-sm font-bold border transition ${
                      selectedSize === size
                        ? "border-hub-accent bg-hub-accent/10 text-hub-accent"
                        : "border-hub-border hover:border-hub-accent"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="font-bold text-sm mb-2">Quantity</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-hub-border hover:border-hub-accent transition font-bold"
                >
                  -
                </button>
                <span className="font-bold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-hub-border hover:border-hub-accent transition font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize || !selectedColor}
              className={`w-full py-4 rounded-xl font-bold text-lg transition ${
                added
                  ? "bg-green-500 text-white"
                  : !selectedSize || !selectedColor
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-hub-accent text-white hover:bg-hub-accent/90"
              }`}
            >
              {added
                ? "Added to cart!"
                : !selectedSize || !selectedColor
                ? "Select size & color"
                : "Add to Cart"}
            </button>

            {/* Gift CTA */}
            <Link
              href="/gifts"
              className="block text-center mt-3 text-sm text-hub-text-muted hover:text-hub-accent transition"
            >
              Buying as a gift? Check our Gift Finder
            </Link>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xl font-black mb-6">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
