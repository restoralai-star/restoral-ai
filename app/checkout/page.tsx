"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ShieldCheck,
  Lock,
  PartyPopper,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BILLING_TABS, PLANS, formatINR, priceFor } from "@/lib/data";

function clampIndex(value: string | null, length: number, fallback: number) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n < length ? n : fallback;
}

function CheckoutContent() {
  const params = useSearchParams();
  const [selected, setSelected] = useState(() =>
    clampIndex(params.get("plan"), PLANS.length, 1) // Pro by default
  );
  const [billing, setBilling] = useState(() =>
    clampIndex(params.get("billing"), BILLING_TABS.length, 0)
  );
  const [paid, setPaid] = useState(false);

  const plan = PLANS[selected];
  const period = BILLING_TABS[billing];
  const { perMonth, total } = priceFor(plan, period);

  if (paid) {
    return (
      <main className="container-content py-12">
        <div className="mx-auto mt-6 max-w-lg text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-600">
            <PartyPopper size={28} />
          </span>
          <h1 className="section-heading mt-6">Payment successful</h1>
          <p className="mx-auto mt-3 max-w-md text-ink-muted">
            Thanks for subscribing to the {plan.name} plan ({period.label}). A
            confirmation has been sent to your email and your AI tools are ready
            to use.
          </p>

          <div className="card mt-8 text-left">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <span className="text-sm text-ink-soft">{plan.name} Plan</span>
              <span className="font-medium text-ink">
                {period.label}
              </span>
            </div>
            <div className="flex items-center justify-between pt-4">
              <span className="font-semibold text-ink">Amount paid</span>
              <span className="font-serif text-2xl font-semibold text-ink">
                {formatINR(total)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">
              Go to home
            </Link>
            <button
              onClick={() => setPaid(false)}
              className="btn-secondary"
            >
              Back to checkout
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container-content py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-brand-600"
      >
        <ArrowLeft size={15} /> Back to home
      </Link>

      <div className="mt-6 text-center">
        <p className="eyebrow">Checkout</p>
        <h1 className="section-heading mt-3">Complete your purchase</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-muted">
          Choose a plan and start growing with AI in minutes. Cancel anytime.
        </p>
      </div>

      {/* Billing period toggle */}
      <div className="mt-8 flex justify-center">
        <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-line bg-white p-1 shadow-soft">
          {BILLING_TABS.map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => setBilling(i)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                billing === i
                  ? "bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow-soft"
                  : "text-ink-soft hover:text-brand-600"
              }`}
            >
              {tab.label}
              {tab.note && (
                <span
                  className={`ml-1.5 text-[0.7rem] ${
                    billing === i ? "text-white/80" : "text-brand-500"
                  }`}
                >
                  {tab.note}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Plan selector */}
        <div className="space-y-3 lg:col-span-3">
          {PLANS.map((p, i) => {
            const price = priceFor(p, period);
            return (
              <button
                key={p.name}
                onClick={() => setSelected(i)}
                className={`flex w-full items-center justify-between rounded-3xl border p-5 text-left transition-all ${
                  selected === i
                    ? "border-brand-300 bg-brand-50/60 shadow-card"
                    : "border-line bg-white hover:border-brand-200"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full border-2 ${
                      selected === i
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-line"
                    }`}
                  >
                    {selected === i && <Check size={12} />}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="text-sm text-ink-muted">{p.tagline}</p>
                  </div>
                </div>
                <p className="font-serif text-2xl font-semibold text-ink">
                  {formatINR(price.perMonth)}
                  <span className="text-sm font-sans text-ink-faint">/mo</span>
                </p>
              </button>
            );
          })}

          <div className="card mt-2">
            <h3 className="text-sm font-semibold text-ink">
              {plan.name} includes
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check size={15} className="mt-0.5 shrink-0 text-brand-500" />
                  <span className="text-ink-soft">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="card sticky top-24">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-faint">
              Order Summary
            </h3>
            <div className="mt-4 space-y-3 border-b border-line pb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-soft">{plan.name} Plan</span>
                <span className="font-medium text-ink">
                  {formatINR(perMonth)}/mo
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-soft">Billing period</span>
                <span className="font-medium text-ink">{period.label}</span>
              </div>
              {period.discount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-soft">Discount</span>
                  <span className="font-medium text-brand-600">
                    {Math.round(period.discount * 100)}% off
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between py-4">
              <span className="font-semibold text-ink">Total due today</span>
              <span className="font-serif text-2xl font-semibold text-ink">
                {formatINR(total)}
              </span>
            </div>

            <button
              onClick={() => setPaid(true)}
              className="btn-primary mt-2 w-full"
            >
              <Lock size={14} /> Pay {formatINR(total)} securely
            </button>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-ink-faint">
              <ShieldCheck size={14} className="shrink-0 text-brand-500" />
              256-bit SSL encrypted · No credit card required to start
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="container-content py-12" />}>
        <CheckoutContent />
      </Suspense>
      <Footer />
    </>
  );
}
