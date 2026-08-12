import { readConfig } from "@/utils/helpers";

/**
 * P2 — WARM-UP: readConfig(env)
 *
 * Write readConfig(env) returning a required value from env.API_BASE_URL,
 * throwing a clear error if it's missing.
 *
 * WHY:   The route handler must read config from the environment, not
 *        hard-code it; failing loudly on a missing variable beats a
 *        silent undefined.
 * HINT:  const v = env.API_BASE_URL; if (!v) throw new Error('API_BASE_URL missing');
 *        return v;
 * CHECK: With the variable set it returns the value; unset, it throws
 *        the named error rather than returning undefined; .env.example
 *        lists the key.
 *
 * DEEPER: Why should .env.example contain the KEY but never the real
 *         secret VALUE?
 */

const testCases = [
  {
    env: { API_BASE_URL: "https://restcountries.conventus.de/v3.1" },
    label: '{ API_BASE_URL: "https://..." }',
    shouldSucceed: true,
    expected: "https://restcountries.conventus.de/v3.1",
    note: "returns the value",
  },
  {
    env: { API_BASE_URL: undefined },
    label: "{ API_BASE_URL: undefined }",
    shouldSucceed: false,
    expected: "Error: API_BASE_URL missing",
    note: "throws — not silent undefined",
  },
  {
    env: {} as Record<string, string | undefined>,
    label: "{} (key absent)",
    shouldSucceed: false,
    expected: "Error: API_BASE_URL missing",
    note: "throws — key not present at all",
  },
];

export default function P2ReadConfig() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P2. readConfig(env) — Environment Variable Reader
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Returns the required API_BASE_URL from the environment, throws if missing.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">export function</span>{" "}
          <span className="text-yellow-400">readConfig</span>(
          <span className="text-orange-400">env</span>: Record&lt;string, string | undefined&gt;): string {"{"}
        </p>
        <p className="ml-4">
          <span className="text-purple-400">const</span> v = env.API_BASE_URL;
        </p>
        <p className="ml-4">
          <span className="text-purple-400">if</span> (!v){" "}
          <span className="text-purple-400">throw new</span> Error(
          <span className="text-emerald-400">&apos;API_BASE_URL missing&apos;</span>);
        </p>
        <p className="ml-4">
          <span className="text-purple-400">return</span> v;
        </p>
        <p>{"}"}</p>
      </div>

      {/* Test results */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-600">
              <th className="pb-2 pr-3 font-semibold">Input</th>
              <th className="pb-2 pr-3 font-semibold">Expected</th>
              <th className="pb-2 pr-3 font-semibold">Result</th>
              <th className="pb-2 font-semibold">Note</th>
            </tr>
          </thead>
          <tbody>
            {testCases.map(({ env, label, shouldSucceed, expected, note }) => {
              let actual: string;
              let pass: boolean;
              try {
                const val = readConfig(env);
                actual = val;
                pass = shouldSucceed && val === expected;
              } catch (e) {
                actual = `Error: ${(e as Error).message}`;
                pass = !shouldSucceed;
              }
              return (
                <tr
                  key={label}
                  className="border-b border-gray-100 dark:border-gray-700"
                >
                  <td className="py-1.5 pr-3 font-mono text-xs">{label}</td>
                  <td className="py-1.5 pr-3 text-xs">{expected}</td>
                  <td className="py-1.5 pr-3">
                    <span className={pass ? "text-emerald-600" : "text-red-600"}>
                      {actual.length > 30 ? actual.slice(0, 30) + "..." : actual}{" "}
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
          <strong>.env.example contains the KEY but never the VALUE:</strong>{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            .env.example
          </code>{" "}
          is committed to git — it documents <em>which</em> variables your app
          needs so other developers know what to configure. But the actual
          secret value (an API key, database password, etc.) goes in{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            .env.local
          </code>
          , which is gitignored. If you put real secrets in{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            .env.example
          </code>
          , anyone who clones your repo (or browses it on GitHub) sees them —
          that&apos;s a security leak. The example file says &quot;you need
          API_KEY&quot;; the developer fills in their own value locally.
        </p>
      </div>
    </div>
  );
}
