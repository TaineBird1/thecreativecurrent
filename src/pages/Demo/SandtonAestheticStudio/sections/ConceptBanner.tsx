export function ConceptBanner() {
  return (
    <div className="border-b border-[#d9cbb8] bg-[#2a231c] text-[#f7f2eb]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-1.5 px-5 py-2.5 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8 md:py-3">
        <p className="font-sans text-[12px] font-semibold tracking-wide text-[#f3e6d4] md:whitespace-nowrap md:text-[13px]">
          Design Concept Preview · Prepared by{" "}
          <a
            href="https://www.thecreativecurrent.co.za"
            className="whitespace-nowrap underline decoration-[#c4a484] underline-offset-4 transition-colors hover:text-white"
          >
            The Creative Current
          </a>
        </p>
        <p className="max-w-xl font-sans text-[11px] leading-relaxed text-[#d8cbbd] md:text-right md:text-[12px]">
          A custom redesign concept showing what a fast, mobile-first replacement for a broken
          WordPress site looks like. This is not the clinic&apos;s official live site.
        </p>
      </div>
    </div>
  );
}
