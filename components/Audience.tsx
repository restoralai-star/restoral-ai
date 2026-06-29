import { AUDIENCES } from "@/lib/data";

export default function Audience() {
  return (
    <section id="audience" className="scroll-mt-20 py-20">
      <div className="container-content">
        <div className="text-center">
          <p className="eyebrow">Who it&apos;s for</p>
          <h2 className="section-heading mt-3">Built for builders</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a) => {
            const Icon = a.icon;
            return (
              <div
                key={a.title}
                className="card text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-float"
              >
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {a.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
