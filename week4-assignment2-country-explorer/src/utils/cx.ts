/**
 * Conditional class-name joiner.
 * Filters out falsy values and joins the rest with a space.
 *
 * Usage: cx("base", isActive && "text-blue-600", isLarge && "text-xl")
 */
export function cx(
  ...classes: (string | false | null | undefined)[]
): string {
  return classes.filter(Boolean).join(" ");
}
