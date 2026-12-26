import type { ReactNode } from "react";

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="px-6 pt-16 pb-14 sm:px-10 md:pt-24 md:pb-20">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-4xl text-5xl leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-7xl">{title}</h1>
        <div className="mt-6 max-w-2xl space-y-8 text-lg text-foreground/80">{children}</div>
      </div>
    </section>
  );
}
