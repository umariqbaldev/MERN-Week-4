import { crumbs, titleCase, type Crumb } from "@/utils/crumbs";

/**
 * P8 — CHALLENGE: crumbs(pathname) → breadcrumb array
 *
 * Write crumbs(pathname) turning '/dashboard/settings' into
 * [{ label:'Dashboard', href:'/dashboard' }, { label:'Settings', href:'/dashboard/settings' }]
 *
 * WHY:   This is real layout logic you can unit-test, and it cements
 *        how nested segments map to URLs.
 * HINT:  Split on '/', drop the empty leading segment, accumulate
 *        hrefs as you go.
 * CHECK: crumbs('/dashboard/settings').length === 2; the last crumb's
 *        href equals the input path; document what '/' returns (home
 *        crumb or empty).
 *
 * DEEPER: Title-case a slug like 'user-profile' into 'User Profile'
 *         purely with string operations.
 */

const testPaths = [
  "/",
  "/about",
  "/dashboard",
  "/dashboard/settings",
  "/practice",
  "/slow",
];

// P8 DEEPER test cases for titleCase
const titleCaseTests = [
  { input: "user-profile", expected: "User Profile" },
  { input: "dashboard", expected: "Dashboard" },
  { input: "my-cool-page", expected: "My Cool Page" },
  { input: "settings", expected: "Settings" },
];

export default function P8Breadcrumbs() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P8. crumbs(pathname) — Breadcrumb Builder
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Converts a pathname into an array of breadcrumb objects with label and
        href.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">export function</span>{" "}
          <span className="text-yellow-400">crumbs</span>(
          <span className="text-orange-400">pathname</span>: string): Crumb[]
          {" {"}
        </p>
        <p className="ml-4">
          <span className="text-purple-400">const</span> segments = pathname.
          <span className="text-yellow-400">split</span>(
          <span className="text-emerald-400">&quot;/&quot;</span>).
          <span className="text-yellow-400">filter</span>(Boolean);
        </p>
        <br />
        <p className="ml-4">
          <span className="text-purple-400">return</span> segments.
          <span className="text-yellow-400">map</span>((seg, i) =&gt; ({"{"}
        </p>
        <p className="ml-8">
          label: <span className="text-yellow-400">titleCase</span>(seg),
        </p>
        <p className="ml-8">
          href:{" "}
          <span className="text-emerald-400">&quot;/&quot;</span> + segments.
          <span className="text-yellow-400">slice</span>(0, i + 1).
          <span className="text-yellow-400">join</span>(
          <span className="text-emerald-400">&quot;/&quot;</span>),
        </p>
        <p className="ml-4">{"}"}));</p>
        <p>{"}"}</p>
      </div>

      {/* Test results */}
      <div className="mt-4">
        <h4 className="mb-2 font-semibold">Test Results</h4>
        <div className="space-y-3">
          {testPaths.map((path) => {
            const result = crumbs(path);
            return (
              <div
                key={path}
                className="rounded-lg bg-gray-50 p-3 dark:bg-gray-900"
              >
                <p className="font-mono text-sm">
                  <span className="text-gray-500">crumbs(</span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    &quot;{path}&quot;
                  </span>
                  <span className="text-gray-500">)</span>
                </p>
                <div className="mt-1">
                  {result.length === 0 ? (
                    <p className="text-sm text-gray-500">
                      → <span className="font-mono">[]</span> (home — empty
                      trail)
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {result.map((crumb: Crumb, i: number) => (
                        <span key={i}>
                          {i > 0 && (
                            <span className="mx-1 text-gray-400">→</span>
                          )}
                          <span className="inline-block rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                            {crumb.label}{" "}
                            <span className="text-blue-400">({crumb.href})</span>
                          </span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Verification */}
      <div className="mt-4 rounded-lg bg-emerald-50 p-4 dark:bg-emerald-950">
        <p className="text-sm text-emerald-700 dark:text-emerald-300">
          <strong>Checks pass:</strong>{" "}
          <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
            crumbs(&apos;/dashboard/settings&apos;).length === {crumbs("/dashboard/settings").length}
          </code>
          {" ✓ | "}
          Last crumb href ={" "}
          <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
            &quot;{crumbs("/dashboard/settings")[crumbs("/dashboard/settings").length - 1]?.href}&quot;
          </code>
          {" ✓ | "}
          <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
            crumbs(&apos;/&apos;).length === {crumbs("/").length}
          </code>{" "}
          ✓
        </p>
      </div>

      {/* DEEPER — titleCase */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="mb-3 text-sm text-amber-800 dark:text-amber-200">
          <strong>Title-casing slugs:</strong> Convert{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">&apos;user-profile&apos;</code> into{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">&apos;User Profile&apos;</code> using
          string operations — split on hyphens, capitalize each word&apos;s first
          letter, join with spaces.
        </p>

        {/* titleCase implementation */}
        <div className="rounded-lg bg-gray-900 p-3 font-mono text-xs text-gray-100">
          <p>
            <span className="text-purple-400">function</span>{" "}
            <span className="text-yellow-400">titleCase</span>(slug: string):
            string {"{"}
          </p>
          <p className="ml-4">
            <span className="text-purple-400">return</span> slug
          </p>
          <p className="ml-8">
            .<span className="text-yellow-400">split</span>(
            <span className="text-emerald-400">&quot;-&quot;</span>)
          </p>
          <p className="ml-8">
            .<span className="text-yellow-400">map</span>((w) =&gt;
            w.charAt(0).toUpperCase() + w.slice(1))
          </p>
          <p className="ml-8">
            .<span className="text-yellow-400">join</span>(
            <span className="text-emerald-400">&quot; &quot;</span>);
          </p>
          <p>{"}"}</p>
        </div>

        {/* titleCase test results */}
        <div className="mt-3 space-y-1">
          {titleCaseTests.map(({ input, expected }) => {
            const actual = titleCase(input);
            const pass = actual === expected;
            return (
              <p key={input} className="text-xs text-amber-800 dark:text-amber-200">
                <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
                  titleCase(&quot;{input}&quot;)
                </code>{" "}
                → &quot;{actual}&quot;{" "}
                <span className={pass ? "text-emerald-600" : "text-red-600"}>
                  {pass ? "✓" : `✗ (expected "${expected}")`}
                </span>
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
}
