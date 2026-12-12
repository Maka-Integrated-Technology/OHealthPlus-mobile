import { z } from "zod";
import { NAME_PART_REGEX } from "@/features/auth/validationSchema";

/**
 * The Personal Information screen shows a single "Full Name" field per Figma.
 * On submit we split this into first_name + last_name before calling the API.
 */
export const personalInfoSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(1, "Please enter your name")
    .refine((val) => NAME_PART_REGEX.test(val), {
      message: "Please enter a valid name",
    })
    .refine((val) => val.trim().split(/\s+/).filter(Boolean).length >= 2, {
      message: "Please enter your first and last name",
    }),
  email: z.string().trim().email("Please enter a valid email address"),
});

export type PersonalInfoValues = z.infer<typeof personalInfoSchema>;
