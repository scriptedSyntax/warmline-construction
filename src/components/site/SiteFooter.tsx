import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Briefcase, Calculator, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import { NAV, Wordmark } from "./SiteHeader";
import { PARTNERS } from "./Partners";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-lime shadow-bar-up">
      <div className="container-x flex flex-col gap-8 border-b border-lime/10 py-12 md:flex-row md:items-center md:py-16">
        <div>
          <p className="text-[24px] font-medium leading-8 tracking-[-0.02em] md:text-[30px] md:leading-9">Ready to build with discipline?</p>
          <p className="mt-2 text-[14px] text-lime/60">Get a ballpark cost in 60 seconds, or talk to our team today.</p>
        </div>
        <div className="flex flex-wrap gap-3 md:ml-auto">
          <Link to="/estimator" className="inline-flex h-12 items-center gap-2 rounded-full bg-terra px-6 text-[14px] font-medium text-primary-foreground shadow-btn transition-[background-color,color,box-shadow] duration-200 hover:bg-lime hover:text-ink hover:shadow-btn-up">
            <Calculator className="h-4 w-4" /> Cost Estimator
          </Link>
          <a href={whatsappLink("Hello Ledanie, I'd like to discuss a project.")} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-lime/25 px-6 text-[14px] transition-colors hover:bg-lime hover:text-ink">
            <MessageCircle className="h-4 w-4" /> WhatsApp us
          </a>
        </div>
      </div>

      <div className="container-x grid grid-cols-1 gap-10 py-14 text-[14px] sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <Wordmark />
          <p className="mt-4 max-w-[320px] text-[13px] leading-5 text-lime/60">NCA Class 5 contractor delivering buildings, roads and water works across Kenya since 2013.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {PARTNERS.map((p) => (
              <span key={p.abbr} className="flex h-12 w-[76px] items-center justify-center rounded-[4px] bg-paper p-1.5" title={p.name}>
                <img src={p.logo} alt={`${p.abbr} logo`} loading="lazy" className="h-9 w-auto max-w-full object-contain" />
              </span>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2">
          <p className="text-[12px] uppercase tracking-[0.12em] text-lime/45">Company</p>
          <nav className="mt-4 flex flex-col gap-2.5">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="text-lime/80 hover:text-terra">{n.label}</Link>
            ))}
            <Link to="/estimator" className="text-lime/80 hover:text-terra">Estimator</Link>
            <Link to="/careers" className="inline-flex items-center gap-1.5 text-lime/80 hover:text-terra"><Briefcase className="h-3.5 w-3.5" /> Careers</Link>
          </nav>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[12px] uppercase tracking-[0.12em] text-lime/45">Contact</p>
          <ul className="mt-4 space-y-3">
            <li><a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-2.5 hover:text-terra"><Phone className="h-4 w-4 text-terra" />{SITE.phoneDisplay}</a></li>
            <li><a href={`tel:${SITE.phoneAltTel}`} className="flex items-center gap-2.5 hover:text-terra"><Phone className="h-4 w-4 text-terra" />{SITE.phoneAltDisplay}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 text-lime/80 hover:text-terra"><Mail className="h-4 w-4 text-terra" />{SITE.email}</a></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[12px] uppercase tracking-[0.12em] text-lime/45">Office</p>
          <p className="mt-4 flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terra" /><span>{SITE.addressLine1}<br />{SITE.addressLine2}</span></p>
          <Link to="/careers" className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-lime/80 hover:text-terra">We're hiring <ArrowUpRight className="h-3.5 w-3.5" /></Link>
        </div>
      </div>

      <div className="container-x flex flex-col gap-2 border-t border-lime/10 py-6 text-[12px] text-lime/45 sm:flex-row">
        <p>© {new Date().getFullYear()} Ledanie Construction Ltd. All rights reserved.</p>
        <p className="sm:ml-auto">NCA Class 5 · KeRRA · KURA</p>
      </div>
    </footer>
  );
}
