const treatments = [
  {
    number: "01",
    title: "Skin Rejuvenation",
    copy: "A calm introduction to facials, peels, and collagen-focused care — written here as a concept card, ready to be replaced with the studio’s exact menu.",
  },
  {
    number: "02",
    title: "Non-Surgical Aesthetics",
    copy: "A quieter, more editorial presentation for injectable and contouring conversations, framed as a placeholder until the clinic confirms its live offering.",
  },
  {
    number: "03",
    title: "Personalised Consultations",
    copy: "The first step on a rebuilt site: a short, mobile-friendly path from interest to a booked conversation, without a cluttered WordPress form.",
  },
];

export function Treatments() {
  return (
    <section id="treatments" className="scroll-mt-40 bg-[#fffaf4] py-16 md:scroll-mt-44 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a7460]">
            Concept treatment showcase
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[#2a231c] md:text-4xl">
            A curated menu, ready for the studio’s real treatments.
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-[#5c4e42]">
            These cards are design placeholders. They show hierarchy, spacing, and tone — not a
            published clinical list.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {treatments.map((treatment) => (
            <article
              key={treatment.title}
              className="flex h-full flex-col rounded-[1.5rem] border border-[#e6d9c8] bg-[#f7f2eb] p-6 md:p-7"
            >
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a7460]">
                {treatment.number}
              </p>
              <h3 className="mt-5 font-serif text-2xl text-[#2a231c]">{treatment.title}</h3>
              <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-[#5c4e42]">{treatment.copy}</p>
              <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.16em] text-[#8a7460]">
                Concept placeholder
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
