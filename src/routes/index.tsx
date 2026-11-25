import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, Star, CalendarCheck, BadgeCheck, Zap, MapPinned, HardHat, Route as RoadIcon, Droplets } from "lucide-react";
import stairs from "@/assets/concrete-stairs.jpg";
import hero from "@/assets/hero-cantilever.jpg";
import glass from "@/assets/eps-glass-grid.jpg";
import { PROJECTS } from "@/data/projects";
import { CtaBanner } from "@/components/site/PageHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ledanie Construction — Building with structural discipline" },
      { name: "description", content: "NCA Class 5 contractors delivering schools, roads and water works across Kenya, on time and to the drawing." },
      { property: "og:title", content: "Ledanie Construction — Building with structural discipline" },
      { property: "og:description", content: "NCA Class 5 contractors delivering schools, roads and water works across Kenya." },
    ],
  }),
  component: Home,
});

const SERVICES = [
  { n: "01", icon: HardHat, title: "Building Works", items: ["Schools, halls and institutional blocks to tender spec.", "Residential and mixed-use structural frames.", "Renovation, extension and fit-out."] },
  { n: "02", icon: RoadIcon, title: "Road & Cabro Infrastructure", items: ["Access roads, estate roads and parking to KeRRA and KURA standards.", "Interlocking cabro paving, kerbs and channels.", "Culverts, drainage and storm-water works."] },
  { n: "03", icon: Droplets, title: "Water & Sanitation", items: ["Trunk and reticulation sewer lines.", "Elevated tanks, boreholes and water supply networks.", "Septic systems, treatment and ablution blocks."] },
];

const STATS = [
  { icon: CalendarCheck, v: "10+", l: "Yrs field leadership" },
  { icon: BadgeCheck, v: "Class 5", l: "NCA licensed" },
  { icon: Zap, v: "30–50%", l: "EPS speed advantage" },
  { icon: MapPinned, v: "47", l: "Counties · public & private delivery" },
];

const EPS_COPY = {
  eps: "Factory-cut insulated panels raise walls in days and keep interiors up to 6°C cooler through Nairobi afternoons.",
  bb: "Precast beams with hollow infill blocks form suspended floors with less formwork, less steel and no long propping delays.",
};

function Arrow({ open }: { open?: boolean }) {
  return (
    <svg className={`shrink-0 text-terra transition-transform duration-300 ${open ? "rotate-90" : ""}`} width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M3 11h16M13 5l6 6-6 6" />
    </svg>
  );
}

function Home() {
  const [openSvc, setOpenSvc] = useState(0);
  const [sys, setSys] = useState<"eps" | "bb">("eps");
  const featured = PROJECTS[0]!;
  const more = [PROJECTS[1]!, PROJECTS[2]!];

  return (
    <>
      <section className="container-x grid grid-cols-12 gap-6 pb-14 pt-16 md:pb-[72px] md:pt-[120px]">
        <div className="col-span-12 lg:col-span-7">
        <h1 className="text-[44px] font-medium leading-[46px] tracking-[-0.035em] md:text-[60px] md:leading-[62px] xl:text-[68px] xl:leading-[70px]">
          Building with structural discipline &amp; modern engineering.
        </h1>
        <div className="mt-6 max-w-[460px] md:mt-10">
          <p className="text-[17px] leading-[27px] text-stone">
            Licensed contractors delivering schools, roads and water works across Kenya, on time and to the drawing.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-9 md:mt-11">
            <Link to="/estimator" className="flex h-12 items-center rounded-full bg-terra px-[26px] text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow,transform] duration-200 hover:bg-ink hover:shadow-btn-up">
              Estimate Your Build
            </Link>
            <Link to="/projects" className="border-b border-ink pb-0.5 text-[14px] transition-colors hover:border-terra hover:text-terra">
              Explore Projects
            </Link>
          </div>
        </div>
        </div>
        <div className="relative col-span-12 mt-10 lg:col-span-5 lg:mt-0">
          <img src={stairs} alt="Concrete stairway with crisp shadows" width={900} height={1100} className="h-[340px] w-full rounded-[10px] object-cover shadow-raise md:h-[460px]" />
          <div className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-[10px] border border-hair bg-lime p-4 shadow-float md:-left-8">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-terra text-primary-foreground shadow-btn"><Building2 className="h-5 w-5" /></span>
            <div><p className="text-[15px] font-medium">120+ structures</p><p className="text-[12px] text-stone">delivered to drawing</p></div>
          </div>
          <div className="absolute -top-4 right-4 flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12px] text-lime shadow-raise">
            <Star className="h-3.5 w-3.5 fill-terra text-terra" /> NCA Class 5
          </div>
        </div>
      </section>

      <section className="container-x relative">
        <img src={hero} alt="White cantilevered concrete roof against a pale sky" width={1600} height={912} className="h-[280px] w-full rounded-[6px] object-cover md:h-[420px]" />
        <div className="relative -mt-12 grid grid-cols-2 gap-3 px-3 md:-mt-[90px] md:gap-6 md:px-12 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="rounded-[6px] border border-hair bg-chalk p-5 shadow-raise transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift md:p-9">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-lime text-terra md:mb-6"><s.icon className="h-5 w-5" strokeWidth={1.6} /></span>
              <p className="text-[30px] font-medium leading-none tracking-[-0.04em] md:text-[44px] xl:text-[52px]">{s.v}</p>
              <p className="mt-3 text-[12px] text-stone md:mt-[18px] md:text-[13px]">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid grid-cols-12 gap-6 py-24 md:py-[160px]">
        <p className="eyebrow col-span-12 lg:col-span-3 lg:pt-[46px]">Services</p>
        <div className="col-span-12 border-t border-hair lg:col-span-9">
          {SERVICES.map((s, i) => {
            const open = openSvc === i;
            return (
              <div key={s.n} className="border-b border-hair">
                <button type="button" onClick={() => setOpenSvc(open ? -1 : i)} aria-expanded={open} className="group flex w-full items-center py-8 text-left md:py-10">
                  <span className="mr-4 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-hair text-terra md:mr-5"><s.icon className="h-[18px] w-[18px]" strokeWidth={1.6} /></span>
                  <span className="min-w-0 pr-4 text-[22px] font-medium tracking-[-0.02em] transition-colors group-hover:text-terra md:text-[28px]">{s.title}</span>
                  <span className="ml-auto"><Arrow open={open} /></span>
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <div className="grid gap-4 pb-10 text-[14px] leading-[22px] text-stone md:ml-[60px] md:grid-cols-3 pl-14 md:gap-10 md:pl-0">
                      {s.items.map((it) => <p key={it}>{it}</p>)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <Link to="/services" className="mt-8 inline-block border-b border-ink pb-0.5 text-[13px] hover:border-terra hover:text-terra">All services</Link>
        </div>
      </section>

      <section className="container-x">
        <div className="grid overflow-hidden rounded-[6px] bg-sand shadow-raise md:grid-cols-2">
          <div className="flex flex-col justify-center p-8 md:p-[72px]">
            <p className="eyebrow">Modern Tech</p>
            <h2 className="mt-5 text-[32px] font-medium leading-9 tracking-[-0.03em] md:text-[40px] md:leading-[44px]">EPS panel prefabrication.</h2>
            <p key={sys} className="mt-6 max-w-[380px] animate-in fade-in text-[15px] leading-6 text-ink/70 duration-500">{EPS_COPY[sys]}</p>
            <div className="mt-9 flex gap-2 text-[13px]" role="tablist">
              {([["eps", "EPS Panels"], ["bb", "Beams & Blocks"]] as const).map(([k, l]) => (
                <button key={k} type="button" role="tab" aria-selected={sys === k} onClick={() => setSys(k)}
                  className={`flex h-8 items-center rounded-full px-4 transition-colors ${sys === k ? "bg-ink text-lime" : "border border-ink/25 hover:border-ink"}`}>
                  {l}
                </button>
              ))}
            </div>
            <Link to="/concepts" className="mt-10 self-start border-b border-ink pb-0.5 text-[13px] hover:border-terra hover:text-terra">Compare the systems</Link>
          </div>
          <img src={glass} alt="Glass grid ceiling casting shadows on a white wall" loading="lazy" width={912} height={1200} className="h-[320px] w-full object-cover md:h-[480px]" />
        </div>
      </section>

      <section className="container-x py-24 md:py-[160px]">
        <Link to="/projects" search={{ p: featured.slug }} className="group relative block rounded-[10px] border border-hair bg-lime p-3 shadow-raise transition-[box-shadow,transform] duration-300 hover:shadow-lift md:p-4">
          <div className="overflow-hidden rounded-[4px]">
            <img src={featured.image} alt={featured.title} loading="lazy" width={1600} height={912} className="h-[380px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] md:h-[540px]" />
          </div>
          <div className="pointer-events-none absolute inset-3 rounded-[4px] bg-gradient-to-t from-ink/60 via-ink/0 to-transparent md:inset-4" />
          <div className="absolute bottom-9 left-8 right-8 text-paper md:bottom-[52px] md:left-14">
            <p className="text-[12px] uppercase tracking-[0.16em] text-paper/75">Featured Project</p>
            <p className="mt-2.5 text-[26px] font-medium tracking-[-0.02em] md:text-[34px]">{featured.title}</p>
            <p className="mt-1.5 text-[13px] text-paper/80">Institutional · 840 m² · 2024</p>
          </div>
        </Link>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {more.map((p) => (
            <Link key={p.slug} to="/projects" search={{ p: p.slug }} className="group block rounded-[10px] border border-hair bg-lime p-3 shadow-raise transition-[box-shadow,transform,border-color] duration-300 hover:border-ink/30 hover:shadow-lift md:p-4">
              <div className="overflow-hidden rounded-[4px]">
                <img src={p.image} alt={p.title} loading="lazy" width={1600} height={1008} className="h-[220px] w-full object-cover object-left transition-transform duration-700 group-hover:scale-[1.03] md:h-[280px]" />
              </div>
              <div className="flex items-end px-2 pb-2 pt-5">
                <div className="min-w-0">
                  <p className="eyebrow">{p.category}</p>
                  <p className="mt-2 text-[20px] font-medium tracking-[-0.02em]">{p.title}</p>
                  <p className="mt-1 text-[13px] text-stone">{p.location} · {p.size} · {p.year}</p>
                </div>
                <span className="ml-auto pl-4"><Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-hair">
        <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-center md:gap-16">
          <p className="eyebrow shrink-0">Registered &amp; approved with</p>
          <div className="grid flex-1 grid-cols-3 gap-6 md:gap-10">
            {[["NCA", "National Construction Authority"], ["KeRRA", "Kenya Rural Roads Authority"], ["KURA", "Kenya Urban Roads Authority"]].map(([a, b]) => (
              <div key={a} className="min-w-0">
                <p className="text-[24px] font-semibold tracking-[-0.03em] md:text-[30px]">{a}</p>
                <p className="mt-1 text-[11px] leading-4 text-stone md:text-[12px]">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24 md:pt-[120px]" />
      <CtaBanner title="Planning a build? Get a ballpark cost in 60 seconds.">
        <Link to="/estimator" className="inline-flex h-12 items-center gap-3 rounded-full bg-terra px-7 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up">
          Launch Cost Estimator <span aria-hidden="true">→</span>
        </Link>
      </CtaBanner>
    </>
  );
}
