import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email address"),
  message: z
    .string()
    .trim()
    .min(10, "A little more detail helps")
    .max(2000, "That's a bit long — keep it under 2000 characters"),
  /** Honeypot — real users leave this empty; bots tend to fill every field. */
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
