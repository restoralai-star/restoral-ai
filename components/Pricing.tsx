"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { BILLING_TABS, PLANS, formatINR, priceFor } from "@/lib/data";

export default function Pricing() {
  const [active, setActive] = useState(0);
  const period = BILLING_TABS[active];

  return (
    <section id="pricing" className="scroll-mt-20 py-20">
      <div className="container-content">
        <div className="text-center">
          <p className="eyebrow">Pricing</p>
          <h2 className="section-heading mt-3">Start at just ₹100</h2>
          <p className="mt-4 text-ink-muted">
            No lock-in. Upgrade or cancel anytime.
          </p>
        </div>

        {/* Billing tabs */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-line bg-white p-1 shadow-soft">
            {BILLING_TABS.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active === i
                    ? "bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow-soft"
                    : "text-ink-soft hover:text-brand-600"
                }`}
              >
                {tab.label}
                {tab.note && (
                  <span
                    className={`ml-1.5 text-[0.7rem] ${
                      active === i ? "text-white/80" : "text-brand-500"
                    }`}
                  >
                    {tab.note}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Plan cards */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {PLANS.map((plan, planIndex) => {
            const { perMonth, total } = priceFor(plan, period);
            return (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-7 transition-all duration-300 ${
                plan.featured
                  ? "border-brand-300 bg-gradient-to-b from-brand-50/80 to-white shadow-float lg:-mt-4 lg:mb-4"
                  : "border-line bg-white shadow-card hover:-translate-y-1 hover:shadow-float"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-400 to-brand-600 px-4 py-1 text-xs font-semibold text-white shadow-glow">
                  Most Popular
                </span>
              )}

              <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
              <p className="mt-1 text-sm text-ink-muted">{plan.tagline}</p>

              <div className="mt-5 flex items-end gap-1">
                <span className="font-serif text-4xl font-semibold text-ink">
                  {formatINR(perMonth)}
                </span>
                <span className="mb-1.5 text-sm text-ink-faint">/mo</span>
              </div>
              <p className="mt-1.5 text-xs text-ink-faint">
                {period.months === 1
                  ? "Billed monthly"
                  : `${formatINR(total)} billed every ${period.months} months`}
              </p>

              <Link
                href={`/checkout?plan=${planIndex}&billing=${active}`}
                className={`mt-6 w-full ${
                  plan.featured ? "btn-primary" : "btn-secondary"
                }`}
              >
                {plan.cta}
              </Link>

              <ul className="mt-7 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-brand-500"
                    />
                    <span className="text-ink-soft">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
