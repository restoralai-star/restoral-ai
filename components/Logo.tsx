import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-glow">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M12 2.5l2.6 5.9 6.4.7-4.8 4.3 1.4 6.3L12 16.9 6.4 19.7l1.4-6.3L3 9.1l6.4-.7L12 2.5z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="font-serif text-[1.35rem] font-semibold tracking-tight text-ink">
        Restoral<span className="text-brand-600">AI</span>
      </span>
    </Link>
  );
}
