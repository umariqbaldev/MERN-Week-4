/**
 * Broken page — route: /broken
 * Rendered by: app/broken/page.tsx
 *
 * P5: This Server Component intentionally throws an error.
 * The throw is caught by the nearest error boundary — which is
 * error.tsx in the same folder.
 *
 * Because the throw happens during server rendering, Next.js catches
 * it and sends the error.tsx fallback to the client instead.
 *
 * We use `dynamic = "force-dynamic"` to prevent Next.js from trying
 * to statically generate this page at build time (which would fail
 * because of the throw). Instead it renders on each request at runtime.
 *
 * P5 DEEPER: If this error were thrown in the LAYOUT above
 * (app/layout.tsx), the broken/error.tsx could NOT catch it.
 * Error boundaries only catch errors in their children — a layout's
 * error.tsx catches errors in that layout's children, not in the
 * layout itself. To catch a root layout error, you'd need a
 * global-error.tsx at the app root.
 */

export const dynamic = "force-dynamic";

export default function BrokenPage() {
  // This intentionally throws to demonstrate error.tsx
  throw new Error(
    "This page is intentionally broken to demonstrate error.tsx!"
  );
}
