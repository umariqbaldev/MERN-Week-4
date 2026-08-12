/**
 * P8 — CHALLENGE: Trace a border-link click end-to-end
 *
 * A user on France's page clicks the Spain border link — what stays
 * (the layout/nav), what re-renders, and where does Spain's data get fetched?
 *
 * WHY:   This ties layouts, dynamic routes, and server fetching into
 *        the one flow this assignment is built around.
 * HINT:  The shared layout persists; only the detail segment re-renders;
 *        Spain's fetch runs on the server for the new [code].
 * CHECK: The nav header does not re-mount across the navigation; the URL
 *        becomes /country/ESP; the new country's fields render.
 *
 * DEEPER: If you prefetch border links, when does Spain's data load
 *         relative to the click?
 */
export default function P8BorderClickTrace() {
  const steps = [
    {
      step: 1,
      title: "User clicks Spain border link",
      color: "bg-purple-100 dark:bg-purple-950 border-purple-300 dark:border-purple-700",
      textColor: "text-purple-800 dark:text-purple-200",
      description:
        'The user is on /country/FRA and clicks the <Link href="/country/ESP"> for Spain. This is a Next.js <Link>, so the click is intercepted client-side — no full page reload.',
    },
    {
      step: 2,
      title: "Layout stays mounted",
      color: "bg-blue-100 dark:bg-blue-950 border-blue-300 dark:border-blue-700",
      textColor: "text-blue-800 dark:text-blue-200",
      description:
        "The root layout (app/layout.tsx) with the Header/nav stays mounted. It does NOT re-render or re-mount. The nav header keeps its state, focus, scroll position — everything. Only the {children} slot inside the layout will change.",
    },
    {
      step: 3,
      title: "loading.tsx shows (Suspense fallback)",
      color: "bg-amber-100 dark:bg-amber-950 border-amber-300 dark:border-amber-700",
      textColor: "text-amber-800 dark:text-amber-200",
      description:
        "The detail route's loading.tsx renders immediately as the Suspense fallback. The user sees the skeleton UI while Spain's data is being fetched. This provides instant visual feedback.",
    },
    {
      step: 4,
      title: "Server fetches Spain's data",
      color: "bg-emerald-100 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-700",
      textColor: "text-emerald-800 dark:text-emerald-200",
      description:
        "On the server, page.tsx runs for [code]='ESP'. It calls fetchCountryByCode('ESP'), which hits restcountries.conventus.de from the server. The browser does NOT make this API call — it sees only an RSC payload request to the Next.js server.",
    },
    {
      step: 5,
      title: "Detail segment swaps in",
      color: "bg-cyan-100 dark:bg-cyan-950 border-cyan-300 dark:border-cyan-700",
      textColor: "text-cyan-800 dark:text-cyan-200",
      description:
        "The server sends the rendered RSC payload back. The client swaps ONLY the [code] segment content — Spain's flag, name, population, borders replace France's. The URL changes to /country/ESP. The layout and nav are untouched.",
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P8. Border-Link Click Trace (End-to-End)
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        What happens when a user clicks Spain&apos;s border link on
        France&apos;s detail page — step by step.
      </p>

      {/* Timeline */}
      <div className="space-y-3">
        {steps.map(({ step, title, color, textColor, description }) => (
          <div key={step} className={`rounded-lg border p-4 ${color}`}>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                {step}
              </span>
              <h4 className={`font-semibold ${textColor}`}>{title}</h4>
            </div>
            <p className={`mt-2 text-sm ${textColor}`}>{description}</p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <strong>Summary:</strong> The click is handled client-side (no full
          reload). The layout/nav persists. The data is fetched on the server
          (no restcountries.conventus.de call in the browser). Only the [code] segment
          content swaps. This is partial rendering + server fetching working
          together.
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Prefetching border links:</strong> Next.js{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            &lt;Link&gt;
          </code>{" "}
          prefetches by default. When border links enter the viewport (or
          are hovered), Next.js begins fetching their RSC payloads in the
          background — <strong>before</strong> the user clicks. This means
          when the user clicks Spain, the RSC payload may already be cached
          in the client router. The data &quot;loaded&quot; when the link
          entered the viewport (potentially seconds before the click), so
          the navigation feels <strong>instant</strong> — loading.tsx may
          flash for only a moment or not at all. The prefetch includes a
          partial RSC payload (the static parts); the dynamic parts (the
          actual fetch) may still need to run on click, but the shell is
          ready. This is why border links feel faster than the first page
          load.
        </p>
      </div>
    </div>
  );
}
