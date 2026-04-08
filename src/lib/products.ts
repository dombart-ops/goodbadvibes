import { BrandSlug, Side } from "./brands";

export interface Product {
  id: string;
  brand: BrandSlug;
  side: Side;
  slogan: string;
  slug: string;
  tier: "basic" | "illustrated";
  price: number;
  colors: string[];
  sizes: string[];
  mockupUrl: string;
  tags: string[];
  isFeatured: boolean;
  isTrending: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Generate mock products from slogans for MVP
import { BRANDS, BRAND_SLUGS } from "./brands";

const AVAILABLE_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];

const COLOR_MAP: Record<BrandSlug, { good: string[]; bad: string[] }> = {
  lucky: {
    good: ["White", "Gold", "Natural"],
    bad: ["Black", "Dark Red", "Charcoal"],
  },
  dog: {
    good: ["White", "Light Blue", "Heather Blue"],
    bad: ["Black", "Red", "Dark Grey"],
  },
  mom: {
    good: ["White", "Pink", "Lavender"],
    bad: ["Black", "Purple", "Dark Heather"],
  },
  dad: {
    good: ["White", "Sage", "Forest Green"],
    bad: ["Navy", "Dark Grey", "Black"],
  },
  wife: {
    good: ["White", "Pink", "Soft Rose"],
    bad: ["Black", "Red", "Dark Heather"],
  },
  hubby: {
    good: ["White", "Steel Blue", "Light Grey"],
    bad: ["Navy", "Brown", "Black"],
  },
  nurse: {
    good: ["White", "Mint", "Teal"],
    bad: ["Black", "Dark Teal", "Charcoal"],
  },
  teacher: {
    good: ["White", "Gold", "Light Yellow"],
    bad: ["Black", "Charcoal", "Dark Navy"],
  },
};

function generateProducts(): Product[] {
  const products: Product[] = [];

  for (const slug of BRAND_SLUGS) {
    const brand = BRANDS[slug];
    const sides: Side[] = ["good", "bad"];

    for (const side of sides) {
      // Take first 5 slogans per side for MVP (80 total)
      const slogans = brand.slogans[side].slice(0, 5);
      slogans.forEach((slogan, i) => {
        const prefix = `${slug.toUpperCase()}-${side === "good" ? "G" : "B"}`;
        const id = `${prefix}-${String(i + 1).padStart(2, "0")}`;
        products.push({
          id,
          brand: slug,
          side,
          slogan,
          slug: `${slug}-${side}-${slugify(slogan)}`,
          tier: "basic",
          price: side === "good" ? 28.99 : 29.99,
          colors: COLOR_MAP[slug][side],
          sizes: AVAILABLE_SIZES,
          mockupUrl: `/mockups/${id}.png`,
          tags: [slug, side, `${side} ${slug}`, slogan.toLowerCase()],
          isFeatured: i === 0,
          isTrending: i < 2,
        });
      });
    }
  }

  return products;
}

export const ALL_PRODUCTS = generateProducts();

export function getProductsByBrand(brand: BrandSlug): Product[] {
  return ALL_PRODUCTS.filter((p) => p.brand === brand);
}

export function getProductsByBrandAndSide(
  brand: BrandSlug,
  side: Side
): Product[] {
  return ALL_PRODUCTS.filter((p) => p.brand === brand && p.side === side);
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return ALL_PRODUCTS.filter((p) => p.isFeatured);
}

export function getTrendingProducts(): Product[] {
  return ALL_PRODUCTS.filter((p) => p.isTrending);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return ALL_PRODUCTS.filter(
    (p) =>
      p.slogan.toLowerCase().includes(q) ||
      p.brand.includes(q) ||
      p.tags.some((t) => t.includes(q))
  );
}
