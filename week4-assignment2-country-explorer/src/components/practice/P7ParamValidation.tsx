import { validateCode } from "@/utils/helpers";

/**
 * P7 — CHALLENGE: Param validation before fetching
 *
 * Reason about param handling: the detail page gets params.code: string.
 * Sketch how you validate it (non-empty, plausible three-letter code)
 * before fetching, and what you render if validation fails.
 *
 * WHY:   A bad [code] must be handled gracefully; validating before the
 *        fetch avoids a confusing error.
 * HINT:  Guard the length and shape; on failure call notFound() rather
 *        than fetching garbage.
 * CHECK: /country/FRA renders detail; /country/ZZZ (well-formed but absent)
 *        gives not-found after a null lookup; /country/x (malformed) gives
 *        not-found before fetching.
 *
 * DEEPER: Which failures do you catch before the fetch versus after —
 *         and why is "before" cheaper?
 */

const testCodes = [
  { code: "FRA", valid: true, note: "3 letters — valid" },
  { code: "usa", valid: true, note: "3 lowercase letters — valid (case-insensitive)" },
  { code: "x", valid: false, note: "too short — caught before fetch" },
  { code: "ABCD", valid: false, note: "4 letters — caught before fetch" },
  { code: "123", valid: false, note: "digits, not letters — caught before fetch" },
  { code: "FR1", valid: false, note: "mixed letters/digits — caught before fetch" },
  { code: "", valid: false, note: "empty string — caught before fetch" },
];

export default function P7ParamValidation() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P7. Param Validation — Before vs After the Fetch
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Validate the [code] param before wasting a network round-trip.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p className="text-gray-500">// In page.tsx:</p>
        <p>
          <span className="text-purple-400">const</span> {"{"}{" "}
          <span className="text-orange-400">code</span> {"}"} ={" "}
          <span className="text-purple-400">await</span> params;
        </p>
        <br />
        <p className="text-gray-500">
          // Step 1: Validate shape BEFORE fetching
        </p>
        <p>
          <span className="text-purple-400">if</span> (!
          <span className="text-yellow-400">validateCode</span>(code)){" "}
          {"{"}
        </p>
        <p className="ml-4">
          <span className="text-yellow-400">notFound</span>();{" "}
          <span className="text-gray-500">// cheap — no network call</span>
        </p>
        <p>{"}"}</p>
        <br />
        <p className="text-gray-500">
          // Step 2: Fetch (only runs for valid-shaped codes)
        </p>
        <p>
          <span className="text-purple-400">const</span> country ={" "}
          <span className="text-purple-400">await</span>{" "}
          <span className="text-yellow-400">fetchCountryByCode</span>(code);
        </p>
        <br />
        <p className="text-gray-500">
          // Step 3: Handle null (valid shape, but country doesn&apos;t exist)
        </p>
        <p>
          <span className="text-purple-400">if</span> (!country){" "}
          <span className="text-yellow-400">notFound</span>();
        </p>
      </div>

      {/* validateCode implementation */}
      <div className="mt-3 rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">function</span>{" "}
          <span className="text-yellow-400">validateCode</span>(
          <span className="text-orange-400">code</span>: string): boolean{" "}
          {"{"}
        </p>
        <p className="ml-4">
          <span className="text-purple-400">return</span>{" "}
          <span className="text-emerald-400">/^[A-Za-z]{"{3}"}$/</span>
          .test(code);
        </p>
        <p>{"}"}</p>
      </div>

      {/* Test results */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-600">
              <th className="pb-2 pr-3 font-semibold">Code</th>
              <th className="pb-2 pr-3 font-semibold">Valid?</th>
              <th className="pb-2 pr-3 font-semibold">Actual</th>
              <th className="pb-2 font-semibold">Note</th>
            </tr>
          </thead>
          <tbody>
            {testCodes.map(({ code, valid, note }) => {
              const actual = validateCode(code);
              const pass = actual === valid;
              return (
                <tr
                  key={code || "empty"}
                  className="border-b border-gray-100 dark:border-gray-700"
                >
                  <td className="py-1.5 pr-3 font-mono text-xs">
                    {code ? `"${code}"` : '""'}
                  </td>
                  <td className="py-1.5 pr-3">
                    {valid ? "true" : "false"}
                  </td>
                  <td className="py-1.5 pr-3">
                    <span
                      className={
                        pass ? "text-emerald-600" : "text-red-600"
                      }
                    >
                      {actual ? "true" : "false"} {pass ? "✓" : "✗"}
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
          <strong>Before vs after the fetch:</strong> Validation catches two
          classes of failure at different costs:
        </p>
        <div className="mt-2 space-y-2 text-sm text-amber-800 dark:text-amber-200">
          <p>
            <strong>Before (cheap):</strong> A regex check like{" "}
            <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
              /^[A-Za-z]{"{3}"}$/
            </code>{" "}
            runs in microseconds with zero I/O. It catches obviously
            malformed codes ({`"x"`}, {`"1234"`}, {`""`}) and calls{" "}
            <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
              notFound()
            </code>{" "}
            immediately — no network round-trip wasted.
          </p>
          <p>
            <strong>After (necessary but expensive):</strong> A
            well-formed code like {`"ZZZ"`} passes validation but
            doesn&apos;t exist in the API. This can only be discovered by
            making the fetch (a real network call taking hundreds of
            milliseconds). When the API returns 404, we return null and
            call{" "}
            <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
              notFound()
            </code>
            .
          </p>
          <p>
            The &quot;before&quot; check is cheaper because it avoids the
            most expensive operation (the network request) for the most
            obvious failures. Why send{" "}
            <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
              /alpha/x
            </code>{" "}
            to restcountries.conventus.de when we already know it&apos;s garbage?
          </p>
        </div>
      </div>
    </div>
  );
}
