export default function Loading() {
  return (
    <>
      <div className="bg-ink">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="h-3 w-24 animate-pulse bg-paper/15" />
          <div className="mt-4 h-12 w-72 animate-pulse bg-paper/15 md:h-16" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="h-11 w-full animate-pulse bg-steel/10" />
        <div className="mt-3 flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-9 w-24 animate-pulse bg-steel/10" />)}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-4/5 animate-pulse bg-steel/10" />
              <div className="mt-3 h-4 w-3/4 animate-pulse bg-steel/10" />
              <div className="mt-2 h-4 w-1/3 animate-pulse bg-steel/10" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}