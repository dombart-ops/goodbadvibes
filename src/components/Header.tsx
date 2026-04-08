"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCart, getCartCount } from "@/lib/cart";
import { BRAND_SLUGS, BRANDS } from "@/lib/brands";

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const update = () => setCartCount(getCartCount(getCart()));
    update();
    window.addEventListener("cart-updated", update);
    return () => window.removeEventListener("cart-updated", update);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-hub-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl font-black tracking-tight">
              <span className="text-hub-accent">GOOD</span>
              <span className="text-hub-text">BAD</span>
              <span className="text-hub-text-muted">VIBES</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <div className="relative group">
              <button className="text-hub-text-muted hover:text-hub-text transition">
                Brands
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="bg-white rounded-xl shadow-xl border border-hub-border p-4 grid grid-cols-2 gap-2 w-72">
                  {BRAND_SLUGS.map((slug) => (
                    <Link
                      key={slug}
                      href={`/${slug}`}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition text-sm"
                    >
                      <span>{BRANDS[slug].icon}</span>
                      <span className="font-medium">{BRANDS[slug].name.replace("Good Bad ", "")}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link
              href="/shop"
              className="text-hub-text-muted hover:text-hub-text transition"
            >
              Shop All
            </Link>
            <Link
              href="/gifts"
              className="text-hub-text-muted hover:text-hub-text transition"
            >
              Gifts
            </Link>
            <Link
              href="/quiz"
              className="text-hub-text-muted hover:text-hub-text transition"
            >
              Quiz
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <Link
              href="/search"
              className="text-hub-text-muted hover:text-hub-text transition"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </Link>
            <Link
              href="/cart"
              className="relative text-hub-text-muted hover:text-hub-text transition"
              aria-label="Cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-hub-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-hub-text"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-hub-border bg-white">
          <div className="px-4 py-4 space-y-2">
            <Link href="/shop" className="block px-3 py-2 rounded-lg hover:bg-gray-50 font-medium" onClick={() => setMobileOpen(false)}>
              Shop All
            </Link>
            <Link href="/gifts" className="block px-3 py-2 rounded-lg hover:bg-gray-50 font-medium" onClick={() => setMobileOpen(false)}>
              Gifts
            </Link>
            <Link href="/quiz" className="block px-3 py-2 rounded-lg hover:bg-gray-50 font-medium" onClick={() => setMobileOpen(false)}>
              Quiz
            </Link>
            <div className="border-t border-hub-border pt-2 mt-2">
              <p className="px-3 py-1 text-xs font-bold text-hub-text-muted uppercase">Brands</p>
              {BRAND_SLUGS.map((slug) => (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{BRANDS[slug].icon}</span>
                  <span className="font-medium">{BRANDS[slug].name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
