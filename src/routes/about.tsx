import { createFileRoute, Link } from "@tanstack/react-router";
import glass from "@/assets/eps-glass-grid.jpg";
import { CtaBanner, PageHeader } from "@/components/site/PageHeader";
import { PartnersSection } from "@/components/site/Partners";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ledanie Construction — Since 2013, NCA Class 5" },
      { name: "description", content: "The Ledanie story since 2013: an NCA Class 5 contractor building with structural discipline and modern methods across Kenya." },
      { property: "og:title", content: "About Ledanie Construction" },
      { property: "og:description", content: "Our story, vision, mission and the values we build by." },
    ],
  }),
  component: About,
});

const VALUES = [
  ["Safety First", "Every site runs on toolbox talks, PPE and inspected scaffolding — no exceptions."],
  ["Modern Methods", "EPS panels, beam-and-block slabs and prefabrication where they save time and money."],
  ["Quality Control", "Cube tests, inspections and sign-offs at every stage, recorded and shared."],
  ["Partnership", "Clients, consultants and communities kept informed from mobilisation to handover."],
  ["Reliability", "Programmes we can keep and budgets we can defend."],
  ["Cross-Sector Expertise", "Buildings, roads and water works under one licensed team."],
];

const PRINCIPLES = [
  ["Lead from site", "Directors walk the works weekly; decisions are made where the concrete is poured."],
  ["Build to the drawing", "We raise queries early rather than improvise late."],
  ["Own the outcome", "Defects are fixed fast, without debate, through the liability period."],
  ["Grow local talent", "We train and employ artisans from the communities we build in."],
];

function About() {
  return (
    <>
      <PageHeader eyebrow="About / 04" title="A contractor built on structural discipline" subtitle="Since 2013, Ledanie has delivered public and private works across Kenya." />

      <section className="container-x grid gap-10 border-t border-hair pt-14 md:grid-cols-12 md:gap-6 md:pt-20">
        <p className="eyebrow md:col-span-3">Our story</p>
        <div className="space-y-6 text-[17px] leading-[28px] md:col-span-6">
          <p>Ledanie Construction began in 2013 with a handful of residential projects in Nairobi and a simple rule: build exactly what the drawing says, and finish when we said we would.</p>
          <p className="text-stone">That discipline carried us into schools, institutional halls, cabro roads and sewer lines for county governments, water boards and private developers. Today we are registered with the National Construction Authority at <span className="text-ink">Class 5</span> for building works, and approved by KeRRA and KURA for road works.</p>
          <p className="text-stone">We also lead on modern methods — EPS panel walling and beam-and-block slabs — that make good buildings faster and more affordable for Kenyan families.</p>
        </div>
        <div className="md:col-span-3">
          <div className="rounded-[6px] border border-hair bg-chalk p-6 shadow-raise">
            <p className="flex items-center gap-2 text-[13px] font-medium"><span className="h-1.5 w-1.5 rounded-full bg-terra" />NCA Class 5 Certified</p>
            <p className="mt-3 text-[13px] leading-5 text-stone">Licensed for building and civil works contracts across all 47 counties.</p>
          </div>
        </div>
      </section>

      <section className="container-x py-24 md:py-[140px]">
        <div className="grid overflow-hidden rounded-[6px] bg-sand shadow-raise md:grid-cols-2">
          <img src={glass} alt="Light through a glass grid ceiling" loading="lazy" width={912} height={1200} className="h-[300px] w-full object-cover md:h-full" />
          <div className="space-y-12 p-8 md:p-[72px]">
            <div>
              <p className="eyebrow">Vision</p>
              <p className="mt-4 text-[26px] font-medium leading-8 tracking-[-0.025em]">To be Kenya's most trusted contractor for durable, efficient and affordable infrastructure.</p>
            </div>
            <div>
              <p className="eyebrow">Mission</p>
              <p className="mt-4 text-[15px] leading-6 text-ink/75">To deliver buildings, roads and water works safely, on schedule and to specification — combining proven engineering with modern construction methods.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x">
        <h2 className="text-[28px] font-medium tracking-[-0.025em] md:text-[34px]">Core values</h2>
        <div className="mt-12 grid border-t border-hair sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(([t, d], i) => (
            <div key={t} className="border-b border-hair py-8 pr-8">
              <p className="font-mono text-[11px] text-stone">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-4 text-[19px] font-medium tracking-[-0.015em]">{t}</p>
              <p className="mt-2 text-[14px] leading-[22px] text-stone">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-10 py-24 md:grid-cols-12 md:gap-6 md:py-[140px]">
        <p className="eyebrow md:col-span-3">Leadership principles</p>
        <div className="border-t border-hair md:col-span-9">
          {PRINCIPLES.map(([t, d]) => (
            <div key={t} className="grid gap-2 border-b border-hair py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
              <p className="text-[20px] font-medium tracking-[-0.02em]">{t}</p>
              <p className="text-[14px] leading-[22px] text-stone">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <PartnersSection />

      <CtaBanner title="Let's talk about your next project.">
        <Link to="/contact" className="inline-flex h-12 items-center gap-3 rounded-full bg-terra px-7 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up">Contact us <span aria-hidden="true">→</span></Link>
      </CtaBanner>
    </>
  );
}
