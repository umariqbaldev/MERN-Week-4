import Link from "next/link";

/**
 * P2 — WARM-UP: <Link> vs <a>
 *
 * Explain why <Link href="/about"> navigates without a full page reload
 * but <a href="/about"> does not.
 *
 * WHY:   "No full reload (network tab)" is graded; knowing the mechanism
 *        is the point.
 * HINT:  <Link> does client-side navigation with prefetch; <a> triggers
 *        a fresh document request.
 * CHECK: In the network tab, <Link> shows no new document request (only
 *        data/RSC payloads); <a> shows a full document load.
 *
 * DEEPER: Use <a> instead of <Link> for external URLs, file downloads,
 *         or links to non-Next.js pages. <Link> is only for internal
 *         App Router routes.
 */
export default function P2LinkVsAnchor() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P2. &lt;Link&gt; vs &lt;a&gt; — Why No Full Reload?
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">&lt;Link href=&quot;/about&quot;&gt;</code>{" "}
        navigates without a full page reload, but a plain{" "}
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">&lt;a href=&quot;/about&quot;&gt;</code>{" "}
        causes one.
      </p>

      {/* Side-by-side comparison */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Link example */}
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950">
          <h4 className="mb-2 font-semibold text-emerald-700 dark:text-emerald-300">
            Next.js &lt;Link&gt;
          </h4>
          <Link
            href="/about"
            className="inline-block rounded-md bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700"
          >
            Go to About (Link)
          </Link>
          <ul className="mt-3 space-y-1 text-sm text-emerald-700 dark:text-emerald-300">
            <li>&#10003; Client-side navigation</li>
            <li>&#10003; Prefetches on hover/viewport</li>
            <li>&#10003; Only swaps the changed segment</li>
            <li>&#10003; Header stays mounted</li>
          </ul>
        </div>

        {/* Anchor example */}
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950">
          <h4 className="mb-2 font-semibold text-red-700 dark:text-red-300">
            Plain &lt;a&gt;
          </h4>
          <a
            href="/about"
            className="inline-block rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
          >
            Go to About (anchor)
          </a>
          <ul className="mt-3 space-y-1 text-sm text-red-700 dark:text-red-300">
            <li>&#10007; Full document reload</li>
            <li>&#10007; No prefetching</li>
            <li>&#10007; Browser re-downloads everything</li>
            <li>&#10007; Header re-mounts from scratch</li>
          </ul>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <strong>How to verify:</strong> Open DevTools → Network tab → click
          each button. The{" "}
          <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&lt;Link&gt;</code> click
          shows only RSC/data payloads. The{" "}
          <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&lt;a&gt;</code> click
          shows a full document request (the HTML page reloads).
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>When to use &lt;a&gt; instead of &lt;Link&gt;:</strong>{" "}
          Use a plain <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">&lt;a&gt;</code> for
          external URLs (e.g., <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">https://google.com</code>),
          file downloads (e.g., <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">href=&quot;/report.pdf&quot;</code>),
          or anchor links to non-Next.js resources. {" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">&lt;Link&gt;</code> is specifically
          designed for App Router internal navigation — it intercepts the click,
          prevents the default browser navigation, fetches the new route&apos;s
          RSC payload, and swaps only the changed segment. Using it for external
          links would break the expected behavior.
        </p>
      </div>
    </div>
  );
}
