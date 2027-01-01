export function Skeleton({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-[#eeeae5] ${className}`}
    />
  );
}

export function MainLoadingSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading Wish page"
      className="min-h-screen bg-[#fbf8f5]"
    >
      <div className="border-b border-[#eee5df] bg-white/80 px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Skeleton className="h-8 w-24 rounded-full" />
          <div className="hidden gap-7 md:flex">
            {[0, 1, 2, 3].map((item) => (
              <Skeleton key={item} className="h-3 w-16" />
            ))}
          </div>
          <Skeleton className="h-9 w-28 rounded-full" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <Skeleton className="h-3 w-40" />
            <Skeleton className="mt-5 h-12 w-[min(100%,420px)] rounded-xl" />
            <Skeleton className="mt-3 h-12 w-[min(85%,360px)] rounded-xl" />
            <Skeleton className="mt-5 h-4 w-full max-w-md" />
            <Skeleton className="mt-2 h-4 w-4/5 max-w-md" />
            <div className="mt-7 flex gap-3">
              <Skeleton className="h-11 w-36 rounded-full" />
              <Skeleton className="h-11 w-32 rounded-full" />
            </div>
          </div>
          <Skeleton className="h-[260px] rounded-[2rem] sm:h-[360px] lg:h-[420px]" />
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-[#eee5df] bg-white p-4"
            >
              <Skeleton className="h-28 rounded-xl" />
              <Skeleton className="mt-4 h-4 w-3/5" />
              <Skeleton className="mt-2 h-3 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export function AdminLoadingSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading admin workspace"
      className="min-h-screen bg-[#f7f6f3] lg:flex"
    >
      <aside className="fixed inset-y-0 left-0 hidden w-[254px] flex-col gap-7 bg-[#292321] p-6 lg:flex">
        <Skeleton className="h-10 w-36 bg-white/10" />
        <Skeleton className="h-3 w-20 bg-white/10" />
        {[0, 1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className="h-11 w-full rounded-xl bg-white/10" />
        ))}
      </aside>
      <div className="min-w-0 flex-1 lg:ml-[254px]">
        <div className="flex h-16 items-center justify-between border-b border-[#eae7e1] bg-white px-4 lg:h-[76px] lg:px-9">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-9 w-32 rounded-full" />
        </div>
        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-9">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="mt-3 h-10 w-72 max-w-full" />
          <Skeleton className="mt-3 h-4 w-80 max-w-full" />
          <div className="mt-7 grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[#eae7e1] bg-white p-5"
              >
                <Skeleton className="h-3 w-24" />
                <Skeleton className="mt-4 h-9 w-20" />
                <Skeleton className="mt-5 h-3 w-32" />
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_.8fr]">
            <Skeleton className="h-80 rounded-2xl" />
            <Skeleton className="h-80 rounded-2xl" />
          </div>
        </main>
      </div>
    </div>
  );
}

export function AdminLoginSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading admin sign in"
      className="grid min-h-screen place-items-center bg-[#fbf8f5] px-4 py-12"
    >
      <section className="w-full max-w-md rounded-[1.8rem] border border-[#eee5df] bg-white p-7 shadow-sm sm:p-10">
        <Skeleton className="h-12 w-40 rounded-xl" />
        <Skeleton className="mt-8 h-3 w-28" />
        <Skeleton className="mt-3 h-9 w-64 max-w-full" />
        <Skeleton className="mt-3 h-4 w-full" />
        <Skeleton className="mt-7 h-11 w-full rounded-xl" />
        <Skeleton className="mt-4 h-11 w-full rounded-xl" />
        <Skeleton className="mt-5 h-12 w-full rounded-full" />
      </section>
    </main>
  );
}
