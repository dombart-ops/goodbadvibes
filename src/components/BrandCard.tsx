import Link from "next/link";
import { Brand } from "@/lib/brands";

export default function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link
      href={`/${brand.slug}`}
      className="group relative block rounded-2xl overflow-hidden aspect-[4/3] hover:scale-[1.02] transition-transform"
    >
      {/* Split background */}
      <div className="absolute inset-0 flex">
        <div
          className="w-1/2 transition-all group-hover:w-[45%]"
          style={{ backgroundColor: brand.colors.good }}
        />
        <div
          className="w-1/2 transition-all group-hover:w-[55%]"
          style={{ backgroundColor: brand.colors.bad }}
        />
      </div>

      {/* Content overlay */}
      <div className="relative h-full flex flex-col items-center justify-center text-white p-4">
        <span className="text-3xl mb-2">{brand.icon}</span>
        <h3 className="text-lg sm:text-xl font-black text-center leading-tight tracking-tight drop-shadow-lg">
          {brand.name.split(" ").map((word, i) => (
            <span key={i}>
              {i > 0 && " "}
              {word}
            </span>
          ))}
        </h3>
        <p className="text-xs sm:text-sm text-white/80 mt-1 text-center drop-shadow">
          {brand.tagline}
        </p>

        {/* Hover peek slogans */}
        <div className="absolute inset-0 flex opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-1/2 flex items-end justify-center p-3">
            <span className="text-[10px] sm:text-xs text-white/90 font-medium text-center bg-black/20 rounded-lg px-2 py-1 backdrop-blur-sm">
              &ldquo;{brand.slogans.good[0]}&rdquo;
            </span>
          </div>
          <div className="w-1/2 flex items-end justify-center p-3">
            <span className="text-[10px] sm:text-xs text-white/90 font-medium text-center bg-black/20 rounded-lg px-2 py-1 backdrop-blur-sm">
              &ldquo;{brand.slogans.bad[0]}&rdquo;
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
