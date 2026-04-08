"use client";

import { useState } from "react";
import Link from "next/link";
import { BRANDS, BrandSlug } from "@/lib/brands";
import { getProductsByBrandAndSide, Product } from "@/lib/products";

interface Question {
  question: string;
  options: { text: string; scores: Partial<Record<BrandSlug, number>>; badPoints: number }[];
}

const QUESTIONS: Question[] = [
  {
    question: "It's Saturday morning. What are you doing?",
    options: [
      { text: "Walking the dog before anyone else is up", scores: { dog: 3, dad: 1 }, badPoints: 0 },
      { text: "Making pancakes for the kids", scores: { mom: 2, dad: 2 }, badPoints: 0 },
      { text: "Still in bed, phone in hand", scores: { hubby: 2, wife: 1 }, badPoints: 2 },
      { text: "Prepping lesson plans (yes, on a Saturday)", scores: { teacher: 3, nurse: 1 }, badPoints: 0 },
      { text: "Buying a lottery ticket", scores: { lucky: 3 }, badPoints: 1 },
    ],
  },
  {
    question: "Your friend cancels plans. Your reaction?",
    options: [
      { text: "Relief. Pants off, couch time.", scores: { hubby: 2, dad: 2 }, badPoints: 3 },
      { text: "Text them a passive-aggressive 'no worries!'", scores: { wife: 3, mom: 1 }, badPoints: 2 },
      { text: "Already at the park with the dog anyway", scores: { dog: 3 }, badPoints: 0 },
      { text: "Use the free time to catch up on charting", scores: { nurse: 3 }, badPoints: 1 },
      { text: "This was the universe telling me to stay home", scores: { lucky: 2, teacher: 1 }, badPoints: 1 },
    ],
  },
  {
    question: "Pick a drink.",
    options: [
      { text: "Coffee. Black. Fourth cup.", scores: { nurse: 3, teacher: 2, mom: 1 }, badPoints: 2 },
      { text: "Wine. Don't judge me.", scores: { mom: 2, wife: 2 }, badPoints: 3 },
      { text: "Whatever's on sale at the gas station", scores: { dad: 2, hubby: 2 }, badPoints: 2 },
      { text: "Water with lemon. I'm thriving.", scores: { nurse: 1, wife: 1 }, badPoints: 0 },
      { text: "The dog's water bowl is looking pretty clean...", scores: { dog: 3 }, badPoints: 3 },
    ],
  },
  {
    question: "Someone asks for advice. You...",
    options: [
      { text: "Give a detailed, compassionate response", scores: { nurse: 3, teacher: 2 }, badPoints: 0 },
      { text: "Say 'have you tried turning it off and on again?'", scores: { dad: 2, hubby: 2 }, badPoints: 2 },
      { text: "Share a personal story that's way too relatable", scores: { mom: 3, wife: 1 }, badPoints: 1 },
      { text: "Send them a link to Google", scores: { teacher: 2 }, badPoints: 3 },
      { text: "Flip a coin and tell them what it says", scores: { lucky: 3 }, badPoints: 2 },
    ],
  },
  {
    question: "Your pet destroys something expensive. You...",
    options: [
      { text: "Take a photo and post it. Content is content.", scores: { dog: 3, lucky: 1 }, badPoints: 2 },
      { text: "Blame someone else in the house", scores: { hubby: 2, wife: 2 }, badPoints: 3 },
      { text: "Add it to the list of things I've spent money on that I didn't need to", scores: { mom: 2, dad: 2 }, badPoints: 1 },
      { text: "I don't have a pet, I have 30 students", scores: { teacher: 3 }, badPoints: 1 },
      { text: "Sigh. At least nobody's in the ER.", scores: { nurse: 3 }, badPoints: 1 },
    ],
  },
  {
    question: "What's your superpower?",
    options: [
      { text: "I can function on 3 hours of sleep", scores: { nurse: 3, mom: 2 }, badPoints: 1 },
      { text: "I remember every birthday, appointment, and grudge", scores: { wife: 3, mom: 1 }, badPoints: 1 },
      { text: "I can fix anything (or make it worse trying)", scores: { dad: 3, hubby: 1 }, badPoints: 2 },
      { text: "I can get any dog to trust me", scores: { dog: 3 }, badPoints: 0 },
      { text: "I find parking spots instantly", scores: { lucky: 3 }, badPoints: 0 },
      { text: "I can explain anything to anyone", scores: { teacher: 3 }, badPoints: 0 },
    ],
  },
];

interface QuizResult {
  primaryBrand: BrandSlug;
  secondaryBrand: BrandSlug | null;
  isMoreBad: boolean;
  badPercent: number;
}

function calculateResult(
  answers: number[]
): QuizResult {
  const brandScores: Record<string, number> = {};
  let totalBadPoints = 0;
  let maxBadPoints = 0;

  answers.forEach((answerIdx, qIdx) => {
    const option = QUESTIONS[qIdx].options[answerIdx];
    for (const [brand, score] of Object.entries(option.scores)) {
      brandScores[brand] = (brandScores[brand] || 0) + (score || 0);
    }
    totalBadPoints += option.badPoints;
    maxBadPoints += 3;
  });

  const sorted = Object.entries(brandScores).sort((a, b) => b[1] - a[1]);
  const primaryBrand = (sorted[0]?.[0] || "lucky") as BrandSlug;
  const secondaryBrand =
    sorted[1] && sorted[1][1] > 2
      ? (sorted[1][0] as BrandSlug)
      : null;
  const badPercent = Math.round((totalBadPoints / maxBadPoints) * 100);

  return {
    primaryBrand,
    secondaryBrand,
    isMoreBad: badPercent > 50,
    badPercent,
  };
}

export default function QuizPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);

  const handleAnswer = (optionIdx: number) => {
    const newAnswers = [...answers, optionIdx];
    setAnswers(newAnswers);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setResult(calculateResult(newAnswers));
    }
  };

  const restart = () => {
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
  };

  // Result screen
  if (result) {
    const brand = BRANDS[result.primaryBrand];
    const side = result.isMoreBad ? "bad" : "good";
    const sideLabel = result.isMoreBad ? "Bad" : "Good";
    const brandShort = brand.name.replace("Good Bad ", "");
    const sideColor = result.isMoreBad ? brand.colors.bad : brand.colors.good;
    const recommended = getProductsByBrandAndSide(result.primaryBrand, side).slice(0, 3);

    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <p className="text-sm font-bold text-hub-text-muted uppercase tracking-wider mb-4">
          Your result
        </p>

        <div
          className="rounded-3xl p-8 text-white mb-8"
          style={{ backgroundColor: sideColor }}
        >
          <span className="text-5xl mb-4 inline-block">{brand.icon}</span>
          <h1 className="text-3xl sm:text-4xl font-black mb-2">
            You&apos;re a {sideLabel} {brandShort}
          </h1>
          <p className="text-white/80">
            {result.badPercent}% bad &middot; {100 - result.badPercent}% good
          </p>
          {result.secondaryBrand && (
            <p className="text-white/70 mt-2 text-sm">
              With a splash of {BRANDS[result.secondaryBrand].icon}{" "}
              {BRANDS[result.secondaryBrand].name}
            </p>
          )}
        </div>

        {/* Sample slogan */}
        <p className="text-lg font-bold mb-8">
          &ldquo;{brand.slogans[side][0]}&rdquo;
        </p>

        {/* Recommended products */}
        {recommended.length > 0 && (
          <div className="mb-8">
            <h2 className="font-black text-lg mb-4">
              Shirts picked for you:
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {recommended.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.slug}`}
                  className="block p-4 bg-white rounded-xl border border-hub-border hover:shadow-md transition text-left"
                >
                  <p className="font-bold text-sm" style={{ color: sideColor }}>
                    &ldquo;{p.slogan}&rdquo;
                  </p>
                  <p className="text-hub-accent font-bold mt-1">
                    ${p.price.toFixed(2)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={`/${result.primaryBrand}/${side}`}
            className="px-6 py-3 bg-hub-accent text-white font-bold rounded-xl hover:bg-hub-accent/90 transition"
          >
            Shop {sideLabel} {brandShort}
          </Link>
          <button
            onClick={restart}
            className="px-6 py-3 border border-hub-border rounded-xl font-bold hover:border-hub-accent transition"
          >
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz questions
  const question = QUESTIONS[currentQ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-hub-text-muted mb-2">
          <span>Question {currentQ + 1} of {QUESTIONS.length}</span>
          <span>{Math.round(((currentQ) / QUESTIONS.length) * 100)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-hub-accent rounded-full transition-all"
            style={{ width: `${(currentQ / QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-black mb-8 text-center">
        {question.question}
      </h2>

      <div className="space-y-3">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            className="w-full text-left p-5 bg-white rounded-xl border border-hub-border hover:border-hub-accent hover:shadow-md transition font-medium"
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}
