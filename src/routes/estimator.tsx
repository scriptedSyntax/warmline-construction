import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Download, FileText, LoaderCircle, ShieldCheck } from "lucide-react";
import cantilever from "@/assets/hero-cantilever.jpg";
import stairs from "@/assets/concrete-stairs.jpg";
import steel from "@/assets/steel-frame.jpg";
import { AREA_LIMITS, BREAKDOWN, formatKes, methodApplies, type Method, type ProjectType } from "@/lib/estimator";
import { CONSENT_TEXT, ESTIMATE_DISCLAIMER, estimateRequestSchema, type EstimateRequest } from "@/lib/estimate-request";
import { submitEstimate } from "@/lib/estimate.functions";
import { type SavedEstimate } from "@/lib/estimate-pdf";
import { deliverFile } from "@/lib/download";
import { whatsappLink } from "@/lib/site";
import { WhatsAppGlyph } from "@/components/site/FloatingActions";
import { BrandLogo } from "@/components/site/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/estimator")({
  head: () => ({ meta: [
    { title: "Free Construction Estimate & PDF — Ledanie Construction" },
    { name: "description", content: "Plan your build step by step, request a free quotation and download your personalised Ledanie construction estimate." },
    { property: "og:title", content: "Free Build Estimate — Ledanie Construction" },
    { property: "og:description", content: "Get a personalised KES estimate, a branded PDF and a direct conversation about your project." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Estimator,
});

const TYPES = [
  { id: "residential", label: "Residential Home / Villa", img: cantilever },
  { id: "commercial", label: "Commercial Facility", img: stairs },
  { id: "civil", label: "Civil & Roads", img: steel },
] as const;
const METHODS: Record<Method, string> = { masonry: "Traditional Masonry", eps: "EPS Panel System" };
const STEPS = ["Project", "Scale", "Method", "Your details", "Estimate"];
const TITLES = ["What are you planning to build?", "How big is your project?", "Choose your construction method", "Your free estimate is almost ready", "Your build estimate"];

function Estimator() {
  const [step, setStep] = useState(0);
  const [type, setType] = useState<ProjectType>("residential");
  const [area, setArea] = useState(240);
  const [storeys, setStoreys] = useState(1);
  const [method, setMethod] = useState<Method>("eps");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<{ input: EstimateRequest; result: SavedEstimate } | null>(null);
  const [pdf, setPdf] = useState<Blob | null>(null);
  const [pdfError, setPdfError] = useState("");
  const [pdfAttempt, setPdfAttempt] = useState(0);
  const sendEstimate = useServerFn(submitEstimate);
  const lim = AREA_LIMITS[type];
  const applies = methodApplies(type);

  useEffect(() => {
    if (!saved) return;
    let cancelled = false;
    setPdf(null); setPdfError("");
    import("@/lib/estimate-pdf").then(({ createEstimatePdf }) => createEstimatePdf(saved.input, saved.result))
      .then((blob) => { if (!cancelled) setPdf(blob); })
      .catch(() => { if (!cancelled) setPdfError("We couldn't prepare your PDF. Please retry."); });
    return () => { cancelled = true; };
  }, [saved, pdfAttempt]);

  const move = (next: number) => { setErrors({}); setStep(next); };
  const submit = async () => {
    if (busy) return;
    const parsed = estimateRequestSchema.safeParse({ name, phone, consent, trap, type, area, storeys, method });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => { next[String(issue.path[0])] = issue.message; });
      setErrors(next); return;
    }
    setErrors({}); setBusy(true);
    try { const result = await sendEstimate({ data: parsed.data }); setSaved({ input: parsed.data, result }); setStep(4); }
    catch (error) { setErrors({ submit: error instanceof Error ? error.message : "Unable to save your request. Please try again." }); }
    finally { setBusy(false); }
  };
  const message = saved ? `Hello Ledanie, I'm ${saved.input.name}. I'd like a free detailed quotation.\nPhone: ${saved.input.phone}\nReference: ${saved.result.id}\nProject: ${saved.input.type}\nArea: ${saved.input.area} sqm\nStoreys: ${applies ? saved.input.storeys : "N/A"}\nMethod: ${METHODS[saved.result.method]}\nEstimate: KES ${Math.round(saved.result.low).toLocaleString("en-KE")} – ${Math.round(saved.result.high).toLocaleString("en-KE")}\nDuration: ${saved.result.months} months` : "";

  return <div className="container-x py-12 md:py-20"><div className="mx-auto max-w-[800px]">
    <header className="text-center"><p className="eyebrow text-terra">Free quotation · No obligation</p><h1 className="mt-4 text-[28px] font-medium leading-9 md:text-[36px] md:leading-[44px]">Plan your build with confidence.</h1><p className="mt-3 text-[15px] text-stone">Your project. Your price range. Your personalised PDF.</p></header>
    <ol className="my-9 grid grid-cols-5 gap-1 text-center" aria-label="Estimate progress">{STEPS.map((label, i) => <li key={label} aria-current={step === i ? "step" : undefined} className={step === i ? "text-terra" : "text-stone"}><span className={`mx-auto mb-2 grid h-8 w-8 place-items-center rounded-full text-xs ${i < step ? "bg-ink text-lime" : step === i ? "bg-terra text-primary-foreground shadow-btn" : "border border-hair"}`}>{i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}</span><span className="text-[10px] sm:text-xs">{label}</span></li>)}</ol>
    <section className="rounded-[8px] border border-hair bg-paper p-5 shadow-raise sm:p-8 md:p-10" aria-labelledby="estimate-step-title">
      <div className="mb-7 flex items-start gap-4"><div className="min-w-0 flex-1"><p className="text-xs text-stone">Step {step + 1} of 5</p><h2 id="estimate-step-title" className="mt-2 text-[22px] font-medium leading-7">{TITLES[step]}</h2></div><FileText className="mt-2 h-6 w-6 shrink-0 text-terra" /></div>
      <form onSubmit={(event) => { event.preventDefault(); if (step === 3) void submit(); else if (step < 3) move(step === 1 && !applies ? 3 : step + 1); }}>
        {step === 0 && <div className="grid gap-4 sm:grid-cols-3" role="radiogroup" aria-label="Project type">{TYPES.map((item) => <Button key={item.id} type="button" variant="outline" role="radio" aria-checked={type === item.id} onClick={() => { setType(item.id); const limits = AREA_LIMITS[item.id]; setArea(Math.max(limits.min, Math.min(limits.max, item.id === "civil" ? 600 : 240))); }} className={`group h-auto flex-col items-stretch gap-0 overflow-hidden whitespace-normal p-2 text-left shadow-raise ${type === item.id ? "border-terra ring-2 ring-terra/15" : "border-hair"}`}><img src={item.img} alt="" className="h-28 w-full rounded-[4px] object-cover" /><span className="flex min-h-16 items-center gap-2 px-2 py-3 text-sm">{item.label}{type === item.id && <Check className="ml-auto shrink-0 text-terra" />}</span></Button>)}</div>}
        {step === 1 && <div><div className="text-center"><output htmlFor="area" className="text-[60px] font-light leading-none tabular-nums">{area.toLocaleString()}</output><span className="ml-2 text-sm text-stone">SQM</span></div><input id="area" aria-label="Built area in square metres" type="range" min={lim.min} max={lim.max} step={lim.step} value={area} onChange={(event) => setArea(Number(event.target.value))} className="area-range mt-8" style={{ ["--fill" as string]: `${(area - lim.min) / (lim.max - lim.min) * 100}%` }} /><div className="mt-2 flex justify-between text-xs text-stone"><span>{lim.min} sqm</span><span>{lim.max.toLocaleString()} sqm</span></div><p className="mt-5 text-center text-xs text-stone">{lim.hint}</p>{applies && <div className="mt-8 border-t border-hair pt-6"><p className="mb-3 text-sm">Number of storeys</p><div className="flex gap-2" role="radiogroup" aria-label="Number of storeys">{[1, 2, 3, 4].map((n) => <Button key={n} variant={storeys === n ? "default" : "outline"} type="button" role="radio" aria-checked={storeys === n} onClick={() => setStoreys(n)} className="min-w-12">{n}</Button>)}</div></div>}</div>}
        {step === 2 && <div className="grid gap-4" role="radiogroup" aria-label="Construction method">{(["masonry", "eps"] as const).map((item) => <Button key={item} type="button" variant="outline" role="radio" aria-checked={method === item} onClick={() => setMethod(item)} className={`h-auto items-start justify-start whitespace-normal p-5 text-left ${method === item ? "border-terra ring-2 ring-terra/15" : "border-hair"}`}><span className="flex-1"><span className="block text-base">{METHODS[item]}</span><span className="mt-2 block text-xs font-normal text-stone">{item === "eps" ? "Insulated panels · 35% shorter build duration" : "Stone and block walling · Conventional construction"}</span></span>{method === item && <Check className="mt-1 text-terra" />}</Button>)}</div>}
        {step === 3 && <div className="space-y-5"><p className="text-sm leading-6 text-stone">Tell us where to reach you for your quotation. Your estimate and PDF will be ready after you submit.</p><div><label htmlFor="estimate-name" className="mb-2 block text-sm">Your name</label><Input id="estimate-name" autoComplete="name" value={name} maxLength={100} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(errors['name'])} aria-describedby={errors['name'] ? "name-error" : undefined} placeholder="Full name" className="h-12" />{errors['name'] && <p id="name-error" className="mt-2 text-xs text-destructive">{errors['name']}</p>}</div><div><label htmlFor="estimate-phone" className="mb-2 block text-sm">Phone number</label><Input id="estimate-phone" autoComplete="tel" type="tel" maxLength={16} value={phone} onChange={(event) => setPhone(event.target.value)} aria-invalid={Boolean(errors['phone'])} aria-describedby={errors['phone'] ? "phone-error" : undefined} placeholder="0712 345 678" className="h-12" />{errors['phone'] && <p id="phone-error" className="mt-2 text-xs text-destructive">{errors['phone']}</p>}</div><input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(event) => setTrap(event.target.value)} className="hidden" /><div className="border-t border-hair pt-5"><div className="flex items-start gap-3"><Checkbox id="estimate-consent" checked={consent} onCheckedChange={(value) => setConsent(value === true)} className="mt-1" aria-describedby="consent-description" /><label id="consent-description" htmlFor="estimate-consent" className="text-xs leading-5 text-stone">{CONSENT_TEXT} <Link to="/terms" target="_blank" className="text-terra underline underline-offset-2">Read quotation terms</Link>.</label></div>{errors['consent'] && <p role="alert" className="mt-2 text-xs text-destructive">{errors['consent']}</p>}</div><p className="flex items-center gap-2 text-xs text-stone"><ShieldCheck className="h-4 w-4 shrink-0" /> Your details stay private. No payment required.</p></div>}
        {step === 4 && saved && <div><div className="mb-5 flex items-center gap-3"><BrandLogo className="h-10 w-10 text-terra" /><span className="text-sm font-medium">Ledanie Construction</span></div><p className="text-sm text-stone">Prepared for {saved.input.name}</p><p className="mt-4 text-[28px] font-semibold leading-10 tabular-nums sm:text-[38px]">KES {formatKes(saved.result.low)} – {formatKes(saved.result.high)}</p><p className="mt-2 text-sm">Estimated delivery: <strong>{saved.result.months} months</strong></p><p className="mt-4 text-xs leading-5 text-stone">{TYPES.find((item) => item.id === saved.input.type)?.label} · {saved.input.area} sqm · {METHODS[saved.result.method]}</p><div className="mt-7 grid grid-cols-2 gap-3 border-y border-hair py-5 text-xs text-stone">{BREAKDOWN[saved.input.type].map((item) => <p key={item.label}>{item.label}<span className="float-right text-ink">{item.pct}%</span></p>)}</div><p className="mt-5 flex items-center gap-2 text-xs text-stone"><Check className="h-4 w-4 text-terra" /> Your quotation request has been saved.</p><div className="mt-6 grid gap-3"><Button type="button" disabled={!pdf} onClick={() => { if (pdf) void deliverFile(pdf, `Ledanie-Estimate-${saved.result.id.slice(0, 8)}.pdf`); }} className="h-12 rounded-full">{pdf ? <Download /> : <LoaderCircle className="animate-spin" />}{pdf ? "Download my estimate PDF" : pdfError ? "PDF unavailable" : "Preparing your PDF…"}</Button>{pdfError && <div role="alert" className="text-sm text-destructive">{pdfError}<Button type="button" variant="link" onClick={() => setPdfAttempt((value) => value + 1)}>Retry PDF</Button></div>}<Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal rounded-full py-3 text-center"><a href={whatsappLink(message)} target="_blank" rel="noreferrer"><WhatsAppGlyph className="h-4 w-4" /> Discuss my quotation on WhatsApp</a></Button></div><p className="mt-5 text-[11px] text-stone">Reference {saved.result.id.slice(0, 8).toUpperCase()}</p></div>}
        {errors['submit'] && <p role="alert" className="mt-5 text-sm text-destructive">{errors['submit']}</p>}
        {step < 4 && <div className="mt-8 flex items-center justify-between gap-3 border-t border-hair pt-6"><Button type="button" variant="ghost" disabled={step === 0 || busy} onClick={() => move(step === 3 && !applies ? 1 : step - 1)}><ArrowLeft /> Back</Button><Button type="submit" disabled={busy} className="min-h-11 rounded-full px-5">{busy ? <LoaderCircle className="animate-spin" /> : null}{step === 3 ? busy ? "Saving request…" : "Check my estimate" : "Continue"}{!busy && <ArrowRight />}</Button></div>}
      </form>
    </section>
    {step === 4 && <Button type="button" variant="link" className="mt-5" onClick={() => { setSaved(null); setConsent(false); move(0); }}>Start another estimate</Button>}
    <p className="mx-auto mt-8 max-w-[680px] text-center text-[11px] leading-5 text-stone">{ESTIMATE_DISCLAIMER}</p>
  </div></div>;
}
