import type { ReactNode } from "react";

type LegalLayoutProps = {
  title: string;
  lastUpdated: string;
  intro: string;
  children: ReactNode;
};

export function LegalLayout({ title, lastUpdated, intro, children }: LegalLayoutProps) {
  return (
    <section className="bg-background px-6 py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground md:text-5xl">{title}</h1>
        <p className="mt-3 text-muted-foreground">
          Last updated: {lastUpdated}
        </p>
        <p className="mt-8 text-base leading-relaxed text-muted-foreground">{intro}</p>

        <div className="mt-12 space-y-10">{children}</div>
      </div>
    </section>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-xl font-semibold text-foreground">{heading}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-foreground/80">{children}</div>
    </div>
  );
}
