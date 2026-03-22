import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60dvh] px-4 text-center">
      <div className="animate-fade-in-up">
        <p className="text-7xl font-bold font-mono tracking-tighter text-[var(--border)]">
          404
        </p>
        <h1 className="mt-4 text-xl font-semibold text-[var(--foreground)] text-balance">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)] max-w-sm mx-auto leading-relaxed text-pretty">
          This pitch doesn&apos;t exist — even the sharks passed on it.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 rounded-xl bg-accent-700 px-6 py-3 text-sm font-semibold text-white hover:bg-accent-800 transition-colors duration-150 btn-lift"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
