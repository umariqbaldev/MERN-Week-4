/**
 * not-found.tsx — Renders when notFound() is called from the detail page.
 *
 * P5/P7: This handles two cases:
 *   1. A well-formed but non-existent code (e.g., /country/ZZZ)
 *      → fetchCountryByCode returns null → notFound()
 *   2. A malformed code (e.g., /country/x)
 *      → validateCode fails → notFound()
 *
 * Both show a friendly 404 UI instead of a broken page.
 */

import Link from "next/link";

export default function CountryNotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center dark:border-gray-700 dark:bg-gray-800">
        <p className="mb-2 text-5xl">🔍</p>
        <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
          Country not found
        </h2>
        <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
          The country code you entered doesn&apos;t match any known country.
          Check the code and try again.
        </p>
        <Link
          href="/"
          className="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          ← Browse all countries
        </Link>
      </div>
    </div>
  );
}
