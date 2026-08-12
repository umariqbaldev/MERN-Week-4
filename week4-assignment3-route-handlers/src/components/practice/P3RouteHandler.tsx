/**
 * P3 — CORE: Sketch the GET route handler
 *
 * export async function GET() reading an environment variable and
 * returning Response.json(...). What status and shape on success?
 *
 * WHY:   This assignment grades "the route handler responds correctly
 *        and reads config from env"; this is its skeleton.
 * HINT:  Read config, build a plain object, return Response.json(data)
 *        (defaults to 200).
 * CHECK: Hitting the route returns JSON containing the env-derived value;
 *        the value is never hard-coded in the handler.
 *
 * DEEPER: How do you return a 500 with a JSON error body when config
 *         is missing, instead of letting the route crash?
 */
export default function P3RouteHandler() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-1 text-lg font-bold">
        P3. GET Route Handler — Reading Config from Env
      </h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        A route handler at{" "}
        <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
          app/api/config/route.ts
        </code>{" "}
        reads environment variables and returns JSON.
      </p>

      {/* Implementation */}
      <div className="rounded-lg bg-gray-900 p-4 font-mono text-sm text-gray-100">
        <p className="text-gray-500">// app/api/config/route.ts</p>
        <br />
        <p>
          <span className="text-purple-400">export async function</span>{" "}
          <span className="text-yellow-400">GET</span>() {"{"}
        </p>
        <p className="ml-4">
          <span className="text-purple-400">const</span> apiBaseUrl = process.env.API_BASE_URL;
        </p>
        <br />
        <p className="ml-4 text-gray-500">
          // Guard: return 500 with JSON error if missing
        </p>
        <p className="ml-4">
          <span className="text-purple-400">if</span> (!apiBaseUrl) {"{"}
        </p>
        <p className="ml-8">
          <span className="text-purple-400">return</span> Response.json(
        </p>
        <p className="ml-12">
          {"{"} error: <span className="text-emerald-400">&quot;API_BASE_URL is not configured&quot;</span> {"}"},
        </p>
        <p className="ml-12">
          {"{"} status: 500 {"}"}
        </p>
        <p className="ml-8">);</p>
        <p className="ml-4">{"}"}</p>
        <br />
        <p className="ml-4 text-gray-500">
          // Success: defaults to status 200
        </p>
        <p className="ml-4">
          <span className="text-purple-400">return</span> Response.json({"{"}
        </p>
        <p className="ml-8">apiBaseUrl,</p>
        <p className="ml-8">
          timestamp: <span className="text-purple-400">new</span> Date().toISOString(),
        </p>
        <p className="ml-4">{"}"});</p>
        <p>{"}"}</p>
      </div>

      {/* Key points */}
      <div className="mt-4 space-y-3">
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
          <p className="font-semibold text-blue-800 dark:text-blue-200">On success (200):</p>
          <p className="mt-1 text-sm text-blue-700 dark:text-blue-300">
            <code className="rounded bg-blue-100 px-1 dark:bg-blue-900">
              Response.json(data)
            </code>{" "}
            defaults to status 200. The response shape is{" "}
            <code className="rounded bg-blue-100 px-1 dark:bg-blue-900">
              {`{ apiBaseUrl: string, timestamp: string }`}
            </code>
            . The value is read from the environment, never hard-coded.
          </p>
        </div>

        <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950">
          <p className="font-semibold text-red-800 dark:text-red-200">On missing config (500):</p>
          <p className="mt-1 text-sm text-red-700 dark:text-red-300">
            <code className="rounded bg-red-100 px-1 dark:bg-red-900">
              Response.json({"{"} error: &quot;...&quot; {"}"}, {"{"} status: 500 {"}"})
            </code>{" "}
            — a proper JSON error body instead of a crash. The client gets
            a structured error it can handle, not an HTML stack trace.
          </p>
        </div>
      </div>

      {/* DEEPER */}
      <div className="mt-4 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 dark:bg-amber-950">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Deeper
        </p>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          <strong>500 with a JSON body vs letting it crash:</strong> If the
          env variable is missing and you just call{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            readConfig(process.env)
          </code>{" "}
          without a try/catch, the thrown error causes Next.js to return a
          generic HTML error page (or a plain 500 with no body). The client
          (your form, a mobile app, a test) can&apos;t parse that as JSON — it
          crashes trying. By guarding with{" "}
          <code className="rounded bg-amber-100 px-1 dark:bg-amber-900">
            if (!v) return Response.json({"{"} error: &quot;...&quot; {"}"}, {"{"} status: 500 {"}"})
          </code>
          , you keep the response in a consistent JSON shape, the client
          knows what went wrong, and your monitoring can parse the error
          field programmatically.
        </p>
      </div>
    </div>
  );
}
