import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export interface LegalSection {
  heading: string;
  body: string[];
}

export default function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Navbar />
      <main className="container-content max-w-3xl py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-brand-600"
        >
          <ArrowLeft size={15} /> Back to home
        </Link>

        <header className="mt-6">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink">
            {title}
          </h1>
          <p className="mt-2 text-sm text-ink-faint">Last updated: {updated}</p>
        </header>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold text-ink">
                {section.heading}
              </h2>
              {section.body.map((p, i) => (
                <p key={i} className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <p className="mt-12 rounded-2xl border border-line bg-cream-50 p-4 text-xs leading-relaxed text-ink-faint">
          This is placeholder legal copy generated for layout purposes. Replace
          it with your reviewed legal text before going live.
        </p>
      </main>
      <Footer />
    </>
  );
}
