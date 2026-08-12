/**
 * Home page — route: /
 * Rendered by: app/page.tsx
 *
 * SERVER COMPONENT — fetches the full country list on the server.
 * No 'use client' here.  The browser receives finished HTML with
 * all countries already embedded.  No restcountries.conventus.de request
 * appears in the browser's network tab on first load.
 *
 * The interactive search/filter is a separate Client Component
 * (<CountrySearch />) that receives the data as props.  This is
 * the "Client island" pattern — only the interactive piece is
 * client; the rest of the page stays server-rendered.
 */

import { fetchAllCountries } from "@/utils/api";
import CountrySearch from "@/components/CountrySearch";

// Prevent build-time prerendering (the API fetch must happen at request time)
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const countries = await fetchAllCountries();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Country Explorer
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Browse {countries.length} countries — data fetched on the server,
          search and filter on the client.
        </p>
      </div>

      {/* CountrySearch is the Client island — everything else is Server */}
      <CountrySearch countries={countries} />
    </div>
  );
}
