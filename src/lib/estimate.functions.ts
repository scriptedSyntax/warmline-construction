import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { estimate } from "./estimator";
import { CONSENT_VERSION, estimateRequestSchema } from "./estimate-request";

export const submitEstimate = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => estimateRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const result = estimate(data);
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("estimate_requests").insert({
      id, name: data.name, phone: data.phone, project_type: data.type, area: data.area,
      storeys: data.type === "civil" ? 1 : data.storeys, method: result.method,
      price_low: result.low, price_high: result.high, months: result.months,
      contact_consent: data.consent, consent_version: CONSENT_VERSION,
    });
    if (error) throw new Error("Your request could not be saved. Please try again.");
    if (!data.trap) await notifyOwner({
      subject: "New free quotation request — Ledanie",
      text: `Reference: ${id}\nName: ${data.name}\nPhone: ${data.phone}\nProject: ${data.type}\nArea: ${data.area} sqm\nStoreys: ${data.type === "civil" ? 1 : data.storeys}\nMethod: ${result.method}\nEstimated price: KES ${Math.round(result.low).toLocaleString("en-KE")} – ${Math.round(result.high).toLocaleString("en-KE")}\nDuration: ${result.months} months\nProject contact consent accepted: ${CONSENT_VERSION}`,
    }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `estimate-${id}` });
    return { id, createdAt: new Date().toISOString(), ...result };
  });