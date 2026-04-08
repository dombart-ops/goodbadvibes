"use client";

import { useState } from "react";
import { BRAND_SLUGS, BRANDS } from "@/lib/brands";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: integrate with email service (Mailchimp, ConvertKit, etc.)
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="bg-hub-bg-dark text-white py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-black mb-2">You&apos;re in!</h3>
          <p className="text-gray-400">
            Welcome to the vibe. Watch your inbox for first access to new drops.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-hub-bg-dark text-white py-16">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h3 className="text-2xl sm:text-3xl font-black mb-2">
          Join the vibe.
        </h3>
        <p className="text-gray-400 mb-6">
          Get first access to new drops, new brands, and exclusive designs.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-hub-accent"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-hub-accent text-white font-bold rounded-xl hover:bg-hub-accent/90 transition shrink-0"
          >
            Subscribe
          </button>
        </form>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {BRAND_SLUGS.map((slug) => (
            <label
              key={slug}
              className="flex items-center gap-1 text-xs text-gray-400 cursor-pointer"
            >
              <input type="checkbox" className="rounded accent-hub-accent" />
              <span>{BRANDS[slug].icon}</span>
              <span>{BRANDS[slug].name.replace("Good Bad ", "")}</span>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
