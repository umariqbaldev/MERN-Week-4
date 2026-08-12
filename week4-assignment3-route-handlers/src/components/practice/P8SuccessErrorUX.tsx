/**
 * P8 — CHALLENGE: Design the success/error UX flow
 *
 * After a valid submit, what resets, what message shows, and how does
 * the user know it worked without a full reload?
 *
 * WHY:   "The success path confirms visibly" is graded; a good flow is
 *        the difference between "did it submit?" and obvious confirmation.
 * HINT:  Clear the fields (or show a confirmation panel), announce success,
 *        keep the error inline on failure.
 * CHECK: A valid submit visibly confirms and clears or locks the form;
 *        an invalid submit keeps the entered values AND shows the field
 *        messages — nothing is lost.
 *
 * DEEPER: For accessibility, how do you announce the result to screen
 *         readers (e.g. an aria-live region)?
 */
export default function P8SuccessErrorUX() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P8. Success/Error UX Flow — Visible Feedback
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        After submit: what resets, what stays, and how does the user know?
      </p>

      {/* Success flow */}
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950">
        <h4 className="mb-2 font-semibold text-emerald-800 dark:text-emerald-200">
          On Valid Submit (Success):
        </h4>
        <div className="space-y-2 text-sm text-emerald-700 dark:text-emerald-300">
          <p>
            1. <strong>Button shows spinner</strong> — &quot;Submitting...&quot;
            with a loading animation. Button is disabled to prevent
            double-submit.
          </p>
          <p>
            2. <strong>Server action processes</strong> — zod validates
            (passes), action runs, returns{" "}
            <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
              {"{"} status: &apos;success&apos;, message: &apos;Thanks, Alice!&apos; {"}"}
            </code>
            .
          </p>
          <p>
            3. <strong>Form clears</strong> — all fields reset via{" "}
            <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
              formRef.current?.reset()
            </code>
            . The user sees a clean form, ready for another entry.
          </p>
          <p>
            4. <strong>Success message appears</strong> — a green banner
            below the form says &quot;Thanks, Alice! Your submission was
            received.&quot; No page reload — the update happens in-place.
          </p>
        </div>
      </div>

      {/* Error flow */}
      <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950">
        <h4 className="mb-2 font-semibold text-red-800 dark:text-red-200">
          On Invalid Submit (Error):
        </h4>
        <div className="space-y-2 text-sm text-red-700 dark:text-red-300">
          <p>
            1. <strong>Button shows spinner briefly</strong> — same loading
            state while the server validates.
          </p>
          <p>
            2. <strong>Server action rejects</strong> — zod catches the
            errors, returns{" "}
            <code className="rounded bg-red-100 px-1 dark:bg-red-900">
              {"{"} status: &apos;error&apos;, message: &apos;age: Must be 18 or older&apos; {"}"}
            </code>
            .
          </p>
          <p>
            3. <strong>Form values preserved</strong> — the user&apos;s
            input stays in the fields. Nothing is lost — they only need to
            fix the invalid fields.
          </p>
          <p>
            4. <strong>Error message appears</strong> — a red banner below
            the form shows exactly what&apos;s wrong. Button re-enables so
            they can fix and resubmit.
          </p>
        </div>
      </div>

      {/* Key principle */}
      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <p className="font-semibold text-gray-800 dark:text-gray-200">
          The core UX principles:
        </p>
        <div className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
          <p>
            ✓ <strong>Success clears, error preserves</strong> — don&apos;t
            make the user re-type everything on a failed validation.
          </p>
          <p>
            ✓ <strong>No full reload</strong> — the state updates in-place
            via React re-render, not a page navigation.
          </p>
          <p>
            ✓ <strong>Disabled during submit</strong> — prevents
            double-submit and gives visual feedback that something is
            happening.
          </p>
          <p>
            ✓ <strong>Message is specific</strong> — not just &quot;Error&quot;
            but &quot;age: Must be 18 or older&quot; so the user knows
            exactly what to fix.
          </p>
        </div>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Accessibility with aria-live:</strong> Sighted users see
          the green/red banner appear — but screen reader users need to be
          told too. We wrap the success/error messages in a{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            {"<div role=\"alert\" aria-live=\"polite\">"}
          </code>
          . The{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            role=&quot;alert&quot;
          </code>{" "}
          tells the screen reader &quot;this is important&quot;, and{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            aria-live=&quot;polite&quot;
          </code>{" "}
          means &quot;announce this when you finish your current sentence&quot;
          (not interrupting mid-word). When the state changes from{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            submitting
          </code>{" "}
          to{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            success
          </code>{" "}
          or{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            error
          </code>
          , the new content inside the live region is automatically read
          aloud — no extra JavaScript needed.
        </p>
      </div>
    </div>
  );
}
