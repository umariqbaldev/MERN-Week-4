/**
 * isActive — Returns true when a nav link should be highlighted.
 *
 * Matches the exact route AND its nested children.
 * Special-cases "/" so it only matches exactly (otherwise every route
 * would highlight Home).
 *
 * P6 — CORE practice problem
 *
 * Examples:
 *   isActive("/dashboard/settings", "/dashboard")  → true   (nested child)
 *   isActive("/dashboard", "/dashboard")            → true   (exact match)
 *   isActive("/dashboardish", "/dashboard")         → false  (guards the slash)
 *   isActive("/about", "/")                         → false  (home special case)
 *   isActive("/", "/")                              → true
 */
export function isActive(pathname: string, href: string): boolean {
  // Home link: exact match only
  if (href === "/") return pathname === "/";

  // Exact match or nested route (guarded by slash or end-of-string)
  return pathname === href || pathname.startsWith(href + "/");
}
