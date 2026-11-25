import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import cantilever from "@/assets/hero-cantilever.jpg";
import stairs from "@/assets/concrete-stairs.jpg";
import steel from "@/assets/steel-frame.jpg";
import { AREA_LIMITS, BREAKDOWN, estimate, formatKes, methodApplies, type Method, type ProjectType } from "@/lib/estimator";
import { whatsappLink } from "@/lib/site";
import { WhatsAppGlyph } from "@/components/site/FloatingActions";

export const Route = createFileRoute("/estimator")({
  head: () => ({
    meta: [
      { title: "Construction Cost Estimator Kenya — Ledanie" },
      { name: "description", content: "Get an instant KES ballpark and build duration for your project in Kenya, comparing traditional masonry with EPS panels." },
      { property: "og:title", content: "Interactive Construction Cost Estimator — Ledanie" },
      { property: "og:description", content: "Estimate your build cost in KES in 60 seconds, then send the spec to WhatsApp for a detailed BOQ." },
    ],
  }),
  component: Estimator,
});

const TYPES: { id: ProjectType; label: string; img: string }[] = [
  { id: "residential", label: "Residential Home / Villa", img: cantilever },
  { id: "commercial", label: "Commercial Facility", img: stairs },
  { id: "civil", label: "Civil & Roads", img: steel },
];

const METHOD_LABEL: Record<Method, string> = { masonry: "Traditional Masonry", eps: "EPS Panel System" };
const BAR = ["bg-ink", "bg-stone", "bg-terra", "bg-hair"];
const STEPS = ["1. Type", "2. Scale", "3. Tech", "4. Summary"];

function Estimator() {
  const [type, setType] = useState<ProjectType>("residential");
  const [area, setArea] = useState(240);
  const [storeys, setStoreys] = useState(1);
  const [method, setMethod] = useState<Method>("eps");
  const [reached, setReached] = useState(0);
  const [inView, setInView] = useState(0);
  const refs = [useRef<HTMLElement>(null), useRef<HTMLElement>(null), useRef<HTMLElement>(null), useRef<HTMLElement>(null)];

  const lim = AREA_LIMITS[type];
  const applies = methodApplies(type);
  const r = useMemo(() => estimate({ type, area, storeys, method }), [type, area, storeys, method]);
  const fill = ((area - lim.min) / (lim.max - lim.min)) * 100;

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const i = refs.findIndex((x) => x.current === e.target);
        if (i >= 0) { setInView(i); setReached((v) => Math.max(v, i)); }
      }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.forEach((x) => x.current && obs.observe(x.current));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pickType = (t: ProjectType) => {
    setType(t);
    const l = AREA_LIMITS[t];
    setArea((a) => Math.min(l.max, Math.max(l.min, t === "civil" ? Math.max(a, 600) : Math.min(a, 500))));
    setReached((v) => Math.max(v, 1));
  };

  const range = `KES ${formatKes(r.low)} – ${formatKes(r.high)}`;
  const message = [
    "Hello Ledanie, I used your online estimator and would like a detailed BOQ.",
    "",
    `• Project type: ${TYPES.find((t) => t.id === type)?.label}`,
    `• Built area: ${area.toLocaleString()} sqm`,
    applies ? `• Storeys: ${storeys}` : null,
    applies ? `• Method: ${METHOD_LABEL[r.method]}` : null,
    `• Estimated range: ${range}`,
    `• Estimated duration: ${r.months} months`,
    "",
    "Location of site: ",
  ].filter((x) => x !== null).join("\n");

  const scrollTo = (i: number) => refs[i]?.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="container-x pb-24 md:pb-[120px]">
      <div className="mx-auto max-w-[880px]">
        <header className="flex flex-col items-center pt-16 text-center md:pt-24">
          <h1 className="text-[26px] font-medium leading-8 tracking-[-0.02em] md:text-[28px]">Interactive Construction Cost Estimator</h1>
          <ol className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11.5px] tracking-wide text-stone">
            {STEPS.map((s, i) => {
              const current = inView === i;
              const done = i <= reached && !current;
              return (
                <li key={s} className="flex items-center gap-4">
                  <button type="button" onClick={() => scrollTo(i)} className={`flex items-center gap-2 transition-colors ${current ? "text-terra" : done ? "text-ink" : ""}`}>
                    <span className={`h-[7px] w-[7px] rounded-full ${current ? "bg-terra ring-4 ring-terra/20" : done ? "bg-ink" : "border border-stone"}`} />
                    {s}
                  </button>
                  {i < 3 && <span className="hidden h-px w-10 bg-hair sm:block" />}
                </li>
              );
            })}
          </ol>
        </header>

        <section ref={refs[0]} className="mt-14 border-t border-hair pt-8 md:mt-20">
          <p className="text-[12px] text-stone">01 — Project type</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 md:gap-5" role="radiogroup" aria-label="Project type">
            {TYPES.map((t) => {
              const on = type === t.id;
              return (
                <button key={t.id} type="button" role="radio" aria-checked={on} onClick={() => pickType(t.id)}
                  className={`group rounded-[14px] border bg-paper p-2 text-left shadow-raise transition-[box-shadow,transform,border-color] duration-300 ${on ? "border-terra shadow-lift ring-[3px] ring-terra/12" : "border-hair hover:border-ink/30 hover:shadow-lift"}`}>
                  <div className="overflow-hidden rounded-[8px]">
                    <img src={t.img} alt="" loading="lazy" width={1600} height={900} className="h-[112px] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex items-center px-3 py-4">
                    <span className={`text-[14px] ${on ? "font-medium text-ink" : "text-stone"}`}>{t.label}</span>
                    {on && <span className="ml-auto h-2 w-2 rounded-full bg-terra" />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section ref={refs[1]} className="mt-14 border-t border-hair pt-8 md:mt-16">
          <p className="text-[12px] text-stone">02 — Built area</p>
          <div className="mt-8 flex items-baseline justify-center gap-2">
            <output htmlFor="area" className="text-[64px] font-light leading-none tracking-[-0.04em] tabular-nums md:text-[80px]">{area.toLocaleString()}</output>
            <span className="text-[15px] text-stone">SQM</span>
          </div>
          <input id="area" type="range" min={lim.min} max={lim.max} step={lim.step} value={area}
            onChange={(e) => { setArea(Number(e.target.value)); setReached((v) => Math.max(v, 1)); }}
            className="area-range mt-10" style={{ ["--fill" as string]: `${fill}%` }} aria-label="Built area in square metres" />
          <div className="mt-3 flex font-mono text-[11px] text-stone">
            <span>{lim.min}</span><span className="mx-auto hidden text-center sm:block">{lim.hint}</span><span>{lim.max.toLocaleString()}</span>
          </div>
          <p className="mt-2 text-center font-mono text-[11px] text-stone sm:hidden">{lim.hint}</p>

          {applies && (
            <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <p className="text-[13px] text-stone">Number of storeys</p>
              <div className="flex rounded-full border border-hair p-1 sm:ml-auto" role="radiogroup" aria-label="Number of storeys">
                {[1, 2, 3, 4].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={storeys === n} onClick={() => setStoreys(n)}
                    className={`h-9 min-w-[52px] rounded-full px-3 text-[13px] transition-[background-color,color,box-shadow] duration-200 ${storeys === n ? "bg-ink text-lime shadow-btn" : "text-stone hover:text-ink"}`}>
                    {n === 4 ? "4+" : n}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <section ref={refs[2]} className="mt-14 border-t border-hair pt-8 md:mt-16">
          <p className="text-[12px] text-stone">03 — Construction method</p>
          {applies ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5" role="radiogroup" aria-label="Construction method">
              {(["masonry", "eps"] as const).map((m) => {
                const on = method === m;
                return (
                  <button key={m} type="button" role="radio" aria-checked={on} onClick={() => { setMethod(m); setReached((v) => Math.max(v, 2)); }}
                    className={`rounded-[14px] border bg-paper px-6 py-6 text-left shadow-raise transition-[box-shadow,transform,border-color] duration-300 ${on ? "border-terra shadow-lift ring-[3px] ring-terra/12" : "border-hair hover:border-ink/30 hover:shadow-lift"}`}>
                    <div className="flex items-center gap-3">
                      <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${on ? "border-terra" : "border-stone"}`}>
                        {on && <span className="h-2 w-2 rounded-full bg-terra" />}
                      </span>
                      <span className="text-[15px] font-medium">{METHOD_LABEL[m]}</span>
                      {m === "eps" && <span className="ml-auto shrink-0 rounded-full bg-terra px-2.5 py-1 text-[11px] font-medium text-primary-foreground">-35% Build Duration</span>}
                    </div>
                    <p className="mt-3 pl-7 text-[13px] text-stone">{m === "eps" ? "Insulated precast panels, dry assembly" : "Stone and block walling, wet curing"}</p>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-6 rounded-[14px] border border-hair bg-paper px-6 py-6 text-[14px] text-stone shadow-raise">
              Road and civil works use conventional earthworks, sub-base and paving — no wall system to choose.
            </p>
          )}
        </section>

        <section ref={refs[3]} className="mx-auto mt-16 max-w-[600px] rounded-[14px] bg-chalk px-6 py-10 text-center shadow-raise md:mt-20 md:px-10">
          <p className="text-[12px] text-stone">Estimated range</p>
          <p key={range} className="mt-4 animate-in fade-in text-[36px] font-semibold leading-none tracking-[-0.04em] tabular-nums duration-300 md:text-[44px]" aria-live="polite">
            {range}
          </p>
          <p className="mt-5 text-[15px]">Delivery in <span className="font-medium">{r.months} months</span></p>
          <div className="mt-9 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
            {BREAKDOWN[type].map((b, i) => <span key={b.label} className={`${BAR[i]} transition-[flex-grow] duration-500`} style={{ flexGrow: b.pct }} />)}
          </div>
          <div className="mt-3 flex justify-between text-[11px] text-stone">
            {BREAKDOWN[type].map((b) => <span key={b.label}>{b.label} {b.pct}%</span>)}
          </div>
          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" onClick={() => setReached(3)}
            className="mt-10 flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-terra px-6 py-3 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up">
            <WhatsAppGlyph className="h-4 w-4 shrink-0" />
            Send Spec to WhatsApp for Detailed BOQ
          </a>
        </section>
        <div className="mt-8 text-center">
          <Link to="/contact" search={{ topic: "Site consultation" }} className="border-b border-stone pb-0.5 text-[13px] text-stone hover:border-terra hover:text-terra">
            Schedule Free Site Consultation
          </Link>
        </div>
        <p className="mx-auto mt-12 max-w-[600px] text-center text-[11.5px] leading-5 text-stone">
          Ballpark only, based on 2026 Nairobi rates for standard finishes, excluding land, approvals and VAT. Final pricing requires a formal Bill of Quantities (BOQ) prepared from structural drawings and a site visit.
        </p>
      </div>
    </div>
  );
}
