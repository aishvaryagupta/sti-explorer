export default function PitchesLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl">
        <div className="skeleton h-9 w-48 mb-3" />
        <div className="skeleton h-4 w-72" />
      </div>

      {/* Search + filters skeleton */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="skeleton h-11 flex-1 rounded-xl" />
        <div className="flex gap-2.5">
          <div className="skeleton h-11 w-28 rounded-xl" />
          <div className="skeleton h-11 w-28 rounded-xl" />
          <div className="skeleton h-11 w-28 rounded-xl" />
        </div>
      </div>

      {/* Cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="skeleton h-4 w-16" />
              <div className="skeleton h-5 w-14 rounded-full" />
            </div>
            <div className="skeleton h-5 w-40 mb-2" />
            <div className="skeleton h-4 w-28 mb-3" />
            <div className="skeleton h-4 w-full mb-1" />
            <div className="skeleton h-4 w-3/4" />
            <div className="mt-4 pt-3 border-t border-[var(--border)] flex gap-4">
              <div className="skeleton h-3 w-20" />
              <div className="skeleton h-3 w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
