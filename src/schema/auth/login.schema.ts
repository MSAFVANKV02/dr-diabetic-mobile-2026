import { z } from "zod";

export const loginSchema = z.object({
  emailOrPhone: z
    .string()
    .trim()
    .min(1, "Email or mobile number is required")
    .refine((value) => {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      const isPhone = /^\+?[0-9]{8,15}$/.test(value.replace(/[\s()-]/g, ""));

      return isEmail || isPhone;
    }, "Enter a valid email or mobile number"),

  password: z
    .string()
    .min(1, "Password is required")
    .min(3, "Password must be at least 3 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
