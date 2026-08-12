/**
 * P5 — CORE: Explain the env variable boundary
 *
 * Why process.env.API_KEY read inside a route handler never ships to the
 * browser, but the same read in a Client Component (without NEXT_PUBLIC_
 * prefix) is undefined.
 *
 * WHY:   Environment handling is graded ("reads config from env … no
 *        secrets committed"); the server/client boundary is a common leak.
 * HINT:  Server code sees all environment variables; client code only
 *        sees the NEXT_PUBLIC_-prefixed ones.
 * CHECK: process.env.API_KEY is defined in the route handler; the same
 *        variable is undefined in a 'use client' component unless
 *        renamed NEXT_PUBLIC_*.
 *
 * DEEPER: Which of your variables is safe to expose as NEXT_PUBLIC_*
 *         and which must never be — how do you decide?
 */
export default function P5EnvBoundary() {
  const scenarios = [
    {
      location: "Route Handler (server)",
      code: "process.env.API_KEY",
      result: "✓ Defined — contains the secret value",
      safe: true,
      explanation:
        "Route handlers run exclusively on the server. All env variables are available. The value never reaches the browser bundle.",
    },
    {
      location: "Server Component",
      code: "process.env.API_KEY",
      result: "✓ Defined — same as route handler",
      safe: true,
      explanation:
        "Server Components also run on the server. They can read any env variable. The rendered HTML is sent to the browser, but the variable value itself is not exposed in the JS bundle.",
    },
    {
      location: "'use client' Component",
      code: "process.env.API_KEY",
      result: "✗ undefined",
      safe: false,
      explanation:
        "Client Components are bundled and shipped to the browser. Next.js strips all env variables that don't start with NEXT_PUBLIC_ from the client bundle — so this reads undefined.",
    },
    {
      location: "'use client' Component",
      code: "process.env.NEXT_PUBLIC_APP_NAME",
      result: "✓ Defined — inlined into the client bundle",
      safe: true,
      explanation:
        "Variables prefixed with NEXT_PUBLIC_ are explicitly opted in for browser exposure. Next.js inlines their values into the client JS at build time. Anyone can see them in the browser.",
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P5. Environment Variable Boundary — Server vs Client
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Why secrets stay on the server and what{" "}
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
          NEXT_PUBLIC_
        </code>{" "}
        changes.
      </p>

      {/* Scenario cards */}
      <div className="space-y-3">
        {scenarios.map(({ location, code, result, safe, explanation }, i) => (
          <div
            key={i}
            className={`rounded-lg border p-4 ${
              safe
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950"
                : "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded px-2 py-0.5 text-xs font-medium ${
                  safe
                    ? "bg-emerald-200 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
                    : "bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200"
                }`}
              >
                {location}
              </span>
              <code
                className={`text-sm font-mono ${
                  safe
                    ? "text-emerald-700 dark:text-emerald-300"
                    : "text-red-700 dark:text-red-300"
                }`}
              >
                {code}
              </code>
            </div>
            <p
              className={`mt-1 text-sm font-medium ${
                safe
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-red-700 dark:text-red-300"
              }`}
            >
              {result}
            </p>
            <p
              className={`mt-1 text-sm ${
                safe
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {explanation}
            </p>
          </div>
        ))}
      </div>

      {/* Visual diagram */}
      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">
          The boundary:
        </h4>
        <div className="font-mono text-sm">
          <p className="text-emerald-600 dark:text-emerald-400">
            SERVER (route.ts, page.tsx without &apos;use client&apos;)
          </p>
          <p className="ml-4 text-emerald-600 dark:text-emerald-400">
            └── process.env.* → ALL variables available
          </p>
          <p className="mt-2 text-gray-400">
            ─── bundle boundary ───────────────────
          </p>
          <p className="mt-2 text-amber-600 dark:text-amber-400">
            CLIENT (&apos;use client&apos; components)
          </p>
          <p className="ml-4 text-amber-600 dark:text-amber-400">
            └── process.env.NEXT_PUBLIC_* → only these
          </p>
          <p className="ml-4 text-red-500">
            └── process.env.API_KEY → undefined (stripped)
          </p>
        </div>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Deciding what to expose:</strong> The rule is simple —
          anything that grants access or authority must stay server-only:
          API keys, database passwords, JWT secrets, payment processor
          tokens. These are{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            API_KEY
          </code>
          ,{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            DATABASE_URL
          </code>
          ,{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            STRIPE_SECRET_KEY
          </code>
          . Variables that are safe to expose via{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            NEXT_PUBLIC_
          </code>{" "}
          are things the user would see anyway: the app name, a public
          analytics ID, a public Stripe publishable key, or the app&apos;s
          base URL. Ask: &quot;If a stranger saw this value, could they
          access anything they shouldn&apos;t?&quot; If yes → server-only.
          If no → safe for{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            NEXT_PUBLIC_
          </code>
          .
        </p>
      </div>
    </div>
  );
}
