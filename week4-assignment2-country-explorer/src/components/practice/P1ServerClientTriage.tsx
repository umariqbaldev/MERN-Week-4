/**
 * P1 — WARM-UP: Server vs Client Component Triage
 *
 * For each piece — list fetch, detail fetch, search box, region filter,
 * nav header — label it Server or Client Component with a one-word reason.
 *
 * WHY:   "Everything that can stay a Server Component does" is the
 *        assignment. This triage IS the assignment.
 * HINT:  Interactivity, state, or handlers → Client; pure data plus
 *        markup → Server.
 * CHECK: Both fetches are Server; only the search/region filter is
 *        'use client'; the nav is Server unless it holds interactive state.
 *
 * DEEPER: The search box is a Client island inside a Server list —
 *         how does the server-rendered list hand data to the client
 *         filter without becoming client itself?
 */
export default function P1ServerClientTriage() {
  const pieces = [
    {
      name: "List fetch (app/page.tsx)",
      type: "Server",
      reason: "Data",
      color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      explanation:
        "Fetches from restcountries.conventus.de during server rendering. The browser never sees this network request — it receives finished HTML with all countries already embedded.",
    },
    {
      name: "Detail fetch (app/country/[code]/page.tsx)",
      type: "Server",
      reason: "Data",
      color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      explanation:
        "Fetches a single country on the server using the dynamic [code] param. Same pattern — the browser gets HTML, not a loading spinner.",
    },
    {
      name: "Search box",
      type: "Client",
      reason: "State",
      color: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
      explanation:
        "Holds a search string in useState and filters on every keystroke. Needs 'use client' because of the interactive state and onChange handler.",
    },
    {
      name: "Region filter (dropdown)",
      type: "Client",
      reason: "State",
      color: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
      explanation:
        "Holds a selected region in useState. Same component as the search box — both live inside <CountrySearch />, a single Client Component.",
    },
    {
      name: "Nav header",
      type: "Client",
      reason: "Hook",
      color: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
      explanation:
        "Uses usePathname() to highlight the active nav link. Without that hook it could stay Server, but active highlighting requires knowing the current URL on the client.",
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P1. Server vs Client Component Triage
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Label each piece as Server or Client with a one-word reason.
      </p>

      {/* Triage table */}
      <div className="space-y-3">
        {pieces.map(({ name, type, reason, color, explanation }) => (
          <div
            key={name}
            className="rounded-lg border border-gray-100 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900"
          >
            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-bold ${color}`}
              >
                {type}
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                {name}
              </span>
              <span className="ml-auto text-xs font-medium text-gray-500 dark:text-gray-400">
                Reason: {reason}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {explanation}
            </p>
          </div>
        ))}
      </div>

      {/* The rule */}
      <div className="mt-4 rounded-lg bg-emerald-50 p-4 dark:bg-emerald-950">
        <p className="text-sm text-emerald-700 dark:text-emerald-300">
          <strong>Rule:</strong> Server by default, Client only where it earns
          it. In this app, only the search/filter and nav header are Client —
          everything else stays Server.
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Client island pattern:</strong> The search box is{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            &apos;use client&apos;
          </code>{" "}
          but lives inside the Server-rendered list page. How? The Server
          Component (page.tsx) fetches the country array and passes it as{" "}
          <strong>props</strong> to the Client Component. React serializes
          the props at the server/client boundary — the data crosses as JSON
          in the RSC payload, not via a client-side fetch. The page itself
          never becomes client; it just renders a client child. This is
          exactly like a Server Component rendering{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            {`<CountrySearch countries={countries} />`}
          </code>{" "}
          — the parent stays server, the child is the interactive island.
        </p>
      </div>
    </div>
  );
}
