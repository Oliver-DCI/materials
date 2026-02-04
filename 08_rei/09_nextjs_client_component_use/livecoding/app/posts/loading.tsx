// ## Warum Skeletons besser sind als Spinner
// ## Keine  visuelle Unterbrechung
// ## Nutzer sieht Layout sofort
// ## Skeletons simulieren Inhalt – Spinner blockieren.

function SkeletonPost() {
  return (
    <div className="rounded-lg border p-4 space-y-3">
      <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
      <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
      <div className="h-3 w-5/6 animate-pulse rounded bg-gray-200" />
    </div>
  );
}

export default function Loading() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 p-6">
      <SkeletonPost />
      <SkeletonPost />
      <SkeletonPost />
    </div>
  );
}

/* export default function Loading() {
  return (
    <div className="p-8 max-w-6xl mx-auto animate-pulse">
      <div className="mb-12">
        <div className="h-10 w-64 bg-slate-800 rounded-lg mb-4"></div>
        <div className="h-4 w-48 bg-slate-800/60 rounded"></div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(9)].map((_, i) => (
          <div
            key={i}
            className="h-64 bg-slate-900 border border-slate-800 rounded-2xl p-6"
          >
            <div className="h-4 w-12 bg-slate-800 rounded mb-4"></div>
            <div className="h-6 w-full bg-slate-800 rounded mb-4"></div>
            <div className="space-y-2">
              <div className="h-3 w-full bg-slate-800/50 rounded"></div>
              <div className="h-3 w-5/6 bg-slate-800/50 rounded"></div>
              <div className="h-3 w-4/6 bg-slate-800/50 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
 */
