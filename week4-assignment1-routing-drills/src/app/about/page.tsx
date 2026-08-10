/**
 * About page — route: /about
 * Rendered by: app/about/page.tsx
 *
 * A simple static Server Component. No data fetching, no "use client".
 * Demonstrates the most basic Next.js file-based routing:
 * a folder named "about" with a page.tsx inside → URL /about.
 */
export default function AboutPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">About</h1>

      <p className="text-gray-600 dark:text-gray-400">
        This is <strong>Assignment 1 — Routing &amp; Layout Drills</strong> for
        Week 4 of the CMIT Full-Stack Internship Program.
      </p>

      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-3 text-lg font-semibold">What this project covers</h2>
        <ul className="list-inside list-disc space-y-1 text-gray-600 dark:text-gray-400">
          <li>File-based routing with the App Router</li>
          <li>
            Shared layouts via <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">layout.tsx</code>
          </li>
          <li>
            Client-side navigation with{" "}
            <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">&lt;Link&gt;</code> — no
            full page reloads
          </li>
          <li>
            <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">loading.tsx</code> as a
            Suspense fallback for async Server Components
          </li>
          <li>
            <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">error.tsx</code> as a
            client-side error boundary
          </li>
          <li>Nested layouts (dashboard with its own sub-nav)</li>
          <li>Active link highlighting with <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">usePathname()</code></li>
        </ul>
      </div>

      <p className="text-sm text-gray-500">
        Navigate using the links in the header — notice how the page content
        changes but the header never re-mounts. Check the network tab to
        confirm there are no full document reloads.
      </p>
    </div>
  );
}
