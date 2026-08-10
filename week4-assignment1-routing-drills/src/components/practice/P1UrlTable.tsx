/**
 * P1 — WARM-UP: Map the URL-to-file table
 *
 * For routes /, /about, /dashboard — which file under app/ renders each.
 *
 * WHY:   The App Router is file-based; internalizing the mapping is
 *        the whole point of this assignment.
 * HINT:  app/page.tsx, app/about/page.tsx, app/dashboard/page.tsx.
 * CHECK: Every route has exactly one page.tsx; the shared shell lives
 *        in app/layout.tsx, not repeated per page.
 *
 * DEEPER: Route-group folders like (marketing) don't appear in the URL.
 *         They organize code without affecting routing.
 */
export default function P1UrlTable() {
  const routes = [
    { url: "/", file: "app/page.tsx", description: "Home page" },
    { url: "/about", file: "app/about/page.tsx", description: "About page" },
    {
      url: "/dashboard",
      file: "app/dashboard/page.tsx",
      description: "Dashboard overview",
    },
    {
      url: "/dashboard/settings",
      file: "app/dashboard/settings/page.tsx",
      description: "Dashboard settings",
    },
    { url: "/slow", file: "app/slow/page.tsx", description: "Slow async page" },
    {
      url: "/broken",
      file: "app/broken/page.tsx",
      description: "Page that throws",
    },
    {
      url: "/practice",
      file: "app/practice/page.tsx",
      description: "This practice page",
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P1. URL-to-File Mapping Table
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Each URL maps to exactly one <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">page.tsx</code> file.
        The shared shell is in <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">app/layout.tsx</code>, not repeated.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-600">
              <th className="pb-2 pr-4 font-semibold">URL</th>
              <th className="pb-2 pr-4 font-semibold">File</th>
              <th className="pb-2 font-semibold">Description</th>
            </tr>
          </thead>
          <tbody>
            {routes.map(({ url, file, description }) => (
              <tr
                key={url}
                className="border-b border-gray-100 dark:border-gray-700"
              >
                <td className="py-2 pr-4 font-mono text-emerald-600 dark:text-emerald-400">
                  {url}
                </td>
                <td className="py-2 pr-4 font-mono text-sm text-blue-600 dark:text-blue-400">
                  {file}
                </td>
                <td className="py-2 text-gray-600 dark:text-gray-400">
                  {description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Shared layout note */}
      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <strong>Shared layout:</strong>{" "}
          <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">app/layout.tsx</code> renders the{" "}
          <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&lt;Header /&gt;</code> + {"{children}"}.
          It wraps every single route above.
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Route groups</strong> — A folder wrapped in parentheses like{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">(marketing)</code> does NOT
          appear in the URL. So <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">app/(marketing)/about/page.tsx</code>{" "}
          still renders at <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/about</code>.
          This lets you organize files into logical groups (marketing pages,
          dashboard pages, auth pages) without affecting the URL structure.
          It&apos;s also useful for giving different groups different layouts
          without nesting them.
        </p>
      </div>
    </div>
  );
}
