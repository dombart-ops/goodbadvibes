"use client";

import { useState } from "react";
import { ALL_PRODUCTS } from "@/lib/products";
import { BRAND_SLUGS, BRANDS, BrandSlug, Side } from "@/lib/brands";
import ProductCard from "@/components/ProductCard";

type SortOption = "newest" | "price-low" | "price-high";

export default function ShopPage() {
  const [brandFilter, setBrandFilter] = useState<BrandSlug | "all">("all");
  const [sideFilter, setSideFilter] = useState<Side | "all">("all");
  const [sort, setSort] = useState<SortOption>("newest");

  let filtered = ALL_PRODUCTS;
  if (brandFilter !== "all") {
    filtered = filtered.filter((p) => p.brand === brandFilter);
  }
  if (sideFilter !== "all") {
    filtered = filtered.filter((p) => p.side === sideFilter);
  }

  if (sort === "price-low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl sm:text-4xl font-black mb-2">Shop All</h1>
      <p className="text-hub-text-muted mb-8">
        {filtered.length} products across {brandFilter === "all" ? "all brands" : BRANDS[brandFilter].name}
      </p>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        {/* Brand filter */}
        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value as BrandSlug | "all")}
          className="px-4 py-2 rounded-lg border border-hub-border text-sm font-medium bg-white"
        >
          <option value="all">All Brands</option>
          {BRAND_SLUGS.map((slug) => (
            <option key={slug} value={slug}>
              {BRANDS[slug].name}
            </option>
          ))}
        </select>

        {/* Side filter */}
        <select
          value={sideFilter}
          onChange={(e) => setSideFilter(e.target.value as Side | "all")}
          className="px-4 py-2 rounded-lg border border-hub-border text-sm font-medium bg-white"
        >
          <option value="all">Good &amp; Bad</option>
          <option value="good">Good Side</option>
          <option value="bad">Bad Side</option>
        </select>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="px-4 py-2 rounded-lg border border-hub-border text-sm font-medium bg-white"
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-hub-text-muted py-12">
          No products match your filters.
        </p>
      )}
    </div>
  );
}
