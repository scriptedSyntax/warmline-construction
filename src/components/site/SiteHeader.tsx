import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import { BrandLogo } from "./BrandLogo";

export const NAV = [
  { to: "/services", label: "Services" },
  { to: "/concepts", label: "Concepts" },
  { to: "/projects", label: "Works" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-semibold ${className}`}>
      <BrandLogo className="h-9 w-9 md:h-10 md:w-10" />
      <span className="text-[16px] leading-5 md:text-[19px]">Ledanie Construction<span className="text-terra">.</span></span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div className="hidden border-b border-hair md:block">
        <div className="container-x flex h-[44px] items-center gap-10 text-[12px] text-stone">
          <span className="flex items-center gap-2 font-medium text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-terra" />
            NCA Class 5 Certified
          </span>
          <a href={`tel:${SITE.phoneTel}`} className="hover:text-ink">{SITE.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="hover:text-terra">WhatsApp</a>
          <span className="ml-auto">Riverline Estate, Bypass · Nairobi</span>
        </div>
      </div>
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-b border-ink bg-ink/95 text-lime shadow-bar-up backdrop-blur-md" : "border-b border-ink bg-ink text-lime shadow-bar"
        }`}
      >
        <div className={`container-x flex items-center transition-[height] duration-300 ${scrolled ? "h-[72px]" : "h-[72px] md:h-[96px]"}`}>
          <Link to="/" aria-label="Ledanie Construction home" onClick={() => setOpen(false)}>
            <Wordmark className="text-[18px] md:text-[20px]" />
          </Link>
          <nav className="ml-auto hidden gap-10 text-[13px] lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="relative py-1 text-lime/65 transition-colors hover:text-lime"
                activeProps={{ className: "!text-lime after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-terra" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/estimator"
            className="ml-auto hidden h-[38px] items-center rounded-full bg-terra px-5 text-[13px] font-medium text-primary-foreground shadow-btn transition-[background-color,color,box-shadow] duration-200 hover:bg-lime hover:text-ink hover:shadow-btn-up sm:flex lg:ml-14"
            activeProps={{ className: "!bg-lime !text-ink" }}
          >
            Cost Estimator
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-lime/25 sm:ml-4 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 top-[72px] z-30 bg-lime transition-[opacity,transform] duration-300 lg:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="container-x flex flex-col pt-6" aria-label="Mobile">
          {[{ to: "/", label: "Home" } as const, ...NAV].map((n, i) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="flex items-center border-b border-hair py-5 text-[26px] font-medium tracking-[-0.02em] text-stone"
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "!text-ink" }}
            >
              <span className="w-12 text-[12px] text-stone">{String(i + 1).padStart(2, "0")}</span>
              {n.label}
            </Link>
          ))}
          <Link
            to="/estimator"
            onClick={() => setOpen(false)}
            className="mt-10 flex h-[52px] items-center justify-center rounded-full bg-terra text-[15px] font-medium text-primary-foreground shadow-btn"
          >
            Cost Estimator
          </Link>
          <p className="mt-8 text-[13px] text-stone">
            {SITE.phoneDisplay} · {SITE.email}
          </p>
        </nav>
      </div>
    </>
  );
}
