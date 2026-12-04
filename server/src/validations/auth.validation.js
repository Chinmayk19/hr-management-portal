import { z } from "zod";

export const loginSchema = z.strictObject({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z
    .string()
    .min(1, "Password is required")
    .refine((password) => Buffer.byteLength(password) <= 72, {
      message: "Password must not exceed 72 bytes",
    }),
});