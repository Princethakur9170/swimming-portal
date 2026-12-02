import { z } from "zod";

// Browser-safe form schemas. Database table definitions remain on the API side.
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(2),
  phone: z.string().min(10),
  age: z.number().min(4).max(100),
  swimmingLevel: z.enum(["beginner", "intermediate", "advanced", "competitive"]),
  program: z.enum(["kids", "adult", "competitive"]),
  medicalInfo: z.string().optional(),
  emergencyContact: z.string().optional(),
});
