/**
 * Breadcrumb entry — a label + href pair.
 */
export interface Crumb {
  label: string;
  href: string;
}

/**
 * titleCase — Converts a URL slug like "user-profile" into "User Profile".
 *
 * P8 DEEPER: splits on hyphens, capitalizes each word.
 */
export function titleCase(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * crumbs — Converts a pathname into an array of breadcrumb objects.
 *
 * P8 — CHALLENGE practice problem
 *
 * Split on "/", drop the empty leading segment, accumulate hrefs as you go.
 *
 * Examples:
 *   crumbs("/")
 *     → []   (home = empty breadcrumb trail)
 *
 *   crumbs("/dashboard/settings")
 *     → [
 *         { label: "Dashboard", href: "/dashboard" },
 *         { label: "Settings", href: "/dashboard/settings" },
 *       ]
 *
 *   crumbs("/dashboard")
 *     → [{ label: "Dashboard", href: "/dashboard" }]
 */
export function crumbs(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);

  return segments.map((seg, i) => ({
    label: titleCase(seg),
    href: "/" + segments.slice(0, i + 1).join("/"),
  }));
}
