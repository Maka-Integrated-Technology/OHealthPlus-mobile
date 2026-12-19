import { z } from "zod";
import { personName } from "@/features/auth/validationSchema";

/** Personal Information form: separate first and last name, as the API stores them. */
export const personalInfoSchema = z.object({
  first_name: personName("first name"),
  last_name: personName("last name"),
  email: z.string().trim().email("Please enter a valid email address"),
});

export type PersonalInfoValues = z.infer<typeof personalInfoSchema>;
