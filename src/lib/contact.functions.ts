import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{9,16}$/, "Enter a valid phone number, e.g. 0712 345 678"),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email").max(255)]),
  projectType: z.string().trim().min(1, "Choose a project type").max(60),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      project_type: data.projectType,
      message: data.message,
    });
    if (error) {
      console.error("contact insert failed", error);
      throw new Error("We couldn't send your message. Please try again or WhatsApp us.");
    }
    return { ok: true };
  });
