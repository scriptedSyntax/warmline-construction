import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PROJECTS, SECTORS, type Sector } from "@/data/projects";
import { PageHeader } from "@/components/site/PageHeader";
import { whatsappLink } from "@/lib/site";

const searchSchema = z.object({
  sector: z.enum(["Residential", "Commercial", "Roads & Paving", "Water & Sanitation"]).optional(),
  p: z.string().optional(),
});

export const Route = createFileRoute("/projects")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Works — Projects by Ledanie Construction" },
      { name: "description", content: "Residential, commercial, roads & paving and water & sanitation projects delivered across Kenya." },
      { property: "og:title", content: "Works — Ledanie Construction" },
      { property: "og:description", content: "A filterable portfolio of schools, villas, cabro roads and sewer works." },
    ],
  }),
  component: Projects,
});

function Projects() {
  const { sector, p } = Route.useSearch();
  const navigate = useNavigate({ from: "/projects" });
  const list = sector ? PROJECTS.filter((x) => x.sector === sector) : PROJECTS;
  const active = PROJECTS.find((x) => x.slug === p);

  const setSector = (s?: Sector) => navigate({ search: (prev) => ({ ...prev, sector: s }), replace: true, resetScroll: false });

  return (
    <>
      <PageHeader eyebrow="Works / 03" title="Projects delivered to the drawing" subtitle="Public and private works across building, roads and water infrastructure." />

      <section className="container-x">
        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:justify-center md:px-0" role="tablist" aria-label="Filter by sector">
          {[undefined, ...SECTORS].map((s) => {
            const on = sector === s;
            const count = s ? PROJECTS.filter((x) => x.sector === s).length : PROJECTS.length;
            return (
              <button key={s ?? "all"} type="button" role="tab" aria-selected={on} onClick={() => setSector(s)}
                className={`flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] transition-[background-color,color,box-shadow,border-color] duration-200 ${on ? "bg-ink text-lime shadow-btn" : "border border-hair text-stone shadow-hair hover:border-ink hover:text-ink hover:shadow-raise"}`}>
                {s ?? "All"} <span className={`text-[11px] ${on ? "text-lime/60" : "text-stone/70"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {list.length === 0 ? (
          <div className="mt-14 rounded-[6px] border border-dashed border-hair py-20 text-center">
            <p className="text-[17px] font-medium">No projects in this sector yet</p>
            <button type="button" onClick={() => setSector(undefined)} className="mt-4 border-b border-ink pb-0.5 text-[13px]">Show all works</button>
          </div>
        ) : (
          <div key={sector ?? "all"} className="mt-12 grid animate-in fade-in gap-6 duration-500 md:grid-cols-2 lg:gap-8">
            {list.map((x) => (
              <Link key={x.slug} to="/projects" search={(prev) => ({ ...prev, p: x.slug })} resetScroll={false}
                className="group block rounded-[10px] border border-hair bg-lime p-3 shadow-raise transition-[box-shadow,transform,border-color] duration-300 hover:border-ink/30 hover:shadow-lift md:p-4">
                <div className="overflow-hidden rounded-[4px]">
                  <img src={x.image} alt={x.title} loading="lazy" width={1600} height={1000} className="h-[240px] w-full object-cover object-left transition-transform duration-700 group-hover:scale-[1.03] md:h-[320px]" />
                </div>
                <div className="px-2 pb-2 pt-5">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-hair px-2.5 py-0.5 text-[11px] text-stone">{x.sector}</span>
                    <span className="text-[12px] text-stone">{x.year}</span>
                  </div>
                  <p className="mt-3 text-[20px] font-medium tracking-[-0.02em] transition-colors group-hover:text-terra md:text-[22px]">{x.title}</p>
                  <p className="mt-1 text-[13px] text-stone">{x.category} · {x.location} · {x.size}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
      <div className="pb-24 md:pb-[140px]" />

      <Dialog open={!!active} onOpenChange={(o) => !o && navigate({ search: (prev) => ({ ...prev, p: undefined }), replace: true, resetScroll: false })}>
        <DialogContent className="max-h-[92vh] max-w-[920px] gap-0 overflow-y-auto rounded-[10px] border-hair bg-lime p-0 shadow-float">
          {active && (
            <>
              <img src={active.image} alt={active.title} width={1600} height={1000} className="h-[220px] w-full rounded-t-[10px] object-cover object-left md:h-[340px]" />
              <div className="grid gap-10 p-6 md:grid-cols-12 md:p-10">
                <div className="md:col-span-7">
                  <p className="eyebrow">{active.sector} · {active.category}</p>
                  <DialogTitle className="mt-3 text-[26px] font-medium leading-8 tracking-[-0.025em] md:text-[30px]">{active.title}</DialogTitle>
                  <DialogDescription className="mt-4 text-[15px] leading-6 text-stone">{active.summary}</DialogDescription>
                  <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">Scope of works</p>
                  <ul className="mt-3 border-t border-hair text-[14px]">
                    {active.scope.map((s) => (
                      <li key={s} className="flex items-center gap-3 border-b border-hair py-3"><span className="h-1 w-1 shrink-0 rounded-full bg-terra" />{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-5">
                  <dl className="rounded-[6px] bg-chalk p-6 text-[14px] shadow-raise">
                    {[{ label: "Client", value: active.client }, { label: "Location", value: active.location }, { label: "Size", value: active.size }, { label: "Year", value: active.year }, ...active.specs].map((s) => (
                      <div key={s.label} className="flex gap-4 border-b border-hair py-3 last:border-0">
                        <dt className="w-24 shrink-0 text-stone">{s.label}</dt><dd className="min-w-0">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={whatsappLink(`Hello Ledanie, I saw the "${active.title}" project and would like something similar.`)} target="_blank" rel="noreferrer"
                    className="mt-6 flex h-12 items-center justify-center rounded-full bg-terra text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,box-shadow] duration-200 hover:bg-ink hover:shadow-btn-up">
                    Discuss a similar project
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
