// src/lib/validation/tripSchema.ts
import { z } from "zod";

export const tripSchema = z.object({
  title: z
    .string()
    .min(2, "Please enter a title (at least 2 characters)"),
  distanceKm: z
    .string()
    .refine(
      (value) => value === "" || /^\d*\.?\d*$/.test(value),
      "Distance must be a number"
    ),
  notes: z
    .string()
    .max(200, "Notes must be 200 characters or less"),
});

export type TripFormValues = z.infer<typeof tripSchema>;
