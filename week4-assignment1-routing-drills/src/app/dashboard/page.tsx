/**
 * Dashboard overview page — route: /dashboard
 * Rendered by: app/dashboard/page.tsx
 *
 * This fills the {children} slot of dashboard/layout.tsx.
 * The dashboard layout's sub-nav + the root layout's Header both wrap this.
 */
export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Overview</h2>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Users" value="1,234" />
        <StatCard label="Active Sessions" value="56" />
        <StatCard label="Revenue" value="$12,345" />
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        This is a static Server Component. The data above is hard-coded for
        demonstration. Notice how the dashboard sub-nav above stays mounted
        when you click &quot;Settings&quot; — only this content area swaps.
      </p>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
