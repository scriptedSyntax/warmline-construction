import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, BadgeCheck, FileText, Send, X } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "./BrandLogo";

const WA_KEY = "ledanie-wa-prompt-seen";
const OFFER_KEY = "ledanie-offer-seen";

export function WhatsAppGlyph({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.62l6.02-1.58a11.33 11.33 0 0 0 5.44 1.39h.01c6.26 0 11.36-5.1 11.36-11.37 0-3.03-1.18-5.89-3.33-8.04" />
    </svg>
  );
}

const QUICK = [
  "I'd like a free quotation for my project.",
  "Do you build with EPS panels?",
  "Can you quote cabro paving for my compound?",
];

export function FloatingActions() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [showTop, setShowTop] = useState(false);
  const [waOpen, setWaOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [hint, setHint] = useState(false);
  const [msg, setMsg] = useState("");
  // "Hey, I'm here" nudge after 4s, then every 45s while the chat is closed.
  useEffect(() => {
    if (waOpen) { setHint(false); return; }
    let hide: number | undefined;
    const show = () => { setHint(true); window.clearTimeout(hide); hide = window.setTimeout(() => setHint(false), 6000); };
    const first = window.setTimeout(show, sessionStorage.getItem(WA_KEY) ? 45000 : 4000);
    const every = window.setInterval(show, 45000);
    sessionStorage.setItem(WA_KEY, "1");
    return () => { window.clearTimeout(first); window.clearInterval(every); window.clearTimeout(hide); };
  }, [waOpen]);

  const sendWa = (text: string) => {
    const t = text.trim();
    if (!t) return;
    window.open(whatsappLink(t), "_blank", "noopener,noreferrer");
    setMsg("");
    setWaOpen(false);
  };

  // Estimate offer after 15s or on exit intent, once per visit, never on the estimator itself.
  useEffect(() => {
    if (pathname === "/estimator" || sessionStorage.getItem(OFFER_KEY)) return;
    const open = () => {
      if (sessionStorage.getItem(OFFER_KEY)) return;
      sessionStorage.setItem(OFFER_KEY, "1");
      setWaOpen(false);
      setOfferOpen(true);
    };
    const t = window.setTimeout(open, 15000);
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) open();
    };
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [pathname]);

  useEffect(() => {
    if (!offerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOfferOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [offerOpen]);

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
        {waOpen && (
          <div role="dialog" aria-label="Chat with Ledanie on WhatsApp"
            className="flex w-[min(340px,calc(100vw-40px))] animate-in fade-in slide-in-from-bottom-3 flex-col overflow-hidden rounded-[12px] border border-hair bg-lime shadow-float duration-300">
            <div className="flex items-center gap-3 bg-ink px-4 py-3.5 text-lime">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-whatsapp text-paper"><WhatsAppGlyph className="h-5 w-5" /></span>
              <div><p className="text-[14px] font-medium">Ledanie Construction</p><p className="flex items-center gap-1.5 text-[11px] text-lime/70"><span className="h-1.5 w-1.5 rounded-full bg-whatsapp" /> Online · replies within the hour</p></div>
              <button type="button" onClick={() => setWaOpen(false)} className="ml-auto grid h-8 w-8 place-items-center rounded-full text-lime/70 hover:text-lime" aria-label="Close chat"><X className="h-4 w-4" /></button>
            </div>
            <div className="space-y-2 bg-chalk p-4">
              <p className="max-w-[85%] rounded-[8px] rounded-tl-[2px] bg-paper px-3.5 py-2.5 text-[13px] leading-5">Hello 👋 Let's talk about your build. Get a free quotation — send us your project details on WhatsApp.</p>
              <div className="flex flex-col items-end gap-1.5 pt-1">
                {QUICK.map((q) => (
                  <button key={q} type="button" onClick={() => sendWa(q)} className="rounded-full border border-hair bg-lime px-3 py-1.5 text-right text-[12px] shadow-hair transition-[border-color,color,box-shadow] duration-200 hover:border-terra hover:text-terra hover:shadow-raise">{q}</button>
                ))}
              </div>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); sendWa(msg); }} className="flex items-center gap-2 border-t border-hair p-2.5">
              <input value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={500} placeholder="Type a message…" aria-label="Message" autoFocus
                className="h-10 min-w-0 flex-1 rounded-full bg-paper px-4 text-[13px] outline-none focus:ring-1 focus:ring-ink" />
              <button type="submit" disabled={!msg.trim()} className="grid h-10 w-10 place-items-center rounded-full bg-whatsapp text-paper shadow-btn transition-shadow duration-200 hover:shadow-btn-up disabled:opacity-50" aria-label="Send on WhatsApp"><Send className="h-4 w-4" /></button>
            </form>
          </div>
        )}
        {hint && !waOpen && (
          <button type="button" onClick={() => setWaOpen(true)} className="animate-in fade-in slide-in-from-bottom-2 rounded-[12px] rounded-br-[2px] border border-hair bg-lime px-4 py-2.5 text-[13px] shadow-lift">
            Hey, I'm here 👋 Need help?
          </button>
        )}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`grid h-11 w-11 place-items-center rounded-full border border-hair bg-lime text-ink shadow-raise transition-[transform,opacity,box-shadow,border-color] duration-300 hover:border-ink hover:shadow-lift ${showTop ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
          aria-label="Back to top"
          tabIndex={showTop ? 0 : -1}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setWaOpen((v) => !v)}
          aria-expanded={waOpen}
          className="grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-paper shadow-float transition-[transform,box-shadow] duration-200 hover:scale-105 hover:shadow-lift"
          aria-label="Chat on WhatsApp"
        >
          {waOpen ? <X className="h-6 w-6" /> : <WhatsAppGlyph />}
        </button>
      </div>

      {offerOpen && (
        <div className="fixed inset-0 z-[60] grid place-items-center p-5" role="dialog" aria-modal="true" aria-labelledby="offer-title">
          <button type="button" className="absolute inset-0 animate-in fade-in bg-ink/40 backdrop-blur-[2px]" onClick={() => setOfferOpen(false)} aria-label="Close" />
          <div className="relative w-full max-w-[520px] animate-in fade-in zoom-in-95 overflow-hidden rounded-[8px] border border-hair bg-lime p-7 shadow-float duration-300 md:p-10">
            <button type="button" onClick={() => setOfferOpen(false)} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-stone hover:bg-chalk hover:text-ink" aria-label="Close offer">
              <X className="h-4 w-4" />
            </button>
            <div className="mb-7 flex items-center gap-3"><BrandLogo className="h-11 w-11 text-terra" /><span className="text-sm font-medium">Ledanie Construction</span></div>
            <p className="flex items-center gap-2 text-[12px] font-medium text-terra"><BadgeCheck className="h-4 w-4" /> Free quotation · No obligation</p>
            <h2 id="offer-title" className="mt-4 text-[28px] font-medium leading-[32px] tracking-[-0.025em] md:text-[34px] md:leading-[38px]">
              Your next build starts with a free quotation.
            </h2>
            <p className="mt-4 text-[15px] leading-6 text-stone">Know your ballpark build cost, download your branded estimate, and talk to our team about a detailed quotation.</p>
            <div className="mt-7 flex flex-col gap-3">
              <Button asChild className="h-12 rounded-full"><Link to="/estimator" onClick={() => setOfferOpen(false)}><FileText /> Get my free estimate <ArrowUpRight /></Link></Button>
              <Button asChild variant="outline" className="h-12 rounded-full"><a href={whatsappLink("Hello Ledanie, I'd like a free quotation for my project.")} target="_blank" rel="noreferrer" onClick={() => setOfferOpen(false)}><WhatsAppGlyph className="h-4 w-4" /> Request a quotation on WhatsApp</a></Button>
              <Button type="button" variant="ghost" onClick={() => setOfferOpen(false)} className="text-stone">Maybe later</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
