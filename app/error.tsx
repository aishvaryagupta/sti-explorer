"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60dvh] px-4 text-center">
      <div className="animate-fade-in-up">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-nodeal-light dark:bg-nodeal-dark/20 flex items-center justify-center mb-5">
          <svg className="h-6 w-6 text-nodeal dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
        <h1 className="text-xl font-semibold text-[var(--foreground)] text-balance">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)] max-w-sm mx-auto leading-relaxed text-pretty">
          An unexpected error occurred. Please try again.
        </p>
        {error.digest && (
          <p className="mt-3 text-xs font-mono text-[var(--muted)]">
            Error ID: {error.digest}
          </p>
        )}
        <button
          onClick={reset}
          className="inline-block mt-8 rounded-xl bg-accent-700 px-6 py-3 text-sm font-semibold text-white hover:bg-accent-800 transition-colors duration-150 btn-lift"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
