import { borderLinks } from "@/utils/helpers";
import type { BorderLink } from "@/utils/types";

/**
 * P2 — WARM-UP: borderLinks(codes)
 *
 * Write borderLinks(codes) turning ['FRA','ESP'] into
 * [{ code: 'FRA', href: '/country/FRA' }, ...] for the detail page.
 *
 * WHY:   Border countries must be links to their detail pages;
 *        building the hrefs purely keeps the JSX clean.
 * HINT:  codes.map(code => ({ code, href: '/country/' + code }))
 * CHECK: borderLinks(['FRA'])[0].href === '/country/FRA';
 *        empty input gives an empty array (no "no borders" branch).
 *
 * DEEPER: Some countries have no `borders` field at all —
 *         where do you default it so .map never throws?
 */

const testCases: { input: string[] | undefined; label: string }[] = [
  { input: ["FRA", "ESP"], label: "['FRA', 'ESP']" },
  { input: ["USA", "CAN", "MEX"], label: "['USA', 'CAN', 'MEX']" },
  { input: [], label: "[] (island nation)" },
  { input: undefined, label: "undefined (no borders field)" },
];

export default function P2BorderLinks() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P2. borderLinks(codes) — Border Link Builder
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Turns an array of border cca3 codes into link objects for the detail
        page.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">export function</span>{" "}
          <span className="text-yellow-400">borderLinks</span>(
          <span className="text-orange-400">codes</span>: string[] |
          undefined): BorderLink[] {"{"}
        </p>
        <p className="ml-4">
          <span className="text-purple-400">return</span> (codes ??{" "}
          []).map((code) =&gt; ({"{"}
        </p>
        <p className="ml-8">code,</p>
        <p className="ml-8">
          href:{" "}
          <span className="text-emerald-400">
            {"`/country/${code}`"}
          </span>
          ,
        </p>
        <p className="ml-4">{"}"}))</p>
        <p>{"}"}</p>
      </div>

      {/* Test results */}
      <div className="mt-4 space-y-3">
        <h4 className="font-semibold">Test Results</h4>
        {testCases.map(({ input, label }) => {
          const result = borderLinks(input);
          return (
            <div
              key={label}
              className="rounded-lg bg-gray-50 p-3 dark:bg-gray-900"
            >
              <p className="font-mono text-sm">
                <span className="text-gray-500">borderLinks(</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  {label}
                </span>
                <span className="text-gray-500">)</span>
              </p>
              <div className="mt-1">
                {result.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    → <span className="font-mono">[]</span> (empty — no
                    borders)
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {result.map((link: BorderLink, i: number) => (
                      <span
                        key={i}
                        className="inline-block rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      >
                        {link.code}{" "}
                        <span className="text-blue-400">({link.href})</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Verification */}
      <div className="mt-4 rounded-lg bg-emerald-50 p-4 dark:bg-emerald-950">
        <p className="text-sm text-emerald-700 dark:text-emerald-300">
          <strong>Checks pass:</strong>{" "}
          <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
            borderLinks([&apos;FRA&apos;])[0].href === &apos;/country/FRA&apos;
          </code>{" "}
          {borderLinks(["FRA"])[0]?.href === "/country/FRA" ? "✓" : "✗"}
          {" | "}
          <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
            borderLinks(undefined).length === 0
          </code>{" "}
          {borderLinks(undefined).length === 0 ? "✓" : "✗"}
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Handling missing borders:</strong> Some countries (like
          island nations) have no{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            borders
          </code>{" "}
          field at all — the API returns the country object without it. If
          you call{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            country.borders.map(...)
          </code>{" "}
          directly, it throws{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            Cannot read properties of undefined
          </code>
          . The fix is in the function signature: we accept{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            string[] | undefined
          </code>{" "}
          and default to{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            (codes ?? [])
          </code>{" "}
          at the top, so{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            .map
          </code>{" "}
          always has an array to work with.
        </p>
      </div>
    </div>
  );
}
