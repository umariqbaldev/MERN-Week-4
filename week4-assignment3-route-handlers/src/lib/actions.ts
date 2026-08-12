"use server";

import { parseForm } from "@/utils/helpers";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

/**
 * Server Action — submitContact
 *
 * Receives FormData from the client form, validates with zod via parseForm(),
 * and returns a typed result. Secrets (like API_KEY) stay on the server —
 * they never reach the browser bundle.
 */
export async function submitContact(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = parseForm(formData);

  if (!result.ok) {
    // Build a human-readable message from the field errors
    const messages = Object.entries(result.errors)
      .map(([field, errs]) => `${field}: ${errs.join(", ")}`)
      .join("; ");
    return { status: "error", message: messages };
  }

  // In a real app you'd save to a database here.
  // The server action can safely read secrets:
  const _apiKey = process.env.API_KEY; // server-only, never shipped to browser
  void _apiKey;

  // Simulate a short processing delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    status: "success",
    message: `Thanks, ${result.data.name}! Your submission was received.`,
  };
}
