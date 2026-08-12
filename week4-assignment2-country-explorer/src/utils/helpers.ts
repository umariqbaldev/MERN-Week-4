/**
 * Pure helper functions for the Country Explorer.
 * These are testable, framework-free utilities.
 */

import type { Country, BorderLink } from "./types";

/**
 * P2: borderLinks(codes)
 *
 * Turns an array of border cca3 codes into link objects
 * for the detail page.
 *
 * Example:
 *   borderLinks(['FRA', 'ESP'])
 *   → [{ code: 'FRA', href: '/country/FRA' },
 *      { code: 'ESP', href: '/country/ESP' }]
 *
 * DEEPER: Some countries have no `borders` field at all.
 * We default to an empty array so `.map` never throws.
 */
export function borderLinks(codes: string[] | undefined): BorderLink[] {
  return (codes ?? []).map((code) => ({
    code,
    href: `/country/${code}`,
  }));
}

/**
 * P4: getByCode(countries, code)
 *
 * Finds one country by its cca3 code (case-insensitive).
 * Returns null if no match is found.
 *
 * DEEPER: Returning null pairs with Next.js notFound() —
 * the page calls notFound() when getByCode returns null,
 * which renders the nearest not-found.tsx. This is better
 * than throwing because a missing country is a 404, not a
 * 500 server error.
 */
export function getByCode(
  countries: Country[],
  code: string
): Country | null {
  return (
    countries.find(
      (c) => c.cca3.toUpperCase() === code.toUpperCase()
    ) ?? null
  );
}

/**
 * P7: validateCode(code)
 *
 * Validates that a country code is plausible before fetching.
 * Must be a non-empty string of exactly 3 letters.
 *
 * Returns true if valid, false if malformed.
 * This catches garbage like "/country/x" or "/country/123"
 * BEFORE we waste a fetch call.
 */
export function validateCode(code: string): boolean {
  return /^[A-Za-z]{3}$/.test(code);
}
