import { isActive } from "@/utils/isActive";

/**
 * P6 — CORE: isActive(pathname, href)
 *
 * Write isActive(pathname, href) returning true when a nav link should
 * be highlighted, matching the exact route and its nested routes.
 *
 * WHY:   Highlighting the current nav item is standard layout logic;
 *        usePathname feeds it, and it's pure and testable.
 * HINT:  Exact match, or pathname.startsWith(href + '/') for section links.
 * CHECK: isActive('/dashboard/settings', '/dashboard') is true;
 *        isActive('/dashboardish', '/dashboard') is false (guard the slash).
 *
 * DEEPER: The home link '/' matches everything under a naive startsWith
 *         — special-case it to exact match only.
 */

const testCases = [
  {
    pathname: "/dashboard/settings",
    href: "/dashboard",
    expected: true,
    note: "nested child matches parent",
  },
  {
    pathname: "/dashboard",
    href: "/dashboard",
    expected: true,
    note: "exact match",
  },
  {
    pathname: "/dashboardish",
    href: "/dashboard",
    expected: false,
    note: "guards the slash — not a real child",
  },
  {
    pathname: "/about",
    href: "/",
    expected: false,
    note: "home special case — / only matches /",
  },
  {
    pathname: "/",
    href: "/",
    expected: true,
    note: "home exact match",
  },
  {
    pathname: "/slow",
    href: "/slow",
    expected: true,
    note: "exact match for other routes",
  },
  {
    pathname: "/about",
    href: "/about",
    expected: true,
    note: "exact match",
  },
  {
    pathname: "/about/team",
    href: "/about",
    expected: true,
    note: "nested child of about",
  },
];

export default function P6IsActive() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P6. isActive(pathname, href)
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Returns <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">true</code> when the nav
        link should be highlighted — exact match or nested child.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">export function</span>{" "}
          <span className="text-yellow-400">isActive</span>(
          <span className="text-orange-400">pathname</span>: string,{" "}
          <span className="text-orange-400">href</span>: string): boolean {"{"}
        </p>
        <p className="ml-4 text-gray-500">// Home link: exact match only</p>
        <p className="ml-4">
          <span className="text-purple-400">if</span> (href ==={" "}
          <span className="text-emerald-400">&quot;/&quot;</span>){" "}
          <span className="text-purple-400">return</span> pathname ==={" "}
          <span className="text-emerald-400">&quot;/&quot;</span>;
        </p>
        <br />
        <p className="ml-4 text-gray-500">
          // Exact match or nested route (guarded by slash)
        </p>
        <p className="ml-4">
          <span className="text-purple-400">return</span> pathname === href ||
          pathname.startsWith(href +{" "}
          <span className="text-emerald-400">&quot;/&quot;</span>);
        </p>
        <p>{"}"}</p>
      </div>

      {/* Test results table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-600">
              <th className="pb-2 pr-3 font-semibold">pathname</th>
              <th className="pb-2 pr-3 font-semibold">href</th>
              <th className="pb-2 pr-3 font-semibold">Expected</th>
              <th className="pb-2 pr-3 font-semibold">Actual</th>
              <th className="pb-2 font-semibold">Note</th>
            </tr>
          </thead>
          <tbody>
            {testCases.map(({ pathname, href, expected, note }, i) => {
              const actual = isActive(pathname, href);
              const pass = actual === expected;
              return (
                <tr
                  key={i}
                  className="border-b border-gray-100 dark:border-gray-700"
                >
                  <td className="py-1.5 pr-3 font-mono text-xs">{pathname}</td>
                  <td className="py-1.5 pr-3 font-mono text-xs">{href}</td>
                  <td className="py-1.5 pr-3">
                    {expected ? "true" : "false"}
                  </td>
                  <td className="py-1.5 pr-3">
                    <span
                      className={pass ? "text-emerald-600" : "text-red-600"}
                    >
                      {actual ? "true" : "false"}{" "}
                      {pass ? "✓" : "✗"}
                    </span>
                  </td>
                  <td className="py-1.5 text-gray-500 dark:text-gray-400">
                    {note}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>The home link problem:</strong> Without the special case for{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">&quot;/&quot;</code>, a naive{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">pathname.startsWith(href)</code>{" "}
          would match EVERY route because every pathname starts with{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/</code>. The fix is simple:
          when <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">href === &quot;/&quot;</code>,
          require an exact match (<code className="rounded bg-amber-100 px-1 dark:bg-amber-900">pathname === &quot;/&quot;</code>).
          For all other hrefs, the slash guard (<code className="rounded bg-amber-100 px-1 dark:bg-amber-900">href + &quot;/&quot;</code>)
          prevents false positives like{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/dashboardish</code> matching{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/dashboard</code>.
        </p>
      </div>
    </div>
  );
}
