import { DASHBOARD_STATS, DASHBOARD_ACTIVITY, DASHBOARD_CREDITS } from "@/lib/data";

export default function DashboardPreview() {
  return (
    <section className="relative pb-20">
      <div className="container-content">
        <div className="mx-auto max-w-4xl animate-fade-up rounded-4xl border border-line bg-white p-3 shadow-float">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 px-3 py-2.5">
            <span className="h-3 w-3 rounded-full bg-[#FF6058]" />
            <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28CA42]" />
            <div className="ml-4 h-6 flex-1 rounded-full bg-cream-100" />
          </div>

          <div className="rounded-3xl bg-cream-50 p-5 sm:p-7">
            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {DASHBOARD_STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-line bg-white p-5 text-center"
                >
                  <p className="text-xs font-medium text-ink-faint">{s.label}</p>
                  <p className="mt-1.5 font-serif text-3xl font-semibold text-ink">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-brand-600">
                    {s.delta}
                  </p>
                </div>
              ))}
            </div>

            {/* Activity + credits */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                  AI Activity
                </p>
                <ul className="mt-3 space-y-3">
                  {DASHBOARD_ACTIVITY.map((a) => (
                    <li
                      key={a.label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2.5 text-ink-soft">
                        <span aria-hidden>{a.icon}</span>
                        {a.label}
                      </span>
                      <span className="text-xs text-ink-faint">{a.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                  Credits Used
                </p>
                <ul className="mt-3 space-y-3.5">
                  {DASHBOARD_CREDITS.map((c) => (
                    <li key={c.label}>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="text-ink-soft">{c.label}</span>
                        <span className="font-medium text-ink-muted">
                          {c.value}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream-200">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
                          style={{ width: `${c.value}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
