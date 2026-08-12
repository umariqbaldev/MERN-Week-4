/**
 * Shared TypeScript types for the Country Explorer app.
 *
 * The Country interface models the shape we use from the
 * REST Countries API (v3.1). We only pick the fields we need
 * rather than typing the entire response.
 */

export interface Country {
  name: {
    common: string;
    official: string;
  };
  cca3: string;
  capital?: string[];
  population: number;
  region: string;
  subregion?: string;
  languages?: Record<string, string>;
  borders?: string[];
  flags: {
    svg: string;
    png: string;
    alt?: string;
  };
}

/** A single border-link object for the detail page */
export interface BorderLink {
  code: string;
  href: string;
}
