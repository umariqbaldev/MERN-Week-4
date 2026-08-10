/**
 * P3 — CORE: Sketch the nested-layout tree
 *
 * Which component wraps which, and where does the persistent header/nav
 * live so it renders on every route without re-mounting?
 *
 * WHY:   The shared layout rendering on all routes is graded; nesting
 *        is how Next.js avoids re-rendering the nav on navigation.
 * HINT:  app/layout.tsx renders <Header/> plus {children}; child pages
 *        fill {children}.
 * CHECK: Navigating between routes keeps the header mounted (e.g., a
 *        nav input keeps its focus/value); only children swaps.
 *
 * DEEPER: Add a dashboard/layout.tsx — which pages get the extra nested
 *         chrome and which don't?
 */
export default function P3LayoutTree() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P3. Nested Layout Tree
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        The component tree shows which layout wraps which. The Header stays
        mounted across all navigations because it lives in the root layout.
      </p>

      {/* Visual tree diagram */}
      <div className="rounded-lg bg-gray-900 p-5 font-mono text-sm text-gray-100">
        <div>
          <span className="text-emerald-400">app/layout.tsx</span>
          <span className="text-gray-500"> (Root Layout)</span>
        </div>
        <div className="ml-4">
          <span className="text-gray-500">├── </span>
          <span className="text-yellow-400">&lt;Header /&gt;</span>
          <span className="text-gray-500"> ← persistent nav, never re-mounts</span>
        </div>
        <div className="ml-4">
          <span className="text-gray-500">└── </span>
          <span className="text-blue-400">{"{children}"}</span>
          <span className="text-gray-500"> ← swapped on navigation</span>
        </div>
        <div className="ml-10 mt-2">
          <span className="text-gray-500">When URL = /about:</span>
        </div>
        <div className="ml-14">
          <span className="text-cyan-400">app/about/page.tsx</span>
        </div>

        <div className="ml-10 mt-2">
          <span className="text-gray-500">When URL = /dashboard:</span>
        </div>
        <div className="ml-14">
          <span className="text-emerald-400">app/dashboard/layout.tsx</span>
          <span className="text-gray-500"> (Nested Layout)</span>
        </div>
        <div className="ml-18">
          <span className="text-gray-500">├── </span>
          <span className="text-yellow-400">&lt;DashboardSubNav /&gt;</span>
        </div>
        <div className="ml-18">
          <span className="text-gray-500">└── </span>
          <span className="text-blue-400">{"{children}"}</span>
        </div>
        <div className="ml-24">
          <span className="text-cyan-400">app/dashboard/page.tsx</span>
        </div>

        <div className="ml-10 mt-2">
          <span className="text-gray-500">When URL = /dashboard/settings:</span>
        </div>
        <div className="ml-14">
          <span className="text-emerald-400">app/dashboard/layout.tsx</span>
          <span className="text-gray-500"> (same, stays mounted)</span>
        </div>
        <div className="ml-18">
          <span className="text-gray-500">├── </span>
          <span className="text-yellow-400">&lt;DashboardSubNav /&gt;</span>
        </div>
        <div className="ml-18">
          <span className="text-gray-500">└── </span>
          <span className="text-blue-400">{"{children}"}</span>
        </div>
        <div className="ml-24">
          <span className="text-cyan-400">
            app/dashboard/settings/page.tsx
          </span>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <strong>Key insight:</strong> When navigating from{" "}
          <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">/dashboard</code> to{" "}
          <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">/dashboard/settings</code>,
          both the root layout (Header) and the dashboard layout (sub-nav) stay
          mounted. Only the {"{children}"} inside the dashboard layout swaps.
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Which pages get the dashboard sub-nav?</strong> Only pages
          inside the <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">dashboard/</code> folder:{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/dashboard</code> and{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/dashboard/settings</code>.
          Pages like <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/about</code> or{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/slow</code> are NOT inside the
          dashboard folder, so they only get the root layout — no sub-nav.
          This is how nested layouts let you add section-specific chrome
          without affecting the rest of the app.
        </p>
      </div>
    </div>
  );
}
