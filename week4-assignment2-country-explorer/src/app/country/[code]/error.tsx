"use client";

/**
 * error.tsx — Error boundary for the /country/[code] route.
 *
 * P5: This catches errors thrown during server rendering of
 * the detail page (e.g., the API is unreachable, the server
 * returns a 500).
 *
 * Must be a Client Component because error boundaries use
 * state and effects (React's ErrorBoundary pattern).
 *
 * Receives two props:
 *   error  — the thrown Error object
 *   reset  — a function to re-attempt rendering
 *
 * P5 DEEPER: A 404 from the API → notFound() → not-found.tsx (expected).
 * An unreachable API → thrown Error → error.tsx (unexpected failure).
 * This distinction matters: 404 is "this doesn't exist" (informational),
 * while a thrown error is "something broke" (actionable via retry).
 */

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function CountryDetailError({ error, reset }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950">
        <h2 className="mb-2 text-2xl font-bold text-red-700 dark:text-red-400">
          Something went wrong
        </h2>
        <p className="mb-6 text-sm text-red-600 dark:text-red-300">
          {error.message || "Failed to load country data."}
        </p>
        <button
          onClick={reset}
          className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
