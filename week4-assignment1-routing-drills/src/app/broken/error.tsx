"use client";

/**
 * Error boundary — file: app/broken/error.tsx
 *
 * P5: This MUST be a Client Component ("use client") because error
 * boundaries use state and effects internally. React error boundaries
 * are a client-side concept — they catch rendering errors and provide
 * a fallback UI with the ability to recover (reset).
 *
 * Props:
 *   - error: the Error object that was thrown
 *   - reset: a function that re-attempts rendering the page
 *
 * P5 DEEPER: This error.tsx catches errors thrown in broken/page.tsx
 * (its child). If the error were thrown in a layout ABOVE this file
 * (e.g., app/layout.tsx), this boundary would NOT catch it because
 * error boundaries only catch errors in their children, not in their
 * parent or themselves.
 */
export default function BrokenError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-red-600">Something went wrong!</h1>

      <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-950">
        <p className="text-red-700 dark:text-red-300">
          This is <code className="rounded bg-red-100 px-1 dark:bg-red-900">error.tsx</code> rendering
          because the page threw an error.
        </p>
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
          Error message: <em>{error.message}</em>
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-3 text-lg font-semibold">How it works</h2>
        <p className="text-gray-600 dark:text-gray-400">
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">error.tsx</code> is a Client
          Component that acts as a React error boundary. It receives the{" "}
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">error</code> object and a{" "}
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">reset()</code> function. Clicking
          the button below calls <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">reset()</code> to
          re-attempt rendering the page (which will throw again since the error
          is intentional).
        </p>
      </div>

      <button
        onClick={reset}
        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
      >
        Try again (reset)
      </button>
    </div>
  );
}
