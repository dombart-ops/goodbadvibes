import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: {
    default: "GoodBadVibes — Pick Your Side",
    template: "%s | GoodBadVibes",
  },
  description:
    "T-shirts for every personality. 8 brands, one store. Shop funny, bold, and relatable tees for moms, dads, nurses, teachers, dog lovers, and more.",
  keywords: [
    "funny t-shirts",
    "personality shirts",
    "good bad",
    "mom shirts",
    "dad shirts",
    "nurse shirts",
    "teacher shirts",
    "dog lover shirts",
    "gift shirts",
  ],
  openGraph: {
    title: "GoodBadVibes — Pick Your Side",
    description:
      "T-shirts for every personality. 8 brands, one store.",
    siteName: "GoodBadVibes",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
