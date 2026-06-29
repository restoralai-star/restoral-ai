import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-20">
      <div className="container-content">
        <div className="relative overflow-hidden rounded-4xl border border-brand-200 bg-gradient-to-br from-brand-50 via-cream-50 to-brand-100/60 px-6 py-16 text-center shadow-card">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-brand-300/30 blur-3xl" />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Start Using AI to Grow
              <br />
              <span className="text-brand-600">Your Business Today</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-ink-muted">
              Join thousands of businesses already using RestoralAI.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/checkout" className="btn-primary group">
                Start for ₹100
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <a href="#pricing" className="btn-secondary">
                Upgrade Anytime
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
