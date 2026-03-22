import Link from "next/link";

const footerLinks = [
  { href: "/pitches", label: "Pitches" },
  { href: "/sharks", label: "Sharks" },
  { href: "/stats", label: "Stats" },
  { href: "/compare", label: "Compare" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-start">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent-700 text-white text-xs font-bold tracking-tight">
                ST
              </span>
              <span className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
                Explorer
              </span>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed text-pretty">
              Every pitch, every deal, every shark. The complete Shark Tank India database
              for browsing, filtering, comparing, and analyzing all seasons.
            </p>
            <p className="text-xs text-stone-400 dark:text-stone-600 mt-3">
              Data sourced from Kaggle. Not affiliated with Sony or Shark Tank India.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
