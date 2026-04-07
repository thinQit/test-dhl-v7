import { z } from "zod";

export const contactIntentValues = [
  "Get a quote",
  "Set up recurring pickups",
  "Customs & documentation help",
  "Shipment support",
  "Other",
  "Onboarding & setup",
  "Customs & documentation",
  "consultation",
  "support",
  "sales",
  "quote",
  "onboarding",
] as const;

export const shippingFrequencyValues = [
  "Occasional (1–5/month)",
  "Regular (1–5/week)",
  "High volume (daily)",
] as const;

export const avgWeightValues = [
  "Documents",
  "0–2 kg",
  "2–10 kg",
  "10–30 kg",
  "30+ kg",
] as const;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  company: z.string().trim().min(2, "Company is required").max(160),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  intent: z
    .string()
    .trim()
    .min(2, "Intent is required")
    .refine((value) => contactIntentValues.includes(value as (typeof contactIntentValues)[number]), {
      message: "Invalid intent value",
    }),
  shippingFrequency: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine(
      (value) =>
        !value ||
        shippingFrequencyValues.includes(value as (typeof shippingFrequencyValues)[number]),
      { message: "Invalid shipping frequency value" },
    ),
  avgWeight: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine(
      (value) => !value || avgWeightValues.includes(value as (typeof avgWeightValues)[number]),
      { message: "Invalid average weight value" },
    ),
  lanes: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message is required").max(2000),
});

export const trackingSchema = z.object({
  trackingNumber: z
    .string()
    .trim()
    .min(10, "Tracking number is too short")
    .max(40, "Tracking number is too long")
    .regex(/^[A-Za-z0-9]+$/, "Tracking number must be alphanumeric"),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type TrackingInput = z.infer<typeof trackingSchema>;
