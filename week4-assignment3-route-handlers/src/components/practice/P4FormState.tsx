/**
 * P4 — CORE: Model the form's result as a discriminated union
 *
 * { status: 'idle' | 'submitting' | 'success' } |
 * { status: 'error'; message: string }
 * What renders in each?
 *
 * WHY:   "Explicit success and error handling" is graded; a typed result
 *        state makes both paths impossible to forget.
 * HINT:  A union where only the error variant carries a message.
 * CHECK: Only the error variant has .message (TypeScript enforces it);
 *        the UI shows a spinner on submitting, a confirmation on success,
 *        the message on error.
 *
 * DEEPER: How does this state shape prevent the double-submit bug
 *         (clicking submit while already submitting)?
 */
export default function P4FormState() {
  const states = [
    {
      status: "idle",
      color: "bg-gray-100 border-gray-300 dark:bg-gray-900 dark:border-gray-600",
      textColor: "text-gray-800 dark:text-gray-200",
      renders: "Form is ready to fill. Submit button is active. No messages displayed.",
      hasMessage: false,
    },
    {
      status: "submitting",
      color: "bg-blue-100 border-blue-300 dark:bg-blue-950 dark:border-blue-700",
      textColor: "text-blue-800 dark:text-blue-200",
      renders: "Button shows a spinner and is disabled. Prevents double-submit. Form fields may be read-only.",
      hasMessage: false,
    },
    {
      status: "success",
      color: "bg-emerald-100 border-emerald-300 dark:bg-emerald-950 dark:border-emerald-700",
      textColor: "text-emerald-800 dark:text-emerald-200",
      renders: "Confirmation message shown (e.g., \"Thanks, Alice!\"). Form is cleared/reset. Submit button re-enabled.",
      hasMessage: false,
    },
    {
      status: "error",
      color: "bg-red-100 border-red-300 dark:bg-red-950 dark:border-red-700",
      textColor: "text-red-800 dark:text-red-200",
      renders: "Error message shown inline. Entered values preserved — nothing is lost. Submit button re-enabled so the user can fix and retry.",
      hasMessage: true,
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P4. Form State — Discriminated Union
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Model the form result so TypeScript enforces every state is handled.
      </p>

      {/* Type definition */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">type</span>{" "}
          <span className="text-yellow-400">FormState</span> =
        </p>
        <p className="ml-4">
          | {"{"} status: <span className="text-emerald-400">&apos;idle&apos;</span> {"}"}
        </p>
        <p className="ml-4">
          | {"{"} status: <span className="text-emerald-400">&apos;submitting&apos;</span> {"}"}
        </p>
        <p className="ml-4">
          | {"{"} status: <span className="text-emerald-400">&apos;success&apos;</span> {"}"}
        </p>
        <p className="ml-4">
          | {"{"} status: <span className="text-emerald-400">&apos;error&apos;</span>; message: <span className="text-blue-400">string</span> {"}"};
        </p>
      </div>

      {/* State map */}
      <div className="mt-4 space-y-3">
        {states.map(({ status, color, textColor, renders, hasMessage }) => (
          <div key={status} className={`rounded-lg border p-4 ${color}`}>
            <div className="flex items-center gap-3">
              <code className={`font-bold ${textColor}`}>
                status: &apos;{status}&apos;
              </code>
              {hasMessage && (
                <span className={`text-xs ${textColor} opacity-75`}>
                  + message: string
                </span>
              )}
            </div>
            <p className={`mt-2 text-sm ${textColor}`}>{renders}</p>
          </div>
        ))}
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Preventing double-submit:</strong> When the user clicks
          submit, the state moves to{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            &apos;submitting&apos;
          </code>
          . The submit button checks{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            disabled={"{"}isPending{"}"}
          </code>{" "}
          — while the state is &apos;submitting&apos;, the button is disabled and
          clicking it does nothing. Without this guard, a user could click
          submit 5 times and create 5 duplicate records. The discriminated
          union makes this automatic: your render function switches on{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            state.status
          </code>{" "}
          and the &apos;submitting&apos; branch disables the button by design,
          not by accident.
        </p>
      </div>
    </div>
  );
}
