import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Briefcase, GraduationCap, HardHat, HeartHandshake, Mail, MapPin, ShieldCheck, TrendingUp } from "lucide-react";
import { CtaBanner, PageHeader } from "@/components/site/PageHeader";
import { SITE, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at Ledanie Construction — Build with us" },
      { name: "description", content: "Join Ledanie Construction, an NCA Class 5 contractor in Nairobi. See open roles for engineers, site supervisors, surveyors and artisans." },
      { property: "og:title", content: "Careers at Ledanie Construction" },
      { property: "og:description", content: "Open roles for engineers, supervisors, surveyors and skilled artisans across Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Careers,
});

const PERKS = [
  { icon: ShieldCheck, t: "Safe sites", d: "PPE, toolbox talks and inspected works on every project." },
  { icon: GraduationCap, t: "Training", d: "Hands-on learning in EPS panels and modern building methods." },
  { icon: TrendingUp, t: "Growth", d: "Clear paths from artisan to foreman to site manager." },
  { icon: HeartHandshake, t: "Local hiring", d: "We employ from the communities we build in." },
];

const ROLES = [
  { title: "Site Engineer (Civil)", type: "Full-time", loc: "Nairobi & sites", d: "Run daily site works, quality checks and progress reports. BSc Civil Engineering, 3+ years." },
  { title: "Quantity Surveyor", type: "Full-time", loc: "Nairobi office", d: "Prepare BOQs, valuations and cost reports for building and road works." },
  { title: "Site Foreman", type: "Contract", loc: "Countrywide", d: "Lead artisans and labour on site, keep the programme and safety on track." },
  { title: "Skilled Artisans", type: "Per project", loc: "Countrywide", d: "Masons, steel fixers, carpenters, plumbers and electricians." },
  { title: "Engineering Intern", type: "Internship", loc: "Nairobi", d: "Three-month attachment for civil and building students." },
];

function applyText(role: string) {
  return `Hello Ledanie, I'd like to apply for the ${role} role. My name is `;
}

function Careers() {
  return (
    <>
      <PageHeader eyebrow="Careers / 06" title="Build Kenya with us" subtitle="We're always looking for disciplined engineers, supervisors and artisans who take pride in work done right." />

      <section className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PERKS.map(({ icon: Icon, t, d }) => (
          <div key={t} className="rounded-[6px] border border-hair bg-chalk p-6 shadow-raise transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lift">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-paper shadow-hair"><Icon className="h-5 w-5 text-terra" /></span>
            <p className="mt-5 text-[17px] font-medium tracking-[-0.015em]">{t}</p>
            <p className="mt-2 text-[14px] leading-[22px] text-stone">{d}</p>
          </div>
        ))}
      </section>

      <section className="container-x py-24 md:py-[120px]">
        <div className="flex items-end gap-4">
          <h2 className="text-[28px] font-medium tracking-[-0.025em] md:text-[34px]">Open roles</h2>
          <p className="mb-1.5 ml-auto font-mono text-[11px] uppercase tracking-[0.14em] text-stone">{ROLES.length} positions</p>
        </div>
        <div className="mt-10 border-t border-hair">
          {ROLES.map((r) => (
            <div key={r.title} className="grid gap-4 border-b border-hair py-7 md:grid-cols-12 md:items-center md:gap-6">
              <div className="flex items-start gap-4 md:col-span-5">
                <HardHat className="mt-1 h-5 w-5 shrink-0 text-terra" />
                <div>
                  <p className="text-[19px] font-medium tracking-[-0.015em]">{r.title}</p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-stone">
                    <span className="inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" />{r.type}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{r.loc}</span>
                  </p>
                </div>
              </div>
              <p className="text-[14px] leading-[22px] text-stone md:col-span-5">{r.d}</p>
              <div className="md:col-span-2 md:text-right">
                <a href={whatsappLink(applyText(r.title))} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-terra px-5 text-[13px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up">
                  Apply <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner title="Don't see your role? Send us your CV anyway.">
        <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Job application")}`} className="inline-flex h-12 items-center gap-3 rounded-full bg-terra px-7 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up">
          <Mail className="h-4 w-4" /> Email your CV
        </a>
      </CtaBanner>
    </>
  );
}
