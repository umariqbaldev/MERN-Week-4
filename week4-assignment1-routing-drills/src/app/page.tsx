import Link from "next/link";

/**
 * Home page — route: /
 * Rendered by: app/page.tsx
 *
 * This is a Server Component (the default in App Router).
 * No "use client" directive needed — it just renders static markup.
 */
export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Week 4 — Routing &amp; Layout Drills
      </h1>

      <p className="text-lg text-gray-600 dark:text-gray-400">
        This project demonstrates Next.js App Router concepts: file-based
        routing, nested layouts, <code className="rounded bg-gray-200 px-1 dark:bg-gray-800">loading.tsx</code>,{" "}
        <code className="rounded bg-gray-200 px-1 dark:bg-gray-800">error.tsx</code>,
        and client-side navigation with{" "}
        <code className="rounded bg-gray-200 px-1 dark:bg-gray-800">&lt;Link&gt;</code>.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RouteCard
          href="/about"
          title="About"
          desc="A simple static page — shows basic routing."
        />
        <RouteCard
          href="/dashboard"
          title="Dashboard"
          desc="Nested layout with its own sub-nav and child routes."
        />
        <RouteCard
          href="/dashboard/settings"
          title="Dashboard / Settings"
          desc="Nested child route inside the dashboard layout."
        />
        <RouteCard
          href="/slow"
          title="Slow Page"
          desc="Async Server Component with artificial delay — triggers loading.tsx."
        />
        <RouteCard
          href="/broken"
          title="Broken Page"
          desc="Throws an error on purpose — triggers error.tsx."
        />
        <RouteCard
          href="/practice"
          title="Practice (P1–P8)"
          desc="All warm-up, core, and challenge practice problems with DEEPER sections."
        />
      </div>
    </div>
  );
}

function RouteCard({
  href,
  title,
  desc,
}: {
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
    >
      <h2 className="mb-2 text-lg font-semibold text-emerald-600 group-hover:underline">
        {title}
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">{desc}</p>
    </Link>
  );
}
