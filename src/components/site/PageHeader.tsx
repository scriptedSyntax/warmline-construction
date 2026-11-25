import type { ReactNode } from "react";

/** Kit shell header: centered title with a quiet subtitle row. */
export function PageHeader({ title, subtitle, eyebrow }: { title: string; subtitle?: ReactNode; eyebrow?: string }) {
  return (
    <header className="container-x flex flex-col items-center pb-14 pt-16 text-center md:pb-20 md:pt-24">
      {eyebrow && <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">{eyebrow}</p>}
      <h1 className="max-w-[820px] text-[30px] font-medium leading-[36px] tracking-[-0.03em] md:text-[44px] md:leading-[50px]">{title}</h1>
      {subtitle && <div className="mt-6 max-w-[620px] text-[15px] leading-6 text-stone">{subtitle}</div>}
    </header>
  );
}

export function CtaBanner({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="container-x pb-24 md:pb-[120px]">
      <div className="flex flex-col items-start gap-8 rounded-[6px] bg-sand px-8 py-12 shadow-raise md:flex-row md:items-center md:px-14 md:py-[56px]">
        <p className="max-w-[560px] text-[22px] font-medium leading-[28px] tracking-[-0.02em] md:text-[24px]">{title}</p>
        <div className="md:ml-auto">{children}</div>
      </div>
    </section>
  );
}
