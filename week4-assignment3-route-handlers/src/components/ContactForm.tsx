"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact, type FormState } from "@/lib/actions";

const initialState: FormState = { status: "idle" };

/**
 * ContactForm — 'use client' component
 *
 * Submits to a server action with zod validation.
 * Shows explicit success and error handling:
 * - idle: form ready to fill
 * - submitting: button disabled with spinner (prevents double-submit)
 * - success: confirmation message, form cleared
 * - error: inline error message, entered values preserved
 */
export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the form on success
  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="mx-auto max-w-md">
      <form ref={formRef} action={formAction} className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your full name"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800"
            required
          />
        </div>

        {/* Age */}
        <div>
          <label htmlFor="age" className="mb-1 block text-sm font-medium">
            Age
          </label>
          <input
            type="number"
            id="age"
            name="age"
            placeholder="18"
            min={1}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Submitting...
            </span>
          ) : (
            "Submit"
          )}
        </button>
      </form>

      {/* Success message */}
      {state.status === "success" && (
        <div
          role="alert"
          aria-live="polite"
          className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
        >
          {state.message}
        </div>
      )}

      {/* Error message */}
      {state.status === "error" && (
        <div
          role="alert"
          aria-live="polite"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"
        >
          {state.message}
        </div>
      )}
    </div>
  );
}
