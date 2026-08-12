import { contactSchema } from "@/lib/schema";

/**
 * P1 — WARM-UP: Zod schema for a form
 *
 * Write a zod schema for a form: name (non-empty string),
 * email (valid email), age (integer 18 or above).
 *
 * WHY:   Zod validation is this assignment's core; the schema is the
 *        single source of truth for the rules.
 * HINT:  z.object({ name: z.string().min(1), email: z.string().email(),
 *        age: z.number().int().min(18) })
 * CHECK: schema.safeParse({ name:'', email:'x', age:10 }) fails with
 *        three issues; a valid object returns success: true.
 *
 * DEEPER: How do you turn zod's error.flatten().fieldErrors into
 *         per-field messages your form can display?
 */

const testCases = [
  {
    input: { name: "", email: "x", age: 10 },
    label: '{ name: "", email: "x", age: 10 }',
    shouldPass: false,
    note: "3 errors — empty name, bad email, underage",
  },
  {
    input: { name: "Alice", email: "alice@example.com", age: 25 },
    label: '{ name: "Alice", email: "alice@example.com", age: 25 }',
    shouldPass: true,
    note: "valid — all fields pass",
  },
  {
    input: { name: "Bob", email: "bob@test.com", age: 17 },
    label: '{ name: "Bob", email: "bob@test.com", age: 17 }',
    shouldPass: false,
    note: "1 error — age < 18",
  },
  {
    input: { name: "Charlie", email: "not-an-email", age: 20 },
    label: '{ name: "Charlie", email: "not-an-email", age: 20 }',
    shouldPass: false,
    note: "1 error — invalid email",
  },
  {
    input: { name: "Diana", email: "diana@mail.com", age: 18 },
    label: '{ name: "Diana", email: "diana@mail.com", age: 18 }',
    shouldPass: true,
    note: "valid — age exactly 18 (boundary)",
  },
];

export default function P1ZodSchema() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P1. Zod Schema — Form Validation Rules
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        A single schema defines all validation rules for name, email, and age.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">import</span> {"{"} z {"}"}{" "}
          <span className="text-purple-400">from</span>{" "}
          <span className="text-emerald-400">&quot;zod&quot;</span>;
        </p>
        <br />
        <p>
          <span className="text-purple-400">export const</span>{" "}
          <span className="text-yellow-400">contactSchema</span> = z.object({"{"}
        </p>
        <p className="ml-4">
          name: z.string().min(1, <span className="text-emerald-400">&quot;Name is required&quot;</span>),
        </p>
        <p className="ml-4">
          email: z.string().email(<span className="text-emerald-400">&quot;Invalid email address&quot;</span>),
        </p>
        <p className="ml-4">
          age: z.number().int(<span className="text-emerald-400">&quot;Age must be a whole number&quot;</span>).min(18, <span className="text-emerald-400">&quot;Must be 18 or older&quot;</span>),
        </p>
        <p>{"}"});</p>
      </div>

      {/* Test results */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-600">
              <th className="pb-2 pr-3 font-semibold">Input</th>
              <th className="pb-2 pr-3 font-semibold">Expected</th>
              <th className="pb-2 pr-3 font-semibold">Actual</th>
              <th className="pb-2 font-semibold">Note</th>
            </tr>
          </thead>
          <tbody>
            {testCases.map(({ input, label, shouldPass, note }) => {
              const result = contactSchema.safeParse(input);
              const pass = result.success === shouldPass;
              return (
                <tr
                  key={label}
                  className="border-b border-gray-100 dark:border-gray-700"
                >
                  <td className="py-1.5 pr-3 font-mono text-xs">{label}</td>
                  <td className="py-1.5 pr-3">
                    {shouldPass ? "success" : "fail"}
                  </td>
                  <td className="py-1.5 pr-3">
                    <span className={pass ? "text-emerald-600" : "text-red-600"}>
                      {result.success ? "success" : "fail"} {pass ? "✓" : "✗"}
                    </span>
                  </td>
                  <td className="py-1.5 text-gray-500 dark:text-gray-400">
                    {note}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Error flatten demo */}
      <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-900">
        <p className="mb-2 font-semibold text-gray-700 dark:text-gray-300">
          Error flattening demo:
        </p>
        <pre className="overflow-x-auto text-xs text-gray-600 dark:text-gray-400">
          {JSON.stringify(
            contactSchema.safeParse({ name: "", email: "x", age: 10 }).error?.flatten().fieldErrors,
            null,
            2
          )}
        </pre>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Turning fieldErrors into per-field messages:</strong>{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            error.flatten().fieldErrors
          </code>{" "}
          returns an object like{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            {`{ name: ["Name is required"], email: ["Invalid email"] }`}
          </code>
          . Each key matches a form field name, and its value is an array of
          error strings. In your form JSX you render{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            {`errors.name?.[0]`}
          </code>{" "}
          below each input — this gives the user one clear message per field
          instead of a single wall of text. The structure maps directly to
          your form&apos;s field names, so no manual parsing is needed.
        </p>
      </div>
    </div>
  );
}
