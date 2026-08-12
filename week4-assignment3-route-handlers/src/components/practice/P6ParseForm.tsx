import { parseForm } from "@/utils/helpers";

/**
 * P6 — CHALLENGE: parseForm(formData)
 *
 * Write parseForm(formData) that pulls fields off a FormData and runs
 * them through your zod schema, returning { ok: true; data } or
 * { ok: false; errors }.
 *
 * WHY:   This is the server action's validation core — the boundary
 *        between raw input and trusted data.
 * HINT:  Object.fromEntries(formData), coerce age to a number, then
 *        schema.safeParse(...).
 * CHECK: An empty name returns ok:false with a name error; valid input
 *        returns ok:true with typed data; the age string is coerced to
 *        a number.
 *
 * DEEPER: FormData values are all strings — where do you coerce types,
 *         in the schema (z.coerce.number()) or before parsing?
 */

// Build FormData objects for testing
function makeFormData(obj: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [k, v] of Object.entries(obj)) {
    fd.set(k, v);
  }
  return fd;
}

const testCases = [
  {
    input: { name: "Alice", email: "alice@example.com", age: "25" },
    label: "valid input",
    shouldPass: true,
    note: "ok: true — all fields valid, age coerced to number",
  },
  {
    input: { name: "", email: "alice@example.com", age: "25" },
    label: "empty name",
    shouldPass: false,
    note: "ok: false — name error",
  },
  {
    input: { name: "Bob", email: "not-an-email", age: "25" },
    label: "bad email",
    shouldPass: false,
    note: "ok: false — email error",
  },
  {
    input: { name: "Charlie", email: "c@test.com", age: "15" },
    label: "underage",
    shouldPass: false,
    note: "ok: false — age < 18",
  },
  {
    input: { name: "Diana", email: "d@test.com", age: "abc" },
    label: "non-numeric age",
    shouldPass: false,
    note: "ok: false — age is NaN after Number()",
  },
];

export default function P6ParseForm() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P6. parseForm(formData) — Validation Bridge
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Pulls fields from FormData, coerces types, and validates through the
        zod schema.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p>
          <span className="text-purple-400">export function</span>{" "}
          <span className="text-yellow-400">parseForm</span>(
          <span className="text-orange-400">formData</span>: FormData) {"{"}
        </p>
        <p className="ml-4">
          <span className="text-purple-400">const</span> raw = Object.fromEntries(formData);
        </p>
        <p className="ml-4">
          <span className="text-purple-400">const</span> coerced = {"{"}
        </p>
        <p className="ml-8">...raw,</p>
        <p className="ml-8">age: Number(raw.age),</p>
        <p className="ml-4">{"};"}</p>
        <br />
        <p className="ml-4">
          <span className="text-purple-400">const</span> result = contactSchema.safeParse(coerced);
        </p>
        <br />
        <p className="ml-4">
          <span className="text-purple-400">if</span> (result.success)
        </p>
        <p className="ml-8">
          <span className="text-purple-400">return</span> {"{"} ok: true, data: result.data {"}"};
        </p>
        <br />
        <p className="ml-4">
          <span className="text-purple-400">return</span> {"{"} ok: false, errors: result.error.flatten().fieldErrors {"}"};
        </p>
        <p>{"}"}</p>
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
              const fd = makeFormData(input);
              const result = parseForm(fd);
              const pass = result.ok === shouldPass;
              return (
                <tr
                  key={label}
                  className="border-b border-gray-100 dark:border-gray-700"
                >
                  <td className="py-1.5 pr-3 font-mono text-xs">{label}</td>
                  <td className="py-1.5 pr-3">
                    {shouldPass ? "ok: true" : "ok: false"}
                  </td>
                  <td className="py-1.5 pr-3">
                    <span className={pass ? "text-emerald-600" : "text-red-600"}>
                      {result.ok ? "ok: true" : "ok: false"} {pass ? "✓" : "✗"}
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

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>Where to coerce types — before or in the schema?</strong>{" "}
          Both approaches work. Our implementation coerces{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            Number(raw.age)
          </code>{" "}
          <em>before</em> passing to the schema — the schema then validates
          a real number. The alternative is using{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            z.coerce.number()
          </code>{" "}
          in the schema definition, which converts the string to a number
          during parsing. The tradeoff: coercing before keeps the schema
          clean (it describes types, not conversions), but coercing in the
          schema keeps the transformation co-located with the validation
          rule. Either way, the key insight is that FormData values are{" "}
          <em>always strings</em> — if you forget to coerce,{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            z.number()
          </code>{" "}
          will reject the string &quot;25&quot; because it&apos;s not a
          number.
        </p>
      </div>
    </div>
  );
}
