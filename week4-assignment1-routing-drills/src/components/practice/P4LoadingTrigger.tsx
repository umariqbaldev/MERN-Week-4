import Link from "next/link";

/**
 * P4 — CORE: What triggers loading.tsx?
 *
 * What must a route's page do for the loading UI to appear, and why
 * does a purely static page never show it?
 *
 * WHY:   The assignment requires loading.tsx "demonstrably triggered";
 *        you must know the condition (an async Server Component that
 *        suspends).
 * HINT:  loading.tsx is the Suspense fallback while an async Server
 *        Component awaits.
 * CHECK: An async page awaiting a slow fetch shows loading.tsx on
 *        navigation; a synchronous page never shows the fallback.
 *
 * DEEPER: Place await sleep(1000) directly in the page component body.
 *         Because this is an async Server Component, the await causes
 *         the component to suspend, triggering the Suspense boundary's
 *         fallback (loading.tsx).
 */
export default function P4LoadingTrigger() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P4. What Triggers loading.tsx?
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">loading.tsx</code> renders as
        the Suspense fallback when an async Server Component suspends.
      </p>

      {/* Condition table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-600">
              <th className="pb-2 pr-4 font-semibold">Page Type</th>
              <th className="pb-2 pr-4 font-semibold">Shows loading.tsx?</th>
              <th className="pb-2 font-semibold">Why</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <td className="py-2 pr-4 font-mono text-sm">
                <span className="text-emerald-600 dark:text-emerald-400">async</span>{" "}
                function Page()
              </td>
              <td className="py-2 pr-4">
                <span className="font-bold text-emerald-600">Yes</span>
              </td>
              <td className="py-2 text-gray-600 dark:text-gray-400">
                The await causes suspension → Suspense fallback renders
              </td>
            </tr>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <td className="py-2 pr-4 font-mono text-sm">
                function Page()
              </td>
              <td className="py-2 pr-4">
                <span className="font-bold text-red-600">No</span>
              </td>
              <td className="py-2 text-gray-600 dark:text-gray-400">
                Synchronous — nothing to suspend on, renders immediately
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Try it link */}
      <div className="mt-4 rounded-lg bg-blue-50 p-4 dark:bg-blue-950">
        <p className="mb-2 text-sm text-blue-700 dark:text-blue-300">
          <strong>Try it:</strong> Click the link below to navigate to the
          slow page. You&apos;ll see <code className="rounded bg-blue-100 px-1 dark:bg-blue-900">loading.tsx</code> for
          ~2 seconds before the page content appears.
        </p>
        <Link
          href="/slow"
          className="inline-block rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
        >
          Navigate to /slow →
        </Link>
      </div>

      {/* Code example */}
      <div className="mt-4 rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p className="text-gray-500">// app/slow/page.tsx</p>
        <p>
          <span className="text-purple-400">export default</span>{" "}
          <span className="text-blue-400">async</span>{" "}
          <span className="text-yellow-400">function</span>{" "}
          SlowPage() {"{"}
        </p>
        <p className="ml-4">
          <span className="text-blue-400">await</span>{" "}
          <span className="text-yellow-400">sleep</span>(
          <span className="text-emerald-400">2000</span>);{" "}
          <span className="text-gray-500">// ← causes suspension</span>
        </p>
        <p className="ml-4">
          <span className="text-purple-400">return</span> &lt;div&gt;Content
          loaded!&lt;/div&gt;;
        </p>
        <p>{"}"}</p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Where to put the delay:</strong> The{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">await sleep(2000)</code> goes
          directly in the page component body — at the top level of the{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">async function SlowPage()</code>.
          In a real app, this would be an <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">await fetch()</code> call
          to an API or database. The key is that the page is{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">async</code> and has an{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">await</code> — that&apos;s what
          makes it a suspending Server Component, which is the condition for{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">loading.tsx</code> to kick in.
          In dev mode, Next.js creates the Suspense boundary automatically around
          each page.
        </p>
      </div>
    </div>
  );
}
