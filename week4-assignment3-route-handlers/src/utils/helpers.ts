import { contactSchema } from "@/lib/schema";

/**
 * readConfig — reads a required value from the environment,
 * throwing a clear error if it's missing.
 */
export function readConfig(env: Record<string, string | undefined>): string {
  const v = env.API_BASE_URL;
  if (!v) throw new Error("API_BASE_URL missing");
  return v;
}

/**
 * parseForm — pulls fields off a FormData object, coerces age
 * to a number, and runs them through the zod schema.
 * Returns { ok: true; data } or { ok: false; errors }.
 */
export function parseForm(
  formData: FormData
): { ok: true; data: { name: string; email: string; age: number } } | { ok: false; errors: Record<string, string[]> } {
  const raw = Object.fromEntries(formData);
  const coerced = {
    ...raw,
    age: Number(raw.age),
  };

  const result = contactSchema.safeParse(coerced);

  if (result.success) {
    return { ok: true, data: result.data };
  }

  return { ok: false, errors: result.error.flatten().fieldErrors as Record<string, string[]> };
}
