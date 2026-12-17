import { z } from "zod";
import { AREA_LIMITS } from "./estimator";

export const CONSENT_VERSION = "2026-12-17";
export const CONSENT_TEXT = "I agree to the quotation terms and allow Ledanie Construction to call or message me on this number, including WhatsApp, about my estimate and project.";
export const ESTIMATE_DISCLAIMER = "Ballpark only, based on 2026 Nairobi rates for standard finishes, excluding land, approvals and VAT. Final pricing requires a formal Bill of Quantities (BOQ) prepared from structural drawings and a site visit.";
export const estimateRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{9,16}$/, "Enter a valid phone number, e.g. 0712 345 678."),
  type: z.enum(["residential", "commercial", "civil"]),
  area: z.number().int(),
  storeys: z.number().int().min(1).max(4),
  method: z.enum(["masonry", "eps"]),
  consent: z.boolean().refine((value) => value, "Please agree to the quotation terms and project contact consent."),
  trap: z.string().max(200).default(""),
}).superRefine((data, ctx) => {
  const limits = AREA_LIMITS[data.type];
  if (data.area < limits.min || data.area > limits.max) ctx.addIssue({ code: "custom", path: ["area"], message: `Area must be ${limits.min}–${limits.max} sqm.` });
});
export type EstimateRequest = z.infer<typeof estimateRequestSchema>;