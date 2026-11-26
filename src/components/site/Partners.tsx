import { BadgeCheck, Building2, Route as RouteIcon, Signpost } from "lucide-react";
import nca from "@/assets/nca.png";
import kerra from "@/assets/kerra.png";
import kura from "@/assets/kura.png";

export const PARTNERS = [
  { logo: nca, abbr: "NCA", name: "National Construction Authority", role: "Class 5 registered building & civil works contractor", icon: Building2 },
  { logo: kerra, abbr: "KeRRA", name: "Kenya Rural Roads Authority", role: "Approved for rural access roads & drainage", icon: Signpost },
  { logo: kura, abbr: "KURA", name: "Kenya Urban Roads Authority", role: "Approved for urban roads & cabro paving", icon: RouteIcon },
] as const;

export function PartnersSection() {
  return (
    <section className="container-x pb-24 md:pb-[140px]">
      <div className="grid gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-3">
          <p className="eyebrow">Partners & accreditation</p>
          <p className="mt-4 text-[14px] leading-[22px] text-stone">The authorities that license and approve our work.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 md:col-span-9">
          {PARTNERS.map(({ logo, abbr, name, role, icon: Icon }) => (
            <div key={abbr} className="group flex flex-col rounded-[6px] border border-hair bg-chalk p-6 shadow-raise transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lift">
              <div className="flex h-[120px] items-center justify-center overflow-hidden rounded-[4px] bg-paper p-4 shadow-hair">
                <img src={logo} alt={`${name} logo`} loading="lazy" className="h-[88px] w-auto max-w-full object-contain" />
              </div>
              <div className="mt-5 flex items-center gap-2">
                <Icon className="h-4 w-4 text-terra" aria-hidden="true" />
                <p className="text-[15px] font-medium">{abbr}</p>
                <BadgeCheck className="ml-auto h-4 w-4 text-stone" aria-label="Verified" />
              </div>
              <p className="mt-1 text-[13px] text-ink/80">{name}</p>
              <p className="mt-2 text-[13px] leading-5 text-stone">{role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
