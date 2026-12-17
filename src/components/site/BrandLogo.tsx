/** Temporary architectural monogram until the official logo is supplied. */
export function BrandLogo({ className = "h-10 w-10" }: { className?: string }) {
  return <span className={`inline-grid shrink-0 place-items-center rounded-[4px] border border-current/30 ${className}`} role="img" aria-label="Ledanie logo placeholder"><svg viewBox="0 0 40 40" className="h-full w-full" fill="none" aria-hidden="true"><path d="M11 10v20h19M17 10v14h13" stroke="currentColor" strokeWidth="3"/><path d="M23 10h7v8h-7z" fill="currentColor"/></svg></span>;
}