import Link from "next/link";
import { ArrowRight, Sparkles, Star, Check } from "lucide-react";
import { HERO_TRUST } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div className="container-content pt-16 pb-10 text-center sm:pt-24">
        <div className="mx-auto inline-flex animate-fade-up items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-1.5 text-xs font-medium text-ink-soft shadow-soft backdrop-blur">
          <Sparkles size={13} className="text-brand-500" />
          India&apos;s Premier AI Business Suite
        </div>

        <h1
          className="mx-auto mt-7 max-w-4xl animate-fade-up font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-7xl"
          style={{ animationDelay: "60ms" }}
        >
          The AI Platform That
          <br />
          <span className="text-brand-600">Grows Your Business</span>
        </h1>

        <p
          className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-ink-muted"
          style={{ animationDelay: "120ms" }}
        >
          Generate content, create images, build chatbots, automate emails, and
          capture leads — all from one elegant platform. Starting at just
          ₹100/month.
        </p>

        <div
          className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "180ms" }}
        >
          <Link href="/checkout" className="btn-primary group w-full sm:w-auto">
            Start for ₹100/month
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <a href="#pricing" className="btn-secondary w-full sm:w-auto">
            View Plans
          </a>
        </div>

        <div
          className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-muted"
          style={{ animationDelay: "240ms" }}
        >
          {HERO_TRUST.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <Check size={13} className="text-brand-500" />
              {item}
            </span>
          ))}
        </div>

        <div
          className="mt-5 flex animate-fade-up items-center justify-center gap-2 text-sm"
          style={{ animationDelay: "300ms" }}
        >
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={15}
                className="fill-brand-400 text-brand-400"
              />
            ))}
          </div>
          <span className="text-ink-muted">4.9/5 from 500+ reviews</span>
        </div>
      </div>
    </section>
  );
}
