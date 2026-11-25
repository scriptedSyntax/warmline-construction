import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Loader2 } from "lucide-react";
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
const STEPS = ["Project", "Name", "Contact", "Message"];
const STEP_FIELDS: Field[][] = [["projectType"], ["name"], ["phone", "email"], ["message"]];
type Field = "name" | "phone" | "email" | "projectType" | "message";

function Contact() {
  const { topic } = Route.useSearch();
  const send = useServerFn(submitInquiry);
  const [form, setForm] = useState({ name: "", phone: "", email: "", projectType: topic && TYPES.includes(topic) ? topic : "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const [step, setStep] = useState(0);
  const [showEmail, setShowEmail] = useState(false);
  const next = () => {
    const parsed = contactSchema.safeParse(form);
    const errs: Partial<Record<Field, string>> = {};
    if (!parsed.success) for (const iss of parsed.error.issues) {
      const k = iss.path[0] as Field;
      if (STEP_FIELDS[step]!.includes(k) && !errs[k]) errs[k] = iss.message;
    }
    if (Object.keys(errs).length) { setErrors(errs); if (errs.email) setShowEmail(true); return; }
    setStep(step + 1);
  };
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
      const first = STEP_FIELDS.findIndex((f) => f.some((k) => errs[k]));
      if (first >= 0) setStep(first);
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

  const input = "mt-2 h-12 w-full rounded-[6px] border bg-paper px-4 text-[15px] shadow-hair outline-none transition-[border-color,box-shadow] focus:border-ink focus:shadow-raise";
  const err = (k: Field) => errors[k] && <p className="mt-1.5 text-[12px] text-destructive">{errors[k]}</p>;
  const cls = (k: Field) => `${input} ${errors[k] ? "border-destructive" : "border-hair"}`;

  return (
    <>
      <PageHeader eyebrow="Contact / 05" title="Start a conversation" subtitle="Tell us about your site and what you'd like to build. We reply within one working day." />
      <section className="container-x grid gap-14 border-t border-hair pb-24 pt-14 md:grid-cols-12 md:gap-6 md:pb-[140px] md:pt-20">
        <div className="order-2 space-y-10 md:col-span-4 md:col-start-9 md:border-l md:border-hair md:pl-10">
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
            className="inline-flex h-12 items-center gap-2.5 rounded-full border border-ink px-6 text-[14px] shadow-hair transition-[background-color,color,box-shadow] duration-200 hover:bg-ink hover:text-lime hover:shadow-raise">
            <WhatsAppGlyph className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <div className="order-1 md:col-span-7 md:col-start-1 md:row-start-1">
          {status === "sent" ? (
            <div className="animate-in fade-in rounded-[10px] bg-chalk p-8 shadow-raise duration-500 md:p-12">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-terra text-primary-foreground"><Check className="h-5 w-5" /></span>
              <h2 className="mt-6 text-[26px] font-medium tracking-[-0.025em]">Thank you, {form.name.split(" ")[0]}.</h2>
              <p className="mt-3 text-[15px] leading-6 text-stone">Your inquiry is with our team. We'll call you on {form.phone} within one working day. For anything urgent, WhatsApp us directly.</p>
              <button type="button" onClick={() => { setForm({ name: "", phone: "", email: "", projectType: "", message: "" }); setStep(0); setStatus("idle"); }}
                className="mt-8 border-b border-ink pb-0.5 text-[13px] hover:text-terra">Send another inquiry</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="rounded-[10px] border border-hair bg-paper p-6 shadow-raise md:p-10">
              <div className="flex items-center gap-2" aria-label={`Step ${step + 1} of 4`}>
                {STEPS.map((l, i) => (
                  <div key={l} className="flex-1">
                    <div className={`h-1 rounded-full transition-colors ${i <= step ? "bg-terra" : "bg-hair"}`} />
                    <p className={`mt-2 hidden text-[11px] sm:block ${i === step ? "text-ink" : "text-stone"}`}>{String(i + 1).padStart(2, "0")} · {l}</p>
                  </div>
                ))}
              </div>
              <div key={step} className="mt-10 min-h-[260px] animate-in fade-in slide-in-from-right-2 duration-300">
                {step === 0 && (<>
                  <h2 className="text-[24px] font-medium tracking-[-0.02em]">What are you planning to build?</h2>
                  <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {TYPES.map((t) => (
                      <button key={t} type="button" onClick={() => { set("projectType", t); setStep(1); }}
                        className={`rounded-[6px] border px-4 py-3.5 text-left text-[14px] shadow-hair transition-[background-color,border-color,box-shadow] duration-200 hover:border-terra hover:shadow-raise ${form.projectType === t ? "border-terra bg-chalk text-terra shadow-raise" : "border-hair"}`}>{t}</button>
                    ))}
                  </div>
                  {err("projectType")}
                </>)}
                {step === 1 && (
                  <label className="block"><span className="text-[24px] font-medium tracking-[-0.02em]">What's your name?</span>
                    <input autoFocus className={cls("name")} value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" maxLength={100} />
                    {err("name")}
                  </label>
                )}
                {step === 2 && (<>
                  <label className="block"><span className="text-[24px] font-medium tracking-[-0.02em]">Best number to reach you?</span>
                    <input autoFocus className={cls("phone")} value={form.phone} onChange={(e) => set("phone", e.target.value)} type="tel" autoComplete="tel" placeholder="07xx xxx xxx" maxLength={16} />
                    {err("phone")}
                  </label>
                  <button type="button" onClick={() => setShowEmail((v) => !v)} aria-expanded={showEmail} className="mt-6 flex items-center gap-1.5 text-[13px] text-stone hover:text-ink">
                    <ChevronDown className={`h-4 w-4 transition-transform ${showEmail ? "rotate-180" : ""}`} /> Add email (optional)
                  </button>
                  {showEmail && (
                    <div className="animate-in fade-in slide-in-from-top-1">
                      <input className={cls("email")} value={form.email} onChange={(e) => set("email", e.target.value)} type="email" autoComplete="email" maxLength={255} placeholder="you@example.com" />
                      {err("email")}
                    </div>
                  )}
                </>)}
                {step === 3 && (
                  <label className="block"><span className="text-[24px] font-medium tracking-[-0.02em]">Tell us about the project</span>
                    <textarea autoFocus className={`${cls("message")} h-40 resize-none py-3`} value={form.message} onChange={(e) => set("message", e.target.value)} maxLength={2000}
                      placeholder="Location, size, timeline and anything else we should know." />
                    {err("message")}
                  </label>
                )}
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-hair pt-6">
                {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-1 text-[13px] text-stone hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back</button>}
                {step < 3 ? (
                  <button type="button" onClick={next} className="ml-auto inline-flex h-12 items-center gap-2 rounded-full bg-terra px-7 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up">Continue <ArrowRight className="h-4 w-4" /></button>
                ) : (
                  <button type="submit" disabled={status === "sending"} className="ml-auto inline-flex h-12 items-center gap-2 rounded-full bg-terra px-7 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up disabled:opacity-70">
                    {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                    {status === "sending" ? "Sending…" : "Send inquiry"}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
