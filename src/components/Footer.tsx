import Link from "next/link";
import { BRAND_SLUGS, BRANDS } from "@/lib/brands";

export default function Footer() {
  return (
    <footer className="bg-hub-bg-dark text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-black mb-2">
              <span className="text-hub-accent">GOOD</span>BAD
              <span className="text-gray-400">VIBES</span>
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Pick your side. Wear your personality.
            </p>
            <p className="text-gray-500 text-xs">
              A Rusty Roof Media brand
            </p>
          </div>

          {/* Brands */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">
              Brands
            </h4>
            <ul className="space-y-2">
              {BRAND_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/${slug}`}
                    className="text-gray-300 hover:text-white text-sm transition flex items-center gap-1.5"
                  >
                    <span className="text-xs">{BRANDS[slug].icon}</span>
                    {BRANDS[slug].name.replace("Good Bad ", "")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">
              Shop
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="text-gray-300 hover:text-white text-sm transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/gifts" className="text-gray-300 hover:text-white text-sm transition">
                  Gift Finder
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="text-gray-300 hover:text-white text-sm transition">
                  Take the Quiz
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-gray-300 hover:text-white text-sm transition">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">
              Info
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white text-sm transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/about#faq" className="text-gray-300 hover:text-white text-sm transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/about#returns" className="text-gray-300 hover:text-white text-sm transition">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/about#contact" className="text-gray-300 hover:text-white text-sm transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} GoodBadVibes. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="/about#privacy" className="hover:text-gray-300 transition">
              Privacy
            </Link>
            <Link href="/about#terms" className="hover:text-gray-300 transition">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
