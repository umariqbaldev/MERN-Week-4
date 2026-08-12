/**
 * loading.tsx — Suspense fallback for the /country/[code] route.
 *
 * P5: This file renders while the detail page's async fetch is
 * in progress.  It shows a skeleton UI so the user sees instant
 * feedback.  The shared layout (Header/nav) stays mounted —
 * only this loading placeholder swaps with the real content
 * once the server finishes rendering.
 *
 * This file is automatically wrapped in a <Suspense> boundary
 * by Next.js.  It activates because the detail page is an
 * async Server Component that awaits a fetch.
 */

export default function CountryDetailLoading() {
  return (
    <div className="animate-pulse">
      {/* Back button skeleton */}
      <div className="mb-6 h-10 w-32 rounded-lg bg-gray-200 dark:bg-gray-700" />

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* Flag skeleton */}
        <div className="h-64 rounded-xl bg-gray-200 dark:bg-gray-700 lg:h-80" />

        {/* Info skeleton */}
        <div>
          <div className="mb-2 h-9 w-64 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="mb-6 h-5 w-48 rounded bg-gray-200 dark:bg-gray-700" />

          <div className="grid gap-x-12 gap-y-3 sm:grid-cols-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-5 w-40 rounded bg-gray-200 dark:bg-gray-700" />
            ))}
          </div>

          <div className="mt-8">
            <div className="mb-3 h-5 w-36 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="flex gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-8 w-16 rounded-lg bg-gray-200 dark:bg-gray-700" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
