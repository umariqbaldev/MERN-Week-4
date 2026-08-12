/**
 * P5 — CORE: Map the detail route's files
 *
 * Which file renders the page, which shows the fallback during its fetch,
 * which catches a thrown error, and which handles a missing country?
 *
 * WHY:   This assignment requires loading.tsx + error.tsx on the detail
 *        route and a not-found path — knowing each file's job is the point.
 * HINT:  page.tsx, loading.tsx, error.tsx, and notFound() → not-found.tsx
 * CHECK: A slow fetch shows loading.tsx; a thrown fetch error shows
 *        error.tsx; a bad [code] shows the not-found UI — three distinct
 *        outcomes.
 *
 * DEEPER: A 404 from the API versus an unreachable API — which should
 *         map to not-found and which to error?
 */
export default function P5DetailRouteFiles() {
  const files = [
    {
      file: "page.tsx",
      role: "Renders the page",
      color: "bg-blue-100 border-blue-300 dark:bg-blue-950 dark:border-blue-700",
      textColor: "text-blue-800 dark:text-blue-200",
      description:
        "The main component. Reads the [code] param, validates it, fetches the country, and renders the detail view. It's an async Server Component.",
      trigger: "Every navigation to /country/[code]",
    },
    {
      file: "loading.tsx",
      role: "Suspense fallback",
      color: "bg-amber-100 border-amber-300 dark:bg-amber-950 dark:border-amber-700",
      textColor: "text-amber-800 dark:text-amber-200",
      description:
        "Shows a skeleton UI while page.tsx awaits its fetch. Automatically wrapped in <Suspense> by Next.js. Renders immediately so the user sees instant feedback.",
      trigger: "While the async fetch is in progress",
    },
    {
      file: "error.tsx",
      role: "Error boundary",
      color: "bg-red-100 border-red-300 dark:bg-red-950 dark:border-red-700",
      textColor: "text-red-800 dark:text-red-200",
      description:
        "Catches thrown errors during server rendering (e.g., API unreachable, 500 response). Must be 'use client'. Receives error and reset props.",
      trigger: "When the fetch throws (server error, network failure)",
    },
    {
      file: "not-found.tsx",
      role: "404 handler",
      color: "bg-purple-100 border-purple-300 dark:bg-purple-950 dark:border-purple-700",
      textColor: "text-purple-800 dark:text-purple-200",
      description:
        "Renders when notFound() is called from page.tsx — either because the code is malformed (validateCode fails) or the API returns 404 (country doesn't exist).",
      trigger: "When notFound() is called (bad or non-existent code)",
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P5. Detail Route File Map
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Which file in{" "}
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
          app/country/[code]/
        </code>{" "}
        does what?
      </p>

      {/* File map */}
      <div className="space-y-3">
        {files.map(({ file, role, color, textColor, description, trigger }) => (
          <div
            key={file}
            className={`rounded-lg border p-4 ${color}`}
          >
            <div className="flex items-center gap-3">
              <code className={`font-bold ${textColor}`}>{file}</code>
              <span className={`text-sm font-medium ${textColor}`}>
                — {role}
              </span>
            </div>
            <p className={`mt-2 text-sm ${textColor}`}>{description}</p>
            <p className={`mt-1 text-xs ${textColor} opacity-75`}>
              <strong>Triggers:</strong> {trigger}
            </p>
          </div>
        ))}
      </div>

      {/* Three distinct outcomes */}
      <div className="mt-4 rounded-lg bg-emerald-50 p-4 dark:bg-emerald-950">
        <p className="mb-2 font-semibold text-emerald-700 dark:text-emerald-300">
          Three distinct outcomes for /country/[code]:
        </p>
        <div className="space-y-1 text-sm text-emerald-700 dark:text-emerald-300">
          <p>
            ✓{" "}
            <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
              /country/FRA
            </code>{" "}
            → page.tsx renders the detail (with loading.tsx during fetch)
          </p>
          <p>
            ✓{" "}
            <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
              /country/ZZZ
            </code>{" "}
            → not-found.tsx (well-formed but non-existent)
          </p>
          <p>
            ✓{" "}
            <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
              /country/x
            </code>{" "}
            → not-found.tsx (malformed — caught before fetching)
          </p>
        </div>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>404 from the API vs unreachable API:</strong> A{" "}
          <strong>404 response</strong> means &quot;this country code
          doesn&apos;t exist in the database&quot; — that&apos;s expected
          absence, so it maps to{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            notFound()
          </code>{" "}
          →{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            not-found.tsx
          </code>{" "}
          (HTTP 404). An <strong>unreachable API</strong> (network error,
          500, timeout) means &quot;something broke&quot; — that&apos;s
          unexpected failure, so we{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            throw
          </code>{" "}
          →{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            error.tsx
          </code>{" "}
          (HTTP 500) with a &quot;Try again&quot; button. Different
          semantics, different UIs, different HTTP status codes.
        </p>
      </div>
    </div>
  );
}
