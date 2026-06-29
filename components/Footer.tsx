import Link from "next/link";
import Logo from "./Logo";
import { BRAND, FOOTER_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream-50">
      <div className="container-content flex flex-col items-center justify-between gap-5 py-8 sm:flex-row">
        <Logo />
        <p className="text-center text-xs text-ink-faint">
          © {BRAND.year} {BRAND.legal}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-ink-muted transition-colors hover:text-brand-600"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
