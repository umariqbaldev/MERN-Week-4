"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive } from "@/utils/isActive";
import { cx } from "@/utils/cx";

/**
 * Shared Header with navigation links.
 *
 * Must be a Client Component because it uses usePathname() for active
 * link highlighting. Rendered inside app/layout.tsx so it stays mounted
 * across all navigations — the browser never re-mounts it.
 *
 * P3 DEEPER: This lives in the root layout, so it wraps every page.
 * Dashboard has its own nested layout that adds a sub-nav beneath this.
 */

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/slow", label: "Slow Page" },
  { href: "/broken", label: "Broken Page" },
  { href: "/practice", label: "Practice" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-gray-900 text-white">
      <nav className="mx-auto flex max-w-5xl items-center gap-1 px-4 py-3">
        <span className="mr-4 text-lg font-bold tracking-tight text-emerald-400">
          RoutingDrills
        </span>

        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={cx(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              isActive(pathname, href)
                ? "bg-emerald-600 text-white"
                : "text-gray-300 hover:bg-gray-700 hover:text-white"
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
