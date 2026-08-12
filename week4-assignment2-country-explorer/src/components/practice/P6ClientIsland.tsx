/**
 * P6 — CORE: The Client Island
 *
 * Explain the Client island: the filter is 'use client' but sits on
 * a Server-rendered page — what exactly does 'use client' mark,
 * and what does it NOT force to be client?
 *
 * WHY:   This assignment grades "the rest are not needlessly client";
 *        the boundary rule is widely misunderstood.
 * HINT:  'use client' marks that module and the component tree it imports
 *        as client; siblings passed as children or props can stay Server.
 * CHECK: Adding 'use client' to the filter does NOT turn the list page
 *        client; the page has no 'use client' and still server-fetches.
 *
 * DEEPER: You can pass a Server Component INTO a Client Component as
 *         children — why does that not violate the boundary?
 */
export default function P6ClientIsland() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P6. The Client Island — &apos;use client&apos; Boundary
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        What does{" "}
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
          &apos;use client&apos;
        </code>{" "}
        actually mark, and what does it NOT force?
      </p>

      {/* What 'use client' DOES */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
        <h4 className="mb-2 font-semibold text-blue-800 dark:text-blue-200">
          What &apos;use client&apos; DOES:
        </h4>
        <div className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
          <p>
            1. Marks <strong>that module</strong> as the boundary — the
            component defined in this file runs on the client.
          </p>
          <p>
            2. Everything this module <strong>imports</strong> (its
            dependency tree) also becomes client code.
          </p>
          <p>
            3. The component gets hydrated in the browser — it can use
            useState, useEffect, event handlers, browser APIs.
          </p>
        </div>
      </div>

      {/* What 'use client' does NOT do */}
      <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950">
        <h4 className="mb-2 font-semibold text-emerald-800 dark:text-emerald-200">
          What &apos;use client&apos; does NOT do:
        </h4>
        <div className="space-y-2 text-sm text-emerald-700 dark:text-emerald-300">
          <p>
            ✗ Does NOT make the <strong>parent</strong> page client. The
            page.tsx that renders{" "}
            <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
              {`<CountrySearch />`}
            </code>{" "}
            stays a Server Component.
          </p>
          <p>
            ✗ Does NOT make <strong>sibling</strong> components client.
            Other components on the same page remain server-rendered.
          </p>
          <p>
            ✗ Does NOT prevent Server Components from being passed as{" "}
            <strong>children</strong> or <strong>props</strong> into the
            client component.
          </p>
        </div>
      </div>

      {/* Visual diagram */}
      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <h4 className="mb-3 font-semibold text-gray-800 dark:text-gray-200">
          Our app&apos;s component tree:
        </h4>
        <div className="font-mono text-sm">
          <p className="text-blue-600 dark:text-blue-400">
            app/page.tsx <span className="text-gray-500">(Server)</span>
          </p>
          <p className="ml-4 text-blue-600 dark:text-blue-400">
            ├── &lt;h1&gt;Country Explorer&lt;/h1&gt;{" "}
            <span className="text-gray-500">(Server)</span>
          </p>
          <p className="ml-4 text-amber-600 dark:text-amber-400">
            └── &lt;CountrySearch countries={"{...}"} /&gt;{" "}
            <span className="text-gray-500">
              (Client — &apos;use client&apos;)
            </span>
          </p>
          <p className="ml-12 text-amber-600 dark:text-amber-400">
            ├── &lt;input /&gt; search{" "}
            <span className="text-gray-500">(Client — imported by client)</span>
          </p>
          <p className="ml-12 text-amber-600 dark:text-amber-400">
            ├── &lt;select /&gt; filter{" "}
            <span className="text-gray-500">(Client — imported by client)</span>
          </p>
          <p className="ml-12 text-amber-600 dark:text-amber-400">
            └── &lt;Link /&gt; cards{" "}
            <span className="text-gray-500">(Client — inside client tree)</span>
          </p>
        </div>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Blue = Server Component | Amber = Client Component
        </p>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>
            Passing a Server Component as children into a Client Component:
          </strong>{" "}
          This works because{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            children
          </code>{" "}
          (or any React element prop) is already a{" "}
          <strong>serialized tree</strong> — the Server Component renders on
          the server first, producing its output, and that output is what
          gets passed as the{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            children
          </code>{" "}
          prop. The Client Component receives finished markup, not a
          component function that needs to execute. So there&apos;s no
          boundary violation — the Server Component was already executed on
          the server; the client just receives its rendered result as a React
          element it slots into its tree. Think of it like HTML inside a
          JavaScript-powered container: the container is interactive, but the
          content inside was rendered elsewhere.
        </p>
      </div>
    </div>
  );
}
