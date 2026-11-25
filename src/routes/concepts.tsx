import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/concepts")({
  head: () => ({
    meta: [
      { title: "Affordable Construction Concepts — EPS & Beams and Blocks | Ledanie" },
      { name: "description", content: "Engineered efficiency through prefabricated EPS panels and beam-and-block systems: faster, cooler, less waste." },
      { property: "og:title", content: "Affordable Construction Concepts — Ledanie" },
      { property: "og:description", content: "Compare EPS wall panels and beam-and-block slabs against conventional masonry." },
    ],
  }),
  component: Concepts,
});

const PILLARS = [
  { n: "01", v: "−22%", l: "Cost & Material Efficiency" },
  { n: "02", v: "R-28", l: "Superior Thermal Insulation" },
  { n: "03", v: "30–50%", l: "Faster Delivery Cycle" },
];

const MATRIX = {
  eps: {
    a: "EPS Wall Panels",
    b: "Conventional Masonry",
    rows: [
      ["Build Time", "6 weeks", "11 weeks"],
      ["Material Waste", "3%", "12–15%"],
      ["Thermal R-value", "R-28", "R-9"],
      ["Structural Weight", "38 kg/m²", "220 kg/m²"],
      ["Ideal Use Cases", "Homes, extensions, upper storeys", "Load-bearing basements"],
    ],
  },
  bb: {
    a: "Beams & Blocks System",
    b: "Conventional RC Slab",
    rows: [
      ["Build Time", "3 weeks", "5 weeks"],
      ["Material Waste", "4%", "10–12%"],
      ["Thermal R-value", "R-6", "R-2"],
      ["Structural Weight", "260 kg/m²", "360 kg/m²"],
      ["Ideal Use Cases", "Suspended floors, flat roofs", "Heavy transfer slabs"],
    ],
  },
} as const;

function Concepts() {
  const [sys, setSys] = useState<"eps" | "bb">("eps");
  const m = MATRIX[sys];
  return (
    <>
      <section className="container-x pt-16 md:pt-24">
        <div className="flex flex-col gap-6 border-b border-hair pb-10 md:flex-row md:items-end md:pb-11">
          <div>
            <h1 className="text-[30px] font-medium leading-9 tracking-[-0.03em] md:text-[30px]">Affordable Construction Concepts</h1>
            <p className="mt-4 text-[15px] text-stone">Engineered efficiency through prefabricated EPS panels and beam-and-block systems</p>
          </div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-stone md:ml-auto">SYSTEMS / 02</p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3 md:gap-6">
          {PILLARS.map((p) => (
            <div key={p.n} className="rounded-[6px] bg-chalk p-8 shadow-raise transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift">
              <p className="font-mono text-[11px] text-stone">{p.n}</p>
              <p className="mt-12 text-[44px] font-medium leading-none tracking-[-0.04em]">{p.v}</p>
              <p className="mt-4 text-[17px] font-medium tracking-[-0.01em]">{p.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pt-20 md:pt-28">
        <div className="mx-auto flex w-full max-w-[440px] rounded-full border border-hair p-1" role="tablist" aria-label="Choose system">
          {([["eps", "EPS Wall Panels"], ["bb", "Beams & Blocks System"]] as const).map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={sys === k} onClick={() => setSys(k)}
              className={`h-[38px] flex-1 rounded-full text-[12px] font-medium transition-[background-color,color,box-shadow] duration-300 sm:text-[13px] ${sys === k ? "bg-ink text-lime shadow-btn" : "text-stone hover:text-ink"}`}>
              {l}
            </button>
          ))}
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-ink font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
                <th className="w-[26%] py-4 font-normal">Metric</th>
                <th className="w-[37%] py-4 font-normal">{m.a}</th>
                <th className="py-4 font-normal">{m.b}</th>
              </tr>
            </thead>
            <tbody key={sys} className="animate-in fade-in duration-500">
              {m.rows.map(([k, a, b]) => (
                <tr key={k} className="border-b border-hair">
                  <td className="py-5 text-stone">{k}</td>
                  <td className={`py-5 ${k === "Ideal Use Cases" ? "" : "text-[17px]"} font-medium`}>{a}</td>
                  <td className="py-5">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[12px] text-stone">Typical values for a 3-bedroom single-storey reference build in Nairobi. Site conditions and design change these figures.</p>
      </section>

      <section className="container-x grid gap-6 py-20 md:grid-cols-2 md:py-28">
        <Figure active={sys === "eps"} fig="FIG. A" scale="SECTION 1:5" caption="EPS sandwich panel cutaway"><PanelSvg /></Figure>
        <Figure active={sys === "bb"} fig="FIG. B" scale="SLAB 1:10" caption="Beams & Blocks floor slab"><SlabSvg /></Figure>
      </section>

      <section className="container-x pb-24 md:pb-[120px]">
        <div className="flex flex-col items-start gap-8 rounded-[6px] bg-sand px-8 py-12 shadow-raise md:flex-row md:items-center md:px-14 md:py-[56px]">
          <p className="text-[22px] font-medium tracking-[-0.02em] md:text-[24px]">Ready to calculate your build savings with EPS?</p>
          <Link to="/estimator" className="inline-flex h-12 items-center gap-3 rounded-full bg-terra px-7 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up md:ml-auto">
            Launch Cost Estimator <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}

function Figure({ fig, scale, caption, active, children }: { fig: string; scale: string; caption: string; active: boolean; children: React.ReactNode }) {
  return (
    <div className={`rounded-[6px] border bg-lime p-8 shadow-raise transition-[border-color,box-shadow] duration-500 ${active ? "border-terra/60 shadow-lift" : "border-hair"}`}>
      <div className="flex font-mono text-[11px] tracking-[0.14em] text-stone">
        <span>{fig}</span><span className="ml-auto">{scale}</span>
      </div>
      <div className="mt-6 flex h-[240px] items-center justify-center">{children}</div>
      <p className="mt-8 text-[17px] font-medium tracking-[-0.01em]">{caption}</p>
    </div>
  );
}

function PanelSvg() {
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full max-w-[400px] text-ink" fill="none" aria-label="EPS panel section">
      <rect x="60" y="10" width="16" height="210" className="fill-chalk-2" stroke="currentColor" />
      <rect x="76" y="10" width="164" height="210" className="fill-chalk" stroke="currentColor" />
      <rect x="240" y="10" width="16" height="210" className="fill-chalk-2" stroke="currentColor" />
      {([[100,40],[170,50],[130,70],[200,95],[110,120],[220,145],[150,165],[190,190],[105,200]] as const).map(([x,y],i)=>(<line key={i} x1={x} y1={y} x2={x+5} y2={y} className="stroke-stone" />))}
      <line x1="68" y1="230" x2="248" y2="230" stroke="currentColor" />
      <line x1="68" y1="226" x2="68" y2="234" stroke="currentColor" /><line x1="248" y1="226" x2="248" y2="234" stroke="currentColor" />
      {[["Fibre-cement skin",58],["EPS core 150 mm",116],["Steel mesh",174]].map(([t,y])=>(
        <g key={t as string}><line x1="270" y1={y as number} x2="315" y2={y as number} className="stroke-stone" /><text x="322" y={(y as number)+4} className="fill-ink text-[11px]">{t}</text></g>
      ))}
    </svg>
  );
}

function SlabSvg() {
  return (
    <svg viewBox="0 0 440 220" className="h-full w-full max-w-[440px] text-ink" fill="none" aria-label="Beams and blocks slab">
      <path d="M36 70V40h46" className="stroke-stone" /><text x="88" y="44" className="fill-ink text-[11px]">Topping screed + mesh</text>
      <rect x="12" y="74" width="420" height="26" className="fill-chalk" stroke="currentColor" />
      <line x1="16" y1="88" x2="428" y2="88" className="stroke-terra" strokeDasharray="4 3" />
      {[36,140,244,348].map((x: number)=>(<path key={x} d={`M${x} 100h20l-4 70h-12z`} className="fill-chalk-2" stroke="currentColor" />))}
      {[60,164,268].map((x: number)=>(<rect key={x} x={x} y="104" width="80" height="62" className="fill-paper" stroke="currentColor" />))}
      <path d="M100 168v32h36" className="stroke-stone" /><text x="140" y="204" className="fill-ink text-[11px]">Hollow infill block</text>
    </svg>
  );
}
