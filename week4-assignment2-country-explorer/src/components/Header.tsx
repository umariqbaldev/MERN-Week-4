"use client";

/**
 * Header — Client Component (needs usePathname for active-link highlighting).
 *
 * This is the shared nav that renders on EVERY route because it lives
 * inside the root layout.tsx. It stays mounted across navigations —
 * Next.js only swaps the {children} slot, not the layout itself.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/utils/cx";

const navLinks = [
  { href: "/", label: "Countries" },
  { href: "/practice", label: "Practice" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-700 dark:bg-gray-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo / title */}
        <Link href="/" className="text-lg font-bold text-gray-900 dark:text-white">
          🌍 Country Explorer
        </Link>

        {/* Nav links */}
        <nav className="flex gap-4">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cx(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                isActive(pathname, href)
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
