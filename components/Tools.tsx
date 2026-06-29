import { TOOLS } from "@/lib/data";

export default function Tools() {
  return (
    <section id="tools" className="scroll-mt-20 py-20">
      <div className="container-content">
        <div className="text-center">
          <p className="eyebrow">AI Tools</p>
          <h2 className="section-heading mt-3">Everything your business needs</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">
            A complete suite of AI-powered tools to replace a dozen separate
            subscriptions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.title}
                className="group card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-float"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-100">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {tool.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
