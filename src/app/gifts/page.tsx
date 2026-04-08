import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gift Finder",
  description:
    "Find the perfect funny t-shirt gift for moms, dads, nurses, teachers, dog lovers, and more.",
};

const RECIPIENTS = [
  {
    slug: "for-mom",
    label: "For Mom",
    icon: "👩‍👧‍👦",
    description: "Because she does everything and makes it look easy (or not).",
    color: "#E88BBE",
  },
  {
    slug: "for-dad",
    label: "For Dad",
    icon: "👨‍👧‍👦",
    description: "Dad jokes deserve dad shirts.",
    color: "#4A7C59",
  },
  {
    slug: "for-wife",
    label: "For Wife",
    icon: "💍",
    description: "She runs the show and you know it.",
    color: "#D4537E",
  },
  {
    slug: "for-husband",
    label: "For Husband",
    icon: "🤵",
    description: "He married up and he knows it.",
    color: "#2E86C1",
  },
  {
    slug: "for-nurse",
    label: "For a Nurse",
    icon: "🩺",
    description: "Heroes in scrubs deserve comfy tees.",
    color: "#2ECC71",
  },
  {
    slug: "for-teacher",
    label: "For a Teacher",
    icon: "📚",
    description: "They shape futures and lose markers.",
    color: "#F5C542",
  },
  {
    slug: "for-dog-lover",
    label: "For a Dog Lover",
    icon: "🐾",
    description: "Their dog is their whole personality.",
    color: "#4A90D9",
  },
  {
    slug: "for-anyone",
    label: "For Anyone",
    icon: "🍀",
    description: "Universal shirts that work for everyone.",
    color: "#E8A838",
  },
];

export default function GiftsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-black mb-3">
          Gift Finder
        </h1>
        <p className="text-hub-text-muted text-lg max-w-lg mx-auto">
          Find the perfect t-shirt for anyone in your life.
          Funny, bold, and always on point.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {RECIPIENTS.map((r) => (
          <Link
            key={r.slug}
            href={`/gifts/${r.slug}`}
            className="group flex items-center gap-4 p-6 bg-white rounded-2xl border border-hub-border hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
              style={{ backgroundColor: `${r.color}20` }}
            >
              {r.icon}
            </div>
            <div>
              <h3 className="font-black text-lg group-hover:text-hub-accent transition">
                {r.label}
              </h3>
              <p className="text-sm text-hub-text-muted">{r.description}</p>
            </div>
            <svg
              className="w-5 h-5 text-hub-text-muted group-hover:text-hub-accent ml-auto shrink-0 transition"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
