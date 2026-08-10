/**
 * P7 — CHALLENGE: Trace a navigation click end-to-end
 *
 * A user clicks a <Link> to an async route — list the sequence:
 * prefetch → client nav → loading.tsx fallback → server render → segment swap
 *
 * WHY:   Seeing the whole pipeline explains why the network tab shows
 *        no document reload yet a loading UI still appears.
 * HINT:  Prefetch happens on hover or when the link enters the viewport;
 *        the click swaps only the changed segment.
 * CHECK: Your sequence explains both graded observations — no full reload
 *        AND a visible loading.tsx.
 *
 * DEEPER: Which segments are reused versus re-rendered when navigating
 *         between two children of the same layout?
 */
export default function P7NavigationTrace() {
  const steps = [
    {
      step: 1,
      title: "Prefetch",
      color: "bg-purple-100 dark:bg-purple-950 border-purple-300 dark:border-purple-700",
      textColor: "text-purple-800 dark:text-purple-200",
      description:
        "When a <Link> enters the viewport (or is hovered), Next.js prefetches the route's RSC payload in the background. This happens BEFORE the user clicks.",
    },
    {
      step: 2,
      title: "Click → Client Navigation",
      color: "bg-blue-100 dark:bg-blue-950 border-blue-300 dark:border-blue-700",
      textColor: "text-blue-800 dark:text-blue-200",
      description:
        "The click is intercepted by Next.js (not the browser). No full document request is made. The router starts transitioning to the new route client-side.",
    },
    {
      step: 3,
      title: "loading.tsx Fallback",
      color: "bg-amber-100 dark:bg-amber-950 border-amber-300 dark:border-amber-700",
      textColor: "text-amber-800 dark:text-amber-200",
      description:
        "If the new page is an async Server Component (hasn't finished rendering yet), the Suspense boundary kicks in and shows loading.tsx as the fallback UI immediately.",
    },
    {
      step: 4,
      title: "Server Render",
      color: "bg-emerald-100 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-700",
      textColor: "text-emerald-800 dark:text-emerald-200",
      description:
        "On the server, the async page component runs its awaits (fetch, database query, artificial delay). Once complete, the server sends the rendered RSC payload to the client.",
    },
    {
      step: 5,
      title: "Segment Swap",
      color: "bg-cyan-100 dark:bg-cyan-950 border-cyan-300 dark:border-cyan-700",
      textColor: "text-cyan-800 dark:text-cyan-200",
      description:
        "The client receives the RSC payload and swaps ONLY the changed segment (the page content). Shared layouts (Header, etc.) stay mounted — they're not re-rendered or re-mounted.",
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P7. Navigation Click Trace (End-to-End)
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        What happens when a user clicks a{" "}
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">&lt;Link&gt;</code> to an async
        route — step by step.
      </p>

      {/* Timeline */}
      <div className="space-y-3">
        {steps.map(({ step, title, color, textColor, description }) => (
          <div
            key={step}
            className={`rounded-lg border p-4 ${color}`}
          >
            <div className="flex items-center gap-2">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white`}>
                {step}
              </span>
              <h4 className={`font-semibold ${textColor}`}>{title}</h4>
            </div>
            <p className={`mt-2 text-sm ${textColor}`}>{description}</p>
          </div>
        ))}
      </div>

      {/* Network tab explanation */}
      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <strong>Why no full reload + loading UI:</strong> The click is handled
          client-side (step 2), so the browser never requests a new HTML
          document — that&apos;s why the network tab shows no full reload. But
          the server still needs time to render the async component, so
          loading.tsx fills the gap (step 3). Both observations are true
          simultaneously.
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Segment reuse:</strong> When navigating between{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/dashboard</code> and{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">/dashboard/settings</code>,
          they share the same parent layout{" "}
          (<code className="rounded bg-amber-100 px-1 dark:bg-amber-900">dashboard/layout.tsx</code>).
          Next.js reuses the layout segment — the dashboard sub-nav stays
          mounted, keeps its state, and doesn&apos;t re-render. Only the{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">{"{children}"}</code> slot
          inside that layout gets swapped. This is called{" "}
          <strong>partial rendering</strong> — React only re-renders the segments
          that change, which is what makes navigation feel instant even for
          complex nested layouts.
        </p>
      </div>
    </div>
  );
}
