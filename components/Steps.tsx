import { STEPS } from "@/lib/data";

export default function Steps() {
  return (
    <section className="py-20">
      <div className="container-content">
        <div className="text-center">
          <p className="eyebrow">Simple Setup</p>
          <h2 className="section-heading mt-3">Up and running in minutes</h2>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.num} className="relative">
              {i < STEPS.length - 1 && (
                <span className="absolute left-12 top-4 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-brand-200 to-transparent md:block" />
              )}
              <span className="font-serif text-3xl font-semibold text-brand-300">
                {step.num}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
