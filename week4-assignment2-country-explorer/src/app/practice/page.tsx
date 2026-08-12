/**
 * Practice page — route: /practice
 * Rendered by: app/practice/page.tsx
 *
 * All P1–P8 practice problems for Assignment 2 — Country Explorer.
 * Each problem includes the question, implementation, test cases,
 * and a DEEPER section exploring the concept further.
 *
 * Organized by difficulty:
 *   WARM-UP: P1, P2
 *   CORE:    P3, P4, P5, P6
 *   CHALLENGE: P7, P8
 */

import P1ServerClientTriage from "@/components/practice/P1ServerClientTriage";
import P2BorderLinks from "@/components/practice/P2BorderLinks";
import P3ServerFetching from "@/components/practice/P3ServerFetching";
import P4GetByCode from "@/components/practice/P4GetByCode";
import P5DetailRouteFiles from "@/components/practice/P5DetailRouteFiles";
import P6ClientIsland from "@/components/practice/P6ClientIsland";
import P7ParamValidation from "@/components/practice/P7ParamValidation";
import P8BorderClickTrace from "@/components/practice/P8BorderClickTrace";

export default function PracticePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Practice Problems — P1 to P8
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Build the server/client and routing model behind Assignment 2.
          Each problem includes a DEEPER section exploring the concept
          further.
        </p>
      </div>

      {/* WARM-UP */}
      <div className="mb-6">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          <span className="h-0.5 w-8 bg-emerald-500" />
          Warm-Up
        </h2>
        <div className="space-y-6">
          <P1ServerClientTriage />
          <P2BorderLinks />
        </div>
      </div>

      {/* CORE */}
      <div className="mb-6">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <span className="h-0.5 w-8 bg-blue-500" />
          Core
        </h2>
        <div className="space-y-6">
          <P3ServerFetching />
          <P4GetByCode />
          <P5DetailRouteFiles />
          <P6ClientIsland />
        </div>
      </div>

      {/* CHALLENGE */}
      <div className="mb-6">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
          <span className="h-0.5 w-8 bg-purple-500" />
          Challenge
        </h2>
        <div className="space-y-6">
          <P7ParamValidation />
          <P8BorderClickTrace />
        </div>
      </div>
    </div>
  );
}
