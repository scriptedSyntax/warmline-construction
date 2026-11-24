import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Check, Loader2 } from "lucide-react";
import { contactSchema, submitInquiry } from "@/lib/contact.functions";
import { PageHeader } from "@/components/site/PageHeader";
import { WhatsAppGlyph } from "@/components/site/FloatingActions";
import { SITE, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (s) => z.object({ topic: z.string().max(60).optional() }).parse(s),
  head: () => ({
    meta: [
      { title: "Contact Ledanie Construction — Nairobi" },
      { name: "description", content: "Call 0799 899 588, email info@ledanieconstruction.com or send an inquiry. Octad Court, Riverline Estate, Bypass, Nairobi." },
      { property: "og:title", content: "Contact Ledanie Construction" },
      { property: "og:description", content: "Talk to our team about your building, road or water project." },
    ],
  }),
  component: Contact,
});

const TYPES = ["Residential home", "Commercial building", "Institutional / school", "Road & cabro paving", "Water & sanitation", "Site consultation", "Other"];
type Field = "name" | "phone" | "email" | "projectType" | "message";

function Contact() {
  const { topic } = Route.useSearch();
  const send = useServerFn(submitInquiry);
  const [form, setForm] = useState({ name: "", phone: "", email: "", projectType: topic && TYPES.includes(topic) ? topic : "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = (k: Field, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const errs: Partial<Record<Field, string>> = {};
      for (const iss of parsed.error.issues) {
        const k = iss.path[0] as Field;
        if (!errs[k]) errs[k] = iss.message;
      }
      setErrors(errs);
      return;
    }
    setStatus("sending");
    try {
      await send({ data: parsed.data });
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const input = "mt-2 h-12 w-full rounded-[6px] border bg-paper px-4 text-[15px] outline-none transition-colors focus:border-ink";
  const err = (k: Field) => errors[k] && <p className="mt-1.5 text-[12px] text-destructive">{errors[k]}</p>;
  const cls = (k: Field) => `${input} ${errors[k] ? "border-destructive" : "border-hair"}`;

  return (
    <>
      <PageHeader eyebrow="Contact / 05" title="Start a conversation" subtitle="Tell us about your site and what you'd like to build. We reply within one working day." />
      <section className="container-x grid gap-14 border-t border-hair pb-24 pt-14 md:grid-cols-12 md:gap-6 md:pb-[140px] md:pt-20">
        <div className="space-y-10 md:col-span-4">
          {[
            ["Office", <>{SITE.addressLine1}<br />{SITE.addressLine2}</>],
            ["Phone", <><a className="hover:text-terra" href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a><br /><a className="hover:text-terra" href={`tel:${SITE.phoneAltTel}`}>{SITE.phoneAltDisplay}</a></>],
            ["Email", <a className="hover:text-terra" href={`mailto:${SITE.email}`}>{SITE.email}</a>],
            ["Hours", <>Mon – Fri, 8:00 – 17:30<br />Sat, 9:00 – 13:00</>],
          ].map(([l, v]) => (
            <div key={l as string}>
              <p className="text-[12px] text-stone">{l}</p>
              <p className="mt-2.5 text-[16px] leading-6">{v}</p>
            </div>
          ))}
          <a href={whatsappLink("Hello Ledanie, I'd like to discuss a project.")} target="_blank" rel="noreferrer"
            className="inline-flex h-12 items-center gap-2.5 rounded-full border border-ink px-6 text-[14px] transition-colors hover:bg-ink hover:text-lime">
            <WhatsAppGlyph className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {status === "sent" ? (
            <div className="animate-in fade-in rounded-[10px] bg-chalk p-8 duration-500 md:p-12">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-terra text-primary-foreground"><Check className="h-5 w-5" /></span>
              <h2 className="mt-6 text-[26px] font-medium tracking-[-0.025em]">Thank you, {form.name.split(" ")[0]}.</h2>
              <p className="mt-3 text-[15px] leading-6 text-stone">Your inquiry is with our team. We'll call you on {form.phone} within one working day. For anything urgent, WhatsApp us directly.</p>
              <button type="button" onClick={() => { setForm({ name: "", phone: "", email: "", projectType: "", message: "" }); setStatus("idle"); }}
                className="mt-8 border-b border-ink pb-0.5 text-[13px] hover:text-terra">Send another inquiry</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
              <label className="block text-[13px] text-stone">Full name
                <input className={cls("name")} value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" maxLength={100} />
                {err("name")}
              </label>
              <label className="block text-[13px] text-stone">Phone
                <input className={cls("phone")} value={form.phone} onChange={(e) => set("phone", e.target.value)} type="tel" autoComplete="tel" placeholder="07xx xxx xxx" maxLength={16} />
                {err("phone")}
              </label>
              <label className="block text-[13px] text-stone">Email <span className="text-stone/70">(optional)</span>
                <input className={cls("email")} value={form.email} onChange={(e) => set("email", e.target.value)} type="email" autoComplete="email" maxLength={255} />
                {err("email")}
              </label>
              <label className="block text-[13px] text-stone">Project type
                <select className={`${cls("projectType")} appearance-none text-ink`} value={form.projectType} onChange={(e) => set("projectType", e.target.value)}>
                  <option value="">Select…</option>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
                {err("projectType")}
              </label>
              <label className="block text-[13px] text-stone sm:col-span-2">Message
                <textarea className={`${cls("message")} h-40 resize-none py-3`} value={form.message} onChange={(e) => set("message", e.target.value)} maxLength={2000}
                  placeholder="Location, size, timeline and anything else we should know." />
                {err("message")}
              </label>
              <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
                <button type="submit" disabled={status === "sending"} className="inline-flex h-12 items-center gap-2 rounded-full bg-terra px-7 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-ink disabled:opacity-70">
                  {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                  {status === "sending" ? "Sending…" : "Send inquiry"}
                </button>
                <p className="text-[12px] text-stone">We never share your details.</p>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
