import { getByCode } from "@/utils/helpers";
import type { Country } from "@/utils/types";

/**
 * P4 — CORE: getByCode(countries, code)
 *
 * Write getByCode(countries, code) finding one country by cca3
 * (case-insensitive), returning null if absent.
 *
 * WHY:   The detail page reads code and must handle a non-existent
 *        code gracefully — this is that lookup.
 * HINT:  countries.find(c => c.cca3.toUpperCase() === code.toUpperCase()) ?? null
 * CHECK: A real code returns the country; a gibberish code returns null
 *        (which you route to notFound()); matching is case-insensitive.
 *
 * DEEPER: In Next, does returning null here pair better with notFound()
 *         or with throwing to error.tsx? Justify it.
 */

// Mini dataset for testing
const sampleCountries: Country[] = [
  {
    name: { common: "France", official: "French Republic" },
    cca3: "FRA",
    capital: ["Paris"],
    population: 67390000,
    region: "Europe",
    flags: { svg: "", png: "" },
    borders: ["ESP", "DEU", "ITA"],
  },
  {
    name: { common: "Spain", official: "Kingdom of Spain" },
    cca3: "ESP",
    capital: ["Madrid"],
    population: 47351567,
    region: "Europe",
    flags: { svg: "", png: "" },
    borders: ["FRA", "PRT"],
  },
];

const testCases = [
  { code: "FRA", expected: "France", note: "exact match" },
  { code: "fra", expected: "France", note: "case-insensitive" },
  { code: "ESP", expected: "Spain", note: "exact match" },
  { code: "ZZZ", expected: null, note: "non-existent → null" },
  { code: "ABCD", expected: null, note: "wrong length → null" },
];

export default function P4GetByCode() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P4. getByCode(countries, code) — Country Lookup
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Finds one country by cca3 code (case-insensitive), returns null if
        absent.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">export function</span>{" "}
          <span className="text-yellow-400">getByCode</span>(
        </p>
        <p className="ml-4">
          <span className="text-orange-400">countries</span>: Country[],
        </p>
        <p className="ml-4">
          <span className="text-orange-400">code</span>: string
        </p>
        <p>): Country | null {"{"}
        </p>
        <p className="ml-4">
          <span className="text-purple-400">return</span> (
        </p>
        <p className="ml-8">
          countries.<span className="text-yellow-400">find</span>(
        </p>
        <p className="ml-12">
          (c) =&gt; c.cca3.toUpperCase() === code.toUpperCase()
        </p>
        <p className="ml-8">) ?? null</p>
        <p className="ml-4">);</p>
        <p>{"}"}</p>
      </div>

      {/* Test results */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-600">
              <th className="pb-2 pr-3 font-semibold">Code</th>
              <th className="pb-2 pr-3 font-semibold">Expected</th>
              <th className="pb-2 pr-3 font-semibold">Actual</th>
              <th className="pb-2 font-semibold">Note</th>
            </tr>
          </thead>
          <tbody>
            {testCases.map(({ code, expected, note }) => {
              const result = getByCode(sampleCountries, code);
              const actual = result ? result.name.common : null;
              const pass = actual === expected;
              return (
                <tr
                  key={code}
                  className="border-b border-gray-100 dark:border-gray-700"
                >
                  <td className="py-1.5 pr-3 font-mono text-xs">{code}</td>
                  <td className="py-1.5 pr-3">
                    {expected ?? "null"}
                  </td>
                  <td className="py-1.5 pr-3">
                    <span
                      className={
                        pass ? "text-emerald-600" : "text-red-600"
                      }
                    >
                      {actual ?? "null"} {pass ? "✓" : "✗"}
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
          <strong>null + notFound() vs throwing to error.tsx:</strong>{" "}
          Returning{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            null
          </code>{" "}
          pairs with{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            notFound()
          </code>{" "}
          — the right choice. A missing country is a{" "}
          <strong>404 (expected absence)</strong>, not a 500 (unexpected
          failure). Calling{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            notFound()
          </code>{" "}
          renders{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            not-found.tsx
          </code>{" "}
          with a proper 404 status code. Throwing would trigger{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            error.tsx
          </code>{" "}
          with a 500 — wrong semantics. &quot;This doesn&apos;t exist&quot;
          (404) is informational; &quot;something broke&quot; (500) is
          actionable. They deserve different UIs and status codes.
        </p>
      </div>
    </div>
  );
}
