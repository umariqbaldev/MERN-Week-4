import { z } from "zod";

/**
 * Zod schema for the contact form.
 * - name: non-empty string
 * - email: valid email address
 * - age: integer, 18 or above
 */
export const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  age: z.number().int("Age must be a whole number").min(18, "Must be 18 or older"),
});

export type ContactData = z.infer<typeof contactSchema>;
