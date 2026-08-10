/**
 * Slow page — route: /slow
 * Rendered by: app/slow/page.tsx
 *
 * P4: This is an ASYNC Server Component. The artificial delay (sleep)
 * causes the component to suspend, which triggers loading.tsx as the
 * Suspense fallback.
 *
 * P4 DEEPER: The await sleep(2000) is placed directly in the page
 * component's body. Because this is a Server Component that returns
 * a Promise, Next.js wraps it in a Suspense boundary. While the
 * promise is pending, the sibling loading.tsx renders as the fallback.
 *
 * A purely synchronous page (no async, no await) would NEVER show
 * loading.tsx because there's nothing to suspend on.
 */

// Simulate a slow server-side operation (e.g., a database query)
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function SlowPage() {
  // This delay causes the Suspense boundary (loading.tsx) to show
  await sleep(2000);

  const loadedAt = new Date().toLocaleTimeString();

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Slow Page</h1>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-800 dark:bg-emerald-950">
        <p className="text-emerald-800 dark:text-emerald-200">
          This page took <strong>2 seconds</strong> to load on the server.
          During that time, you saw the <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">loading.tsx</code> fallback.
        </p>
        <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-400">
          Server render completed at: {loadedAt}
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-3 text-lg font-semibold">How it works</h2>
        <p className="text-gray-600 dark:text-gray-400">
          This page is an <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">async</code> Server Component.
          The <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">await sleep(2000)</code> call
          makes the component suspend. Next.js automatically wraps each page in a
          Suspense boundary, and <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">loading.tsx</code> is the
          fallback for that boundary.
        </p>
      </div>
    </div>
  );
}
