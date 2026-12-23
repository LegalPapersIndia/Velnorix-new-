export default function ProductSkeletonGrid({
  count = 4,
  className = "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
}) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-3xl border border-navy/5 bg-white"
        >
          <div className="aspect-square animate-pulse bg-cream-dark" />
          <div className="space-y-3 p-6">
            <div className="h-5 w-2/3 animate-pulse rounded bg-cream-dark" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-cream-dark" />
            <div className="h-10 w-full animate-pulse rounded-full bg-cream-dark" />
          </div>
        </div>
      ))}
    </div>
  );
}