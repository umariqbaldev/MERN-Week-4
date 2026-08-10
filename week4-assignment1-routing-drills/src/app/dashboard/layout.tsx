"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive } from "@/utils/isActive";
import { cx } from "@/utils/cx";

/**
 * Dashboard nested layout — route: /dashboard/*
 * Rendered by: app/dashboard/layout.tsx
 *
 * P3 DEEPER: This layout adds a sub-nav that only appears on /dashboard
 * and its children (/dashboard/settings). The root layout's Header still
 * wraps everything — this layout nests INSIDE it, adding dashboard-specific
 * chrome without repeating the main nav.
 *
 * Pages under /dashboard get BOTH the root layout (Header) AND this
 * dashboard layout (sub-nav). Pages like /about only get the root layout.
 */

const dashboardLinks = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/settings", label: "Settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 border-b border-gray-200 pb-4 dark:border-gray-700">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <nav className="flex gap-1">
          {dashboardLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cx(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                isActive(pathname, href) && pathname === href
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {children}
    </div>
  );
}
