const proofs = [
  {
    title: "Fast load time",
    copy: "A lightweight React page with no plugin stack, so the first screen can appear quickly on a mobile connection.",
  },
  {
    title: "Mobile booking flow",
    copy: "Consultation and WhatsApp actions stay within thumb reach, with large tap targets and a single-column layout first.",
  },
  {
    title: "POPIA-ready enquiry",
    copy: "A live rebuild would collect only what is needed to reply, state why, and keep medical or payment details off this first step.",
  },
];

export function RebuildProof() {
  return (
    <section id="rebuild" className="scroll-mt-40 border-y border-[#e6d9c8] bg-[#efe6da] py-14 md:scroll-mt-44 md:py-16">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a7460]">
              Why this rebuild works
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#2a231c] md:text-[2.15rem]">
              Built for speed, mobile, and POPIA.
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#5c4e42]">
            A subtle agency proof strip: the same homepage, rebuilt as a fast replacement for a
            slow WordPress site.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {proofs.map((proof) => (
            <div key={proof.title} className="rounded-2xl bg-[#f7f2eb] px-5 py-5">
              <h3 className="font-sans text-sm font-semibold tracking-wide text-[#2a231c]">{proof.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#5c4e42]">{proof.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
