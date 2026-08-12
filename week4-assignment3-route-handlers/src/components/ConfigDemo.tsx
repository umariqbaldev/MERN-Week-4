"use client";

import { useState } from "react";

type ConfigResult =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: { apiBaseUrl: string; timestamp: string } }
  | { status: "error"; message: string };

/**
 * ConfigDemo — 'use client' component that fetches /api/config
 * and displays the JSON response from the route handler.
 */
export default function ConfigDemo() {
  const [result, setResult] = useState<ConfigResult>({ status: "idle" });

  async function handleFetch() {
    setResult({ status: "loading" });
    try {
      const res = await fetch("/api/config");
      const data = await res.json();
      if (!res.ok) {
        setResult({ status: "error", message: data.error ?? "Unknown error" });
        return;
      }
      setResult({ status: "success", data });
    } catch {
      setResult({ status: "error", message: "Failed to reach /api/config" });
    }
  }

  return (
    <div>
      <button
        onClick={handleFetch}
        disabled={result.status === "loading"}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {result.status === "loading" ? "Fetching..." : "Fetch /api/config"}
      </button>

      {result.status === "success" && (
        <pre className="mt-3 overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-gray-100">
          {JSON.stringify(result.data, null, 2)}
        </pre>
      )}

      {result.status === "error" && (
        <p className="mt-3 text-sm text-red-600">{result.message}</p>
      )}
    </div>
  );
}
