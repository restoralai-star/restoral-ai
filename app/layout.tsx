import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RestoralAI — The AI Platform That Grows Your Business",
  description:
    "An intelligent business solution suite by RestoralAI Technologies, providing advanced AI-driven tools to streamline operations, data analytics, and digital transformation.",
  openGraph: {
    title: "RestoralAI AI Portal",
    description:
      "Generate content, create images, build chatbots, automate emails, and capture leads — all from one elegant platform. Starting at just ₹100/month.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
