/**
 * API helpers — all fetching happens on the SERVER.
 *
 * These functions run inside Server Components or during server
 * rendering. The browser never calls the API directly;
 * it receives finished HTML with the data already embedded.
 *
 * We use the conventus.de mirror of REST Countries v3.1.
 */

import type { Country } from "./types";

const BASE = "https://restcountries.conventus.de/v3.1";

/**
 * Fields for the list page — the exact set known to work
 * with the conventus.de mirror.
 */
const LIST_FIELDS = "name,capital,population,region,flags,cca3";

/**
 * Fields for the detail page — adds borders, subregion, languages
 * for the country detail view.
 */
const DETAIL_FIELDS = "name,capital,population,region,flags,cca3,subregion,languages,borders";

/**
 * Normalise a single raw API entry into our Country shape.
 * Returns null for entries that are missing the minimum required
 * fields (name.common, cca3, flags).
 *
 * The function is deliberately lenient — it fills in safe defaults
 * for any optional field the API doesn't return rather than
 * discarding the whole entry.
 */
function normaliseCountry(c: unknown): Country | null {
  if (typeof c !== "object" || c === null) return null;
  const obj = c as Record<string, unknown>;

  // ---------- required fields ----------

  // name.common must exist
  if (typeof obj.name !== "object" || obj.name === null) return null;
  const nameObj = obj.name as Record<string, unknown>;
  if (typeof nameObj.common !== "string") return null;

  // cca3 must exist
  if (typeof obj.cca3 !== "string") return null;

  // flags — accept object { svg, png } OR fallback
  let flags: Country["flags"];
  if (typeof obj.flags === "object" && obj.flags !== null) {
    const f = obj.flags as Record<string, unknown>;
    flags = {
      svg: typeof f.svg === "string" ? f.svg : "",
      png: typeof f.png === "string" ? f.png : "",
      alt: typeof f.alt === "string" ? f.alt : undefined,
    };
  } else {
    // No usable flag data — skip this entry
    return null;
  }

  // ---------- build the Country object ----------

  return {
    name: {
      common: nameObj.common as string,
      official: typeof nameObj.official === "string"
        ? nameObj.official
        : (nameObj.common as string),
    },
    cca3: obj.cca3 as string,
    capital: Array.isArray(obj.capital)
      ? (obj.capital as string[])
      : undefined,
    population: typeof obj.population === "number" ? obj.population : 0,
    region: typeof obj.region === "string" ? obj.region : "",
    subregion: typeof obj.subregion === "string" ? obj.subregion : undefined,
    languages:
      typeof obj.languages === "object" && obj.languages !== null
        ? (obj.languages as Record<string, string>)
        : undefined,
    borders: Array.isArray(obj.borders)
      ? (obj.borders as string[])
      : undefined,
    flags,
  };
}

/**
 * Fetch ALL countries (used by the list page).
 * Runs on the server — no network request appears in the browser.
 */
export async function fetchAllCountries(): Promise<Country[]> {
  const res = await fetch(`${BASE}/all?fields=${LIST_FIELDS}`, {
    next: { revalidate: 3600 }, // cache for 1 hour
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch countries: ${res.status}`);
  }

  const raw = await res.json();

  // Normalize to array — the API may return an object on error
  const arr: unknown[] = Array.isArray(raw) ? raw : [raw];

  // Normalise each entry, drop any that fail
  const data = arr
    .map(normaliseCountry)
    .filter((c): c is Country => c !== null);

  // Sort alphabetically by common name
  return data.sort((a, b) =>
    a.name.common.localeCompare(b.name.common)
  );
}

/**
 * Fetch a SINGLE country by its cca3 code (e.g. "USA", "FRA").
 * Returns null if the API returns 404 (country not found).
 * Throws on other errors so error.tsx can catch them.
 */
export async function fetchCountryByCode(
  code: string
): Promise<Country | null> {
  // Try with full detail fields first; fall back to list fields
  let res = await fetch(
    `${BASE}/alpha/${code}?fields=${DETAIL_FIELDS}`,
    { next: { revalidate: 3600 } }
  );

  // If the detail fields aren't supported, retry with basic fields
  if (!res.ok && res.status !== 404) {
    res = await fetch(
      `${BASE}/alpha/${code}?fields=${LIST_FIELDS}`,
      { next: { revalidate: 3600 } }
    );
  }

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error(`Failed to fetch country ${code}: ${res.status}`);
  }

  // The /alpha endpoint may return an array or a single object
  const raw = await res.json();
  const arr: unknown[] = Array.isArray(raw) ? raw : [raw];
  const first = arr[0];

  return normaliseCountry(first);
}
