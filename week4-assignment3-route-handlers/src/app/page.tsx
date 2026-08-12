import ContactForm from "@/components/ContactForm";
import ConfigDemo from "@/components/ConfigDemo";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section>
        <h1 className="mb-2 text-3xl font-bold">Route Handlers + Forms</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Week 4 Assignment 3 — A route handler that reads config from the environment,
          and a form validated with zod via a server action.
        </p>
      </section>

      {/* Part 1: Route Handler Demo */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-1 text-xl font-bold">1. Route Handler</h2>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          Hits <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">/api/config</code> and
          displays the JSON response. The value comes from{" "}
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">process.env.API_BASE_URL</code>,
          never hard-coded.
        </p>
        <ConfigDemo />
      </section>

      {/* Part 2: Validated Form */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-1 text-xl font-bold">2. Validated Contact Form</h2>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          Submits to a server action. Zod validates the input; invalid submissions
          show errors, valid ones show a success message.
        </p>
        <ContactForm />
      </section>
    </div>
  );
}
