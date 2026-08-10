/**
 * Loading fallback — file: app/slow/loading.tsx
 *
 * P4: This file is the Suspense fallback for the /slow route.
 * It renders while the async Server Component (page.tsx) is awaiting
 * its slow operation.
 *
 * loading.tsx is automatically used as the fallback for the nearest
 * Suspense boundary that Next.js creates around the page component.
 *
 * This is a Server Component — it doesn't need "use client" because
 * it's just static loading UI with no interactivity.
 */
export default function SlowLoading() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-gray-400">Slow Page</h1>

      <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950">
        {/* Animated spinner */}
        <div className="h-6 w-6 animate-spin rounded-full border-3 border-blue-600 border-t-transparent" />
        <p className="text-blue-700 dark:text-blue-300">
          Loading slow page... (this is <code className="rounded bg-blue-100 px-1 dark:bg-blue-900">loading.tsx</code> rendering
          as the Suspense fallback)
        </p>
      </div>

      {/* Skeleton placeholders */}
      <div className="space-y-3">
        <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-20 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  );
}
