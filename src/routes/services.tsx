import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck, Compass, PaintRoller, Ruler, Sprout, Sun } from "lucide-react";
import stairs from "@/assets/concrete-stairs.jpg";
import cabro from "@/assets/cabro-paving.jpg";
import sewer from "@/assets/sewer-works.jpg";
import { CtaBanner, PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Ledanie Construction" },
      { name: "description", content: "Building works, road and cabro paving, water and sanitation infrastructure, plus supervision, finishes, surveys, design and solar." },
      { property: "og:title", content: "Services — Ledanie Construction" },
      { property: "og:description", content: "Core capabilities and specialised services from an NCA Class 5 contractor." },
    ],
  }),
  component: Services,
});

const CORE = [
  { n: "01", title: "Building Works", img: stairs, text: "Institutional, residential and commercial structures delivered to tender drawings — from foundations and frames to roofing and handover.", items: ["Schools, halls & institutional blocks", "Residential & mixed-use frames", "EPS panel & beam-and-block systems", "Renovation, extension & fit-out"] },
  { n: "02", title: "Road & Cabro Paving", img: cabro, text: "Access and estate roads, parking and walkways built on properly engineered sub-bases to KeRRA and KURA specification.", items: ["Earthworks & sub-base", "Interlocking cabro paving", "Kerbs, channels & culverts", "Storm-water drainage"] },
  { n: "03", title: "Water & Sanitation Infrastructure", img: sewer, text: "Sewer lines, water supply and storage works for counties, water boards and private developments.", items: ["Trunk & reticulation sewers", "Precast manholes & chambers", "Elevated tanks & rising mains", "Septic & treatment systems"] },
];

const SPECIAL = [
  { icon: ClipboardCheck, title: "Project Supervision", text: "Independent site supervision, quality checks and progress reporting for owners and financiers." },
  { icon: PaintRoller, title: "Interior Finishes", text: "Gypsum ceilings, tiling, joinery, painting and fit-out to a clean, durable standard." },
  { icon: Sprout, title: "Landscaping", text: "Soft and hard landscaping, cabro driveways, walkways and boundary works." },
  { icon: Compass, title: "Engineering Surveys", text: "Topographical, setting-out and condition surveys to inform design and BOQs." },
  { icon: Ruler, title: "Design & Drawings", text: "Architectural and structural drawings prepared for county approval." },
  { icon: Sun, title: "Solar", text: "Grid-tie and off-grid solar PV, solar water heating and street lighting." },
];

function Services() {
  return (
    <>
      <PageHeader eyebrow="Services / 01" title="Core capabilities & specialised services" subtitle="One licensed team from survey and drawings to structure, infrastructure and finishes." />
      <section className="container-x border-t border-hair">
        {CORE.map((c, i) => (
          <article key={c.n} className="grid gap-8 border-b border-hair py-14 md:grid-cols-12 md:gap-6 md:py-20">
            <div className={`md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}>
              <div className="overflow-hidden rounded-[6px] shadow-raise">
                <img src={c.img} alt={c.title} loading="lazy" width={1600} height={1000} className="h-[240px] w-full object-cover object-left transition-transform duration-700 hover:scale-[1.03] md:h-[360px]" />
              </div>
            </div>
            <div className={`flex flex-col justify-center md:col-span-5 ${i % 2 ? "md:order-1" : "md:col-start-8"}`}>
              <p className="font-mono text-[11px] text-stone">{c.n}</p>
              <h2 className="mt-4 text-[28px] font-medium leading-8 tracking-[-0.025em] md:text-[34px] md:leading-[38px]">{c.title}</h2>
              <p className="mt-5 text-[15px] leading-6 text-stone">{c.text}</p>
              <ul className="mt-8 border-t border-hair text-[14px]">
                {c.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 border-b border-hair py-3">
                    <span className="h-1 w-1 rounded-full bg-terra" />{it}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="container-x py-24 md:py-[140px]">
        <div className="mb-12 flex flex-col gap-3 md:mb-16 md:flex-row md:items-end">
          <h2 className="text-[28px] font-medium tracking-[-0.025em] md:text-[34px]">Specialised services</h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone md:ml-auto">06 disciplines</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SPECIAL.map((s) => (
            <div key={s.title} className="group rounded-[6px] border border-hair bg-chalk p-8 shadow-raise transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-lift">
              <s.icon className="h-5 w-5 text-terra" strokeWidth={1.4} />
              <h3 className="mt-10 text-[19px] font-medium tracking-[-0.015em]">{s.title}</h3>
              <p className="mt-3 text-[14px] leading-[22px] text-stone">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner title="Have drawings or a site in mind? Get a ballpark figure first.">
        <div className="flex flex-wrap items-center gap-6">
          <Link to="/estimator" className="inline-flex h-12 items-center gap-3 rounded-full bg-terra px-7 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up">Launch Cost Estimator <span aria-hidden="true">→</span></Link>
          <Link to="/contact" className="border-b border-ink pb-0.5 text-[14px] hover:text-terra">Talk to us</Link>
        </div>
      </CtaBanner>
    </>
  );
}
