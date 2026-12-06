import { z } from "zod";

const phone = z
  .string()
  .trim()
  .regex(/^[+]?[\d\s-]{10,16}$/, "Enter a valid phone number");

export const enquirySchema = z.object({
  type: z.enum(["quote", "quick", "sample", "catalog", "callback"]).default("quote"),
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone,
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email").max(120)]).default(""),
  company: z.string().trim().max(120).optional().default(""),
  city: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  items: z
    .array(
      z.object({
        name: z.string().max(120),
        qty: z.number().int().positive().max(100_000_000),
        size: z.string().max(60).optional(),
        note: z.string().max(200).optional(),
      }),
    )
    .max(50)
    .default([]),
  source: z.string().max(300).optional(),
  utm: z.record(z.string(), z.string().max(200)).optional(),
  turnstileToken: z.string().max(4000).optional(),
  website: z.string().max(200).optional(), // honeypot
});

export const reviewSchema = z.object({
  name: z.string().trim().min(2).max(80),
  role: z.string().trim().max(120).optional().default(""),
  text: z.string().trim().min(20, "Please write at least 20 characters").max(1000),
  rating: z.number().int().min(1).max(5),
  turnstileToken: z.string().max(4000).optional(),
  website: z.string().max(200).optional(),
});

export const subscribeSchema = z.object({
  email: z.string().trim().email("Enter a valid email").max(120),
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
