// src/lib/validation/profileSchema.ts
import { z } from "zod";

export const profileSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name (at least 2 characters)"),
  email: z.email("Please enter a valid email address"),
  distanceGoalKm: z
    .string()
    .regex(/^\d*\.?\d*$/, "Distance must be a number")
    .optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
