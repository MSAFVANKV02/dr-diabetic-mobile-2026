import { z } from "zod";

export const registerSchema = z
  .object({
    fullname: z.string().trim().min(2, "Enter your full name"),
    email: z.string().trim().email("Enter a valid email address"),
    mobileNumber: z.string().trim(),
    //   .regex(/^\d{10}$/, "Enter a valid 10-digit mobile number"),
    age: z
      .string()
      .trim()
      .regex(/^\d+$/, "Enter a valid age")
      .refine((v) => Number(v) >= 1 && Number(v) <= 120, "Enter a valid age"),
    password: z.string().min(3, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
