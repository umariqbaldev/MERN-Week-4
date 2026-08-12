/**
 * P3 — CORE: Why server fetching means no browser network request
 *
 * Explain why fetching the list in a Server Component means no list
 * network request appears in the browser on first load.
 *
 * WHY:   This assignment grades exactly that observation — it separates
 *        Server from Client data fetching.
 * HINT:  The fetch runs on the server during render; the browser
 *        receives HTML, not a loading spinner.
 * CHECK: On first load the browser network tab shows the document/RSC
 *        payload but no restcountries.conventus.de request; the data is already
 *        in the HTML.
 *
 * DEEPER: When you later navigate client-side to a detail page, where
 *         does that fetch run, and does it show in the browser?
 */
export default function P3ServerFetching() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P3. Server Fetching — No Browser Network Request
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Why does fetching in a Server Component mean no API call in the
        browser?
      </p>

      {/* Visual explanation */}
      <div className="space-y-4">
        {/* Server-side flow */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
          <h4 className="mb-2 font-semibold text-blue-800 dark:text-blue-200">
            What happens on the SERVER:
          </h4>
          <div className="flex items-center gap-2 text-sm text-blue-700 dark:text-blue-300">
            <span className="rounded bg-blue-200 px-2 py-0.5 font-mono text-xs dark:bg-blue-800">
              page.tsx renders
            </span>
            <span>→</span>
            <span className="rounded bg-blue-200 px-2 py-0.5 font-mono text-xs dark:bg-blue-800">
              fetch(restcountries.conventus.de)
            </span>
            <span>→</span>
            <span className="rounded bg-blue-200 px-2 py-0.5 font-mono text-xs dark:bg-blue-800">
              HTML with data embedded
            </span>
            <span>→</span>
            <span className="rounded bg-blue-200 px-2 py-0.5 font-mono text-xs dark:bg-blue-800">
              Sent to browser
            </span>
          </div>
        </div>

        {/* What the browser sees */}
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950">
          <h4 className="mb-2 font-semibold text-emerald-800 dark:text-emerald-200">
            What the BROWSER receives:
          </h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">
            Finished HTML with all 250 countries already rendered as cards.
            The browser&apos;s network tab shows only the document request
            (HTML) and static assets (JS, CSS, images) — no
            restcountries.conventus.de fetch appears because the server already did
            that work.
          </p>
        </div>

        {/* Contrast with client fetching */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
          <h4 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">
            Compare: If we used Client-side fetching (useEffect + fetch):
          </h4>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <p>
              1. Browser loads an empty page shell (HTML with no data)
            </p>
            <p>
              2. JavaScript runs, triggers a fetch to restcountries.conventus.de
            </p>
            <p>3. User sees a loading spinner while waiting</p>
            <p>
              4. Data arrives, React re-renders with the country cards
            </p>
            <p className="mt-2 font-medium text-gray-700 dark:text-gray-300">
              With Server Components, steps 2–4 don&apos;t exist. The user
              sees data immediately.
            </p>
          </div>
        </div>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Client-side navigation to a detail page:</strong> When you
          click a country card (a{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            &lt;Link&gt;
          </code>
          ), Next.js navigates client-side — no full page reload. But the
          detail page is also a Server Component, so the fetch still runs{" "}
          <strong>on the server</strong>. The client sends an RSC (React
          Server Component) request to the server, the server fetches from
          restcountries.conventus.de, renders the component, and sends the RSC payload
          back. You WILL see a network request in the browser, but it&apos;s
          to your own Next.js server (an RSC payload), not to
          restcountries.conventus.de. The API key / external data source stays
          completely server-side.
        </p>
      </div>
    </div>
  );
}
