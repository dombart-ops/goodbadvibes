"use client";

import { useState } from "react";
import { searchProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { BRAND_SLUGS, BRANDS } from "@/lib/brands";
import Link from "next/link";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const results = query.length >= 2 ? searchProducts(query) : [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black mb-6 text-center">Search</h1>

      <div className="max-w-xl mx-auto mb-8">
        <div className="relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-hub-text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search slogans, brands, vibes..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-hub-border text-lg focus:outline-none focus:ring-2 focus:ring-hub-accent bg-white"
            autoFocus
          />
        </div>
      </div>

      {query.length >= 2 && (
        <p className="text-sm text-hub-text-muted mb-6 text-center">
          {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
        </p>
      )}

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : query.length >= 2 ? (
        <div className="text-center py-12 text-hub-text-muted">
          <p className="mb-4">No products found. Try a different search.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {BRAND_SLUGS.map((slug) => (
              <button
                key={slug}
                onClick={() => setQuery(slug)}
                className="px-3 py-1 rounded-full border border-hub-border text-sm hover:border-hub-accent transition"
              >
                {BRANDS[slug].icon} {slug}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-hub-text-muted mb-4">
            Try searching for a brand, slogan, or keyword.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["mom", "nurse", "dad jokes", "coffee", "dog", "lucky"].map(
              (term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 rounded-full bg-white border border-hub-border text-sm font-medium hover:border-hub-accent transition"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
