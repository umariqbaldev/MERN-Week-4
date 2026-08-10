import P1UrlTable from "@/components/practice/P1UrlTable";
import P2LinkVsAnchor from "@/components/practice/P2LinkVsAnchor";
import P3LayoutTree from "@/components/practice/P3LayoutTree";
import P4LoadingTrigger from "@/components/practice/P4LoadingTrigger";
import P5ErrorBoundary from "@/components/practice/P5ErrorBoundary";
import P6IsActive from "@/components/practice/P6IsActive";
import P7NavigationTrace from "@/components/practice/P7NavigationTrace";
import P8Breadcrumbs from "@/components/practice/P8Breadcrumbs";

/**
 * Practice page — route: /practice
 * Rendered by: app/practice/page.tsx
 *
 * All 8 practice problems (P1–P8) rendered on one page:
 *   WARM-UP: P1, P2
 *   CORE:    P3, P4, P5, P6
 *   CHALLENGE: P7, P8
 *
 * Each problem includes interactive demos and a DEEPER section.
 */
export default function PracticePage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Practice Problems (P1–P8)</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          All warm-up, core, and challenge practice problems with interactive
          demos and DEEPER sections.
        </p>
      </div>

      {/* ── WARM-UP ───────────────────────────── */}
      <section>
        <h2 className="mb-4 border-b-2 border-emerald-500 pb-2 text-xl font-bold text-emerald-600">
          WARM-UP
        </h2>
        <div className="space-y-8">
          <P1UrlTable />
          <P2LinkVsAnchor />
        </div>
      </section>

      {/* ── CORE ──────────────────────────────── */}
      <section>
        <h2 className="mb-4 border-b-2 border-blue-500 pb-2 text-xl font-bold text-blue-600">
          CORE
        </h2>
        <div className="space-y-8">
          <P3LayoutTree />
          <P4LoadingTrigger />
          <P5ErrorBoundary />
          <P6IsActive />
        </div>
      </section>

      {/* ── CHALLENGE ─────────────────────────── */}
      <section>
        <h2 className="mb-4 border-b-2 border-purple-500 pb-2 text-xl font-bold text-purple-600">
          CHALLENGE
        </h2>
        <div className="space-y-8">
          <P7NavigationTrace />
          <P8Breadcrumbs />
        </div>
      </section>
    </div>
  );
}
