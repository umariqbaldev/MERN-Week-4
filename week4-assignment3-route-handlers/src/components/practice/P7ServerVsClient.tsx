/**
 * P7 — CHALLENGE: Server action vs client fetch to a route handler
 *
 * Contrast a server action against a client fetch to a route handler
 * for this form: where does validation run, where do secrets stay,
 * and what does the user see with JavaScript disabled?
 *
 * WHY:   This assignment lets you pick either path; knowing the
 *        trade-off is the point of picking.
 * HINT:  Server actions run on the server and can progressively enhance;
 *        a client fetch needs JavaScript and a separate endpoint.
 * CHECK: In the server-action version the API secret never reaches the
 *        browser bundle; validation you trust runs on the server in
 *        both cases.
 *
 * DEEPER: If you validate ONLY on the client, what's the exploit —
 *         and why must the server re-validate regardless?
 */
export default function P7ServerVsClient() {
  const comparisons = [
    {
      aspect: "Where validation runs",
      serverAction: "On the server — inside the action function. The raw FormData is sent to the server, parsed by zod there.",
      clientFetch: "On the client first (for UX), then on the server API endpoint (for security). Two validation passes.",
    },
    {
      aspect: "Where secrets stay",
      serverAction: "Secrets (API_KEY, DB_URL) stay in the server action — never in the browser bundle. The action is server-only code.",
      clientFetch: "Secrets stay in the route handler (app/api/.../route.ts). The client never sees them. Same boundary, different file.",
    },
    {
      aspect: "JavaScript disabled?",
      serverAction: "Still works! Server actions use native HTML form submission as a fallback. The form posts to the server and the page re-renders with the result.",
      clientFetch: "Broken. fetch() is JavaScript — without JS, the button does nothing. The form needs JS to function at all.",
    },
    {
      aspect: "Network calls",
      serverAction: "One — the form submits directly to the server action. No separate API endpoint needed.",
      clientFetch: "Two files — the client component and the API route. The fetch() call is explicit and you manage loading/error states manually.",
    },
    {
      aspect: "Progressive enhancement",
      serverAction: "Built-in. Works without JS, then enhances with client-side transitions when JS loads.",
      clientFetch: "Not built-in. You'd need a <noscript> fallback or a separate form-post endpoint for no-JS support.",
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P7. Server Action vs Client Fetch — Trade-offs
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Two paths to the same goal — submitting a form and validating input.
      </p>

      {/* Comparison table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b-2 border-gray-200 dark:border-gray-600">
              <th className="pb-2 pr-3 font-semibold">Aspect</th>
              <th className="pb-2 pr-3 font-semibold text-blue-700 dark:text-blue-300">
                Server Action
              </th>
              <th className="pb-2 font-semibold text-amber-700 dark:text-amber-300">
                Client Fetch → Route Handler
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map(({ aspect, serverAction, clientFetch }) => (
              <tr
                key={aspect}
                className="border-b border-gray-100 dark:border-gray-700"
              >
                <td className="py-2 pr-3 font-medium">{aspect}</td>
                <td className="py-2 pr-3 text-blue-700 dark:text-blue-300">
                  {serverAction}
                </td>
                <td className="py-2 text-amber-700 dark:text-amber-300">
                  {clientFetch}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Our choice */}
      <div className="mt-4 rounded-lg bg-blue-50 p-4 dark:bg-blue-950">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>This assignment uses a Server Action</strong> because it
          keeps validation and secrets in one place (no separate API route
          needed for the form), supports progressive enhancement, and
          integrates cleanly with{" "}
          <code className="rounded bg-blue-100 px-1 dark:bg-blue-900">
            useActionState
          </code>
          .
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Client-only validation = no real security:</strong> If you
          validate only on the client, an attacker can bypass it entirely —
          open DevTools, disable JavaScript, use{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            curl
          </code>{" "}
          or Postman to call your endpoint directly with any data they
          want. Client validation is a <em>courtesy</em> to the user (fast
          feedback, no round-trip wait), not a security measure. The server
          must <em>always</em> re-validate because it&apos;s the only code
          the attacker can&apos;t modify. This is why our server action
          runs{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            parseForm(formData)
          </code>{" "}
          with zod on every submission — even though the HTML form has{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            required
          </code>{" "}
          and{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            type=&quot;email&quot;
          </code>{" "}
          attributes doing client-side checks.
        </p>
      </div>
    </div>
  );
}
