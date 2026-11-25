import { Link } from "@tanstack/react-router";
import { SITE, whatsappLink } from "@/lib/site";
import { NAV, Wordmark } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-hair bg-chalk">
      <div className="container-x grid grid-cols-1 gap-10 py-16 text-[14px] sm:grid-cols-2 md:py-[88px] lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <Wordmark />
          <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-stone">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="hover:text-ink">{n.label}</Link>
            ))}
            <Link to="/estimator" className="hover:text-ink">Estimator</Link>
          </nav>
          <p className="mt-10 text-[12px] text-stone">© 2025 Ledanie Construction Ltd.</p>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[12px] text-stone">Phone</p>
          <p className="mt-2.5"><a href={`tel:${SITE.phoneTel}`} className="hover:text-terra">{SITE.phoneDisplay}</a></p>
          <p className="mt-1"><a href={`tel:${SITE.phoneAltTel}`} className="hover:text-terra">{SITE.phoneAltDisplay}</a></p>
          <p className="mt-1"><a href={`mailto:${SITE.email}`} className="text-stone hover:text-terra">{SITE.email}</a></p>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[12px] text-stone">Office</p>
          <p className="mt-2.5">{SITE.addressLine1}<br />{SITE.addressLine2}</p>
        </div>
        <div className="lg:col-span-2">
          <a
            href={whatsappLink("Hello Ledanie, I'd like to discuss a project.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center rounded-full border border-ink px-[18px] text-[13px] shadow-hair transition-[background-color,color,box-shadow] duration-200 hover:bg-ink hover:text-lime hover:shadow-raise"
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </footer>
  );
}
