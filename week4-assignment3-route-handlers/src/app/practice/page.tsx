import P1ZodSchema from "@/components/practice/P1ZodSchema";
import P2ReadConfig from "@/components/practice/P2ReadConfig";
import P3RouteHandler from "@/components/practice/P3RouteHandler";
import P4FormState from "@/components/practice/P4FormState";
import P5EnvBoundary from "@/components/practice/P5EnvBoundary";
import P6ParseForm from "@/components/practice/P6ParseForm";
import P7ServerVsClient from "@/components/practice/P7ServerVsClient";
import P8SuccessErrorUX from "@/components/practice/P8SuccessErrorUX";

export default function PracticePage() {
  return (
    <div className="space-y-10">
      <section>
        <h1 className="mb-2 text-3xl font-bold">Practice Problems</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Ungraded practice — build the validation and route-handler logic
          behind Assignment 3. Each problem includes a DEEPER section.
        </p>
      </section>

      {/* WARM-UP */}
      <section className="space-y-6">
        <h2 className="border-b border-gray-200 pb-2 text-xl font-bold text-emerald-600 dark:border-gray-700 dark:text-emerald-400">
          Warm-Up
        </h2>
        <P1ZodSchema />
        <P2ReadConfig />
      </section>

      {/* CORE */}
      <section className="space-y-6">
        <h2 className="border-b border-gray-200 pb-2 text-xl font-bold text-blue-600 dark:border-gray-700 dark:text-blue-400">
          Core
        </h2>
        <P3RouteHandler />
        <P4FormState />
        <P5EnvBoundary />
      </section>

      {/* CHALLENGE */}
      <section className="space-y-6">
        <h2 className="border-b border-gray-200 pb-2 text-xl font-bold text-purple-600 dark:border-gray-700 dark:text-purple-400">
          Challenge
        </h2>
        <P6ParseForm />
        <P7ServerVsClient />
        <P8SuccessErrorUX />
      </section>
    </div>
  );
}
