/**
 * Country detail page — route: /country/[code]
 * Rendered by: app/country/[code]/page.tsx
 *
 * SERVER COMPONENT — reads the dynamic `code` param, validates it,
 * fetches that single country from the API on the server, and
 * renders the detail view.
 *
 * P7: We validate the code BEFORE fetching — a malformed code like
 * "x" or "1234" gets caught immediately (cheap string check) instead
 * of wasting a network round-trip to the API.
 *
 * Border countries are rendered as <Link>s so clicking one navigates
 * client-side to that country's detail page without a full reload.
 */

import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchCountryByCode } from "@/utils/api";
import { borderLinks, validateCode } from "@/utils/helpers";

interface Props {
  params: Promise<{ code: string }>;
}

export default async function CountryDetailPage({ params }: Props) {
  const { code } = await params;

  // P7: Validate before fetching — catches "/country/x" cheaply
  if (!validateCode(code)) {
    notFound();
  }

  // Fetch the country (returns null for 404, throws on server errors)
  const country = await fetchCountryByCode(code);

  // P4/P5: null → notFound() → renders not-found.tsx (404, not 500)
  if (!country) {
    notFound();
  }

  // P2: Build border links (defaults to [] if no borders field)
  const borders = borderLinks(country.borders);

  // Build languages string
  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  return (
    <div>
      {/* Back link */}
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
      >
        ← Back to list
      </Link>

      {/* Country detail card */}
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* Flag */}
        <div className="overflow-hidden rounded-xl bg-gray-100 shadow-md dark:bg-gray-800">
          <img
            src={country.flags.svg}
            alt={country.flags.alt || `Flag of ${country.name.common}`}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Info */}
        <div>
          <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
            {country.name.common}
          </h1>
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
            {country.name.official}
          </p>

          <div className="grid gap-x-12 gap-y-3 sm:grid-cols-2">
            <InfoRow label="Capital" value={country.capital?.join(", ") || "N/A"} />
            <InfoRow label="Population" value={country.population.toLocaleString()} />
            <InfoRow label="Region" value={country.region} />
            <InfoRow label="Sub Region" value={country.subregion || "N/A"} />
            <InfoRow label="Languages" value={languages} />
            <InfoRow label="CCA3 Code" value={country.cca3} />
          </div>

          {/* Border countries */}
          {borders.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                Border Countries:
              </h2>
              <div className="flex flex-wrap gap-2">
                {borders.map(({ code: borderCode, href }) => (
                  <Link
                    key={borderCode}
                    href={href}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium shadow-sm transition-colors hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 dark:border-gray-600 dark:bg-gray-800 dark:hover:bg-blue-950 dark:hover:border-blue-700 dark:hover:text-blue-300"
                  >
                    {borderCode}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {borders.length === 0 && (
            <div className="mt-8">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                🏝️ This country has no land borders.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Simple label: value display row */
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-sm">
      <span className="font-semibold text-gray-700 dark:text-gray-300">
        {label}:
      </span>{" "}
      <span className="text-gray-600 dark:text-gray-400">{value}</span>
    </p>
  );
}
