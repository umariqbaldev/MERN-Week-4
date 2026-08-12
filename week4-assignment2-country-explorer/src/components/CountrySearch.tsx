"use client";

/**
 * CountrySearch — Client Component (holds interactive state).
 *
 * This is the search box + region filter that the assignment
 * requires to be 'use client'.  It filters the country list
 * that was ALREADY fetched on the server and passed down as props.
 *
 * P1/P6 KEY INSIGHT: The list page itself stays a Server Component.
 * This client filter is a "Client island" — an interactive piece
 * embedded inside server-rendered markup.  The server-rendered list
 * data is passed via props (children pattern or direct props),
 * so the parent page does NOT become client just because this
 * component is.
 */

import { useState } from "react";
import Link from "next/link";
import type { Country } from "@/utils/types";

interface Props {
  countries: Country[];
}

/** All unique regions from the data, sorted */
function getRegions(countries: Country[]): string[] {
  const set = new Set(countries.map((c) => c.region).filter(Boolean));
  return Array.from(set).sort();
}

export default function CountrySearch({ countries }: Props) {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  const regions = getRegions(countries);

  const filtered = countries.filter((c) => {
    // Defensive: skip any entry without a valid name
    if (!c?.name?.common) return false;
    const matchesSearch = c.name.common
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRegion = region === "" || c.region === region;
    return matchesSearch && matchesRegion;
  });

  return (
    <div>
      {/* Search + Filter controls */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search countries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-800 dark:focus:border-blue-400 dark:focus:ring-blue-900"
        />
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-800 dark:focus:border-blue-400 dark:focus:ring-blue-900"
        >
          <option value="">All Regions</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Showing {filtered.length} of {countries.length} countries
        {search && ` matching "${search}"`}
        {region && ` in ${region}`}
      </p>

      {/* Country grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center dark:border-gray-700 dark:bg-gray-800">
          <p className="text-lg font-medium text-gray-500 dark:text-gray-400">
            No countries found
          </p>
          <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
            Try adjusting your search or filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((country) => (
            <Link
              key={country.cca3}
              href={`/country/${country.cca3}`}
              className="group rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 dark:border-gray-700 dark:bg-gray-800"
            >
              {/* Flag */}
              <div className="relative h-40 overflow-hidden rounded-t-xl bg-gray-100 dark:bg-gray-700">
                <img
                  src={country.flags.svg}
                  alt={country.flags.alt || `Flag of ${country.name.common}`}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="p-4">
                <h2 className="mb-2 font-bold text-gray-900 dark:text-white">
                  {country.name.common}
                </h2>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <p>
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      Population:
                    </span>{" "}
                    {country.population.toLocaleString()}
                  </p>
                  <p>
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      Region:
                    </span>{" "}
                    {country.region}
                  </p>
                  <p>
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      Capital:
                    </span>{" "}
                    {country.capital?.join(", ") || "N/A"}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
