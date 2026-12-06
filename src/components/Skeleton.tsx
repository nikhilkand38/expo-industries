export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="container-x py-12" aria-busy="true" aria-label="Loading">
      <div className="mb-8 h-10 w-full max-w-xl animate-pulse rounded-full bg-slate-200" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card overflow-hidden">
            <div className="aspect-[4/3.4] animate-pulse bg-slate-200" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
              <div className="h-10 w-full animate-pulse rounded-full bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <>
      <div className="h-72 animate-pulse bg-navy-950 md:h-96" />
      <SkeletonGrid count={3} />
    </>
  );
}
