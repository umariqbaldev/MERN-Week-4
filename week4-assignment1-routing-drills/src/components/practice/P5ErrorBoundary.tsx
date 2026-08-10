import Link from "next/link";

/**
 * P5 — CORE: How error.tsx catches an error
 *
 * Explain how error.tsx catches an error and why it must be a Client
 * Component.
 *
 * WHY:   The assignment grades "forcing an error renders error.tsx";
 *        the "use client" requirement trips people up.
 * HINT:  error.tsx is an error boundary; boundaries use state/effects,
 *        so it's a Client Component and receives a reset prop.
 * CHECK: Throwing inside the route's server component renders error.tsx;
 *        the reset() button re-attempts the render.
 *
 * DEEPER: An error thrown in the layout ABOVE the boundary isn't caught
 *         by that route's error.tsx — because error boundaries only catch
 *         errors in their children, not in themselves or their parents.
 */
export default function P5ErrorBoundary() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P5. How error.tsx Catches Errors
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">error.tsx</code> is a Client
        Component error boundary. It must use{" "}
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">&quot;use client&quot;</code> because
        React error boundaries require state and effects.
      </p>

      {/* error.tsx anatomy */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-red-400">&quot;use client&quot;</span>;{" "}
          <span className="text-gray-500">// ← REQUIRED</span>
        </p>
        <br />
        <p>
          <span className="text-purple-400">export default</span>{" "}
          <span className="text-yellow-400">function</span>{" "}
          Error({"{"}{" "}
          <span className="text-orange-400">error</span>,{" "}
          <span className="text-orange-400">reset</span>{" "}
          {"}"}) {"{"}
        </p>
        <p className="ml-4">
          <span className="text-purple-400">return</span> (
        </p>
        <p className="ml-8">&lt;div&gt;</p>
        <p className="ml-12">
          &lt;h2&gt;Something went wrong!&lt;/h2&gt;
        </p>
        <p className="ml-12">
          &lt;p&gt;{"{"}error.message{"}"}&lt;/p&gt;
        </p>
        <p className="ml-12">
          &lt;button{" "}
          <span className="text-blue-400">onClick</span>=
          {"{"}reset{"}"}&gt;Try again&lt;/button&gt;
        </p>
        <p className="ml-8">&lt;/div&gt;</p>
        <p className="ml-4">);</p>
        <p>{"}"}</p>
      </div>

      {/* Props explanation */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-red-50 p-4 dark:bg-red-950">
          <p className="font-semibold text-red-700 dark:text-red-300">
            error prop
          </p>
          <p className="text-sm text-red-600 dark:text-red-400">
            The Error object that was thrown. Contains{" "}
            <code className="rounded bg-red-100 px-1 dark:bg-red-900">message</code> and optionally{" "}
            <code className="rounded bg-red-100 px-1 dark:bg-red-900">digest</code> (a hash for server
            errors).
          </p>
        </div>
        <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-950">
          <p className="font-semibold text-blue-700 dark:text-blue-300">
            reset prop
          </p>
          <p className="text-sm text-blue-600 dark:text-blue-400">
            A function that re-attempts rendering the page. Calling it clears
            the error state and tries again (useful for transient errors like
            network failures).
          </p>
        </div>
      </div>

      {/* Try it link */}
      <div className="mt-4 rounded-lg bg-red-50 p-4 dark:bg-red-950">
        <p className="mb-2 text-sm text-red-700 dark:text-red-300">
          <strong>Try it:</strong> Click below to navigate to the broken page.
          It throws on purpose, and you&apos;ll see{" "}
          <code className="rounded bg-red-100 px-1 dark:bg-red-900">error.tsx</code> with the error
          message and a reset button.
        </p>
        <Link
          href="/broken"
          className="inline-block rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
        >
          Navigate to /broken →
        </Link>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Errors in the layout above the boundary:</strong> If{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">app/layout.tsx</code> (the root
          layout) throws an error, <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">app/broken/error.tsx</code>{" "}
          will NOT catch it. Error boundaries only catch errors in their{" "}
          <em>children</em> — a route&apos;s <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">error.tsx</code> sits
          BELOW the layout in the component tree. To catch root layout errors,
          you&apos;d need a special <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">app/global-error.tsx</code> file,
          which wraps the entire app including the root layout. Think of it like
          a try/catch — you can&apos;t catch your own error; only your parent can
          catch it.
        </p>
      </div>
    </div>
  );
}
