# Week 4 — Assignment 1: Routing & Layout Drills

Next.js App Router project demonstrating file-based routing, nested layouts, `loading.tsx`, `error.tsx`, and client-side navigation with `<Link>`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Routes

| URL                    | File                                 | Description                                    |
| ---------------------- | ------------------------------------ | ---------------------------------------------- |
| `/`                    | `app/page.tsx`                       | Home — route overview cards                    |
| `/about`               | `app/about/page.tsx`                 | Static about page                              |
| `/dashboard`           | `app/dashboard/page.tsx`             | Dashboard overview (nested layout with sub-nav)|
| `/dashboard/settings`  | `app/dashboard/settings/page.tsx`    | Dashboard settings (nested child)              |
| `/slow`                | `app/slow/page.tsx`                  | Async page with 2s delay → triggers `loading.tsx` |
| `/broken`              | `app/broken/page.tsx`                | Throws on purpose → triggers `error.tsx`       |
| `/practice`            | `app/practice/page.tsx`              | All P1–P8 practice problems                    |

## Key Features

- **Shared layout** — `app/layout.tsx` renders the Header on every route
- **Nested layout** — `app/dashboard/layout.tsx` adds a sub-nav for dashboard routes
- **`<Link>` navigation** — no full page reloads (verify in Network tab)
- **`loading.tsx`** — Suspense fallback for the async `/slow` route
- **`error.tsx`** — Client Component error boundary for the `/broken` route
- **Active nav highlighting** — `isActive()` utility with `usePathname()`

## Practice Problems (P1–P8)

All problems are demonstrated on the `/practice` route with DEEPER sections.

### WARM-UP
- **P1** — URL-to-file mapping table + route groups
- **P2** — `<Link>` vs `<a>` comparison + when to use `<a>`

### CORE
- **P3** — Nested layout tree visualization + dashboard nested chrome
- **P4** — What triggers `loading.tsx` + where to place the await
- **P5** — How `error.tsx` catches errors + layout-level error boundaries
- **P6** — `isActive(pathname, href)` with test cases + home special case

### CHALLENGE
- **P7** — End-to-end navigation click trace + segment reuse
- **P8** — `crumbs(pathname)` breadcrumb builder + `titleCase()` for slugs

## Utilities

- `src/utils/isActive.ts` — Nav link highlighting logic (P6)
- `src/utils/crumbs.ts` — Breadcrumb builder with titleCase (P8)
- `src/utils/cx.ts` — Conditional class-name joiner

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS v4
