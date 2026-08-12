# Week 4 — Assignment 2: Country Explorer, Next.js Edition

The Week 3 Country Explorer rebuilt in **Next.js (App Router) + TypeScript + Tailwind CSS**. Server-rendered list page, dynamic detail pages for every country, client-side search/filter, and border-country navigation via `<Link>`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Routes

| URL                | File                              | Description                                          |
| ------------------ | --------------------------------- | ---------------------------------------------------- |
| `/`                | `app/page.tsx`                    | Country list — server-fetched, client search/filter  |
| `/country/[code]`  | `app/country/[code]/page.tsx`     | Country detail — name, capital, population, borders  |
| `/practice`        | `app/practice/page.tsx`           | All P1–P8 practice problems with DEEPER sections     |

## Key Features

- **Server Component list** — data fetched on the server; no API call in the browser on first load
- **Dynamic `[code]` route** — each country gets its own URL (`/country/FRA`, `/country/USA`, etc.)
- **Client island search/filter** — `'use client'` only on the interactive search box and region dropdown; the rest stays server-rendered
- **Border country `<Link>`s** — clicking a border navigates client-side to that country's detail page
- **`loading.tsx`** — skeleton fallback while the detail page fetches
- **`error.tsx`** — error boundary for failed fetches (API unreachable)
- **`not-found.tsx`** — handles bad/non-existent country codes gracefully
- **Param validation** — malformed codes caught before fetching (`validateCode`)
- **Shared layout** — Header/nav renders on every route, stays mounted across navigations

## Practice Problems (P1–P8)

All problems are demonstrated on the `/practice` route with DEEPER sections.

### WARM-UP
- **P1** — Server vs Client Component triage + Client island pattern
- **P2** — `borderLinks(codes)` helper + handling undefined borders

### CORE
- **P3** — Why server fetching means no browser network request + client-side navigation fetch
- **P4** — `getByCode(countries, code)` lookup + `null` vs `notFound()` vs `error.tsx`
- **P5** — Detail route file map (page, loading, error, not-found) + 404 vs unreachable API
- **P6** — Client island boundary rules + passing Server Components as children

### CHALLENGE
- **P7** — Param validation before fetching + before vs after cost analysis
- **P8** — Border-link click trace (end-to-end) + prefetching behavior

## Utilities

- `src/utils/api.ts` — Server-side fetch helpers (fetchAllCountries, fetchCountryByCode)
- `src/utils/helpers.ts` — Pure helpers (borderLinks, getByCode, validateCode)
- `src/utils/types.ts` — TypeScript interfaces (Country, BorderLink)
- `src/utils/cx.ts` — Conditional class-name joiner

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS v4
