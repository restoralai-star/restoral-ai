import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="container-content">
        <div className="text-center">
          <p className="eyebrow">Testimonials</p>
          <h2 className="section-heading mt-3">Loved by thousands</h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className="fill-brand-400 text-brand-400"
                  />
                ))}
              </div>
              {t.image && (
                <img
                  src={t.image}
                  alt={`QR code on a table at ${t.name}`}
                  loading="lazy"
                  className="mt-4 h-44 w-full rounded-xl object-cover"
                />
              )}
              <blockquote className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-ink-faint">{t.role}</p>
                  </div>
                </div>
                <span className="rounded-full border border-line bg-cream-100 px-2.5 py-1 text-[0.7rem] font-medium text-ink-muted">
                  {t.tier}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
