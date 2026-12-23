import { studioContact } from "../contact";

export function Hero() {
  return (
    <section id="top" className="relative scroll-mt-40 overflow-hidden bg-[#f7f2eb] md:scroll-mt-44">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#eadccb] blur-3xl md:h-96 md:w-96" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[#e4d0bc] blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-12 md:items-center md:gap-12 md:px-8 md:py-20 lg:py-24">
        <div className="md:col-span-7">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a7460]">
            Aesthetic studio · {studioContact.location}
          </p>
          <h1 className="mt-5 max-w-xl font-serif text-[2.35rem] leading-[1.08] tracking-tight text-[#2a231c] sm:text-5xl lg:text-[3.4rem]">
            Considered care for skin, confidence, and calm.
          </h1>
          <p className="mt-6 max-w-lg font-sans text-base leading-relaxed text-[#5c4e42] md:text-lg">
            Personalised aesthetic care in {studioContact.location}. A quieter studio experience,
            with a consultation path that works as easily on a phone as it does at a desk.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#consult"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#2a231c] px-7 font-sans text-sm font-semibold tracking-wide text-[#f7f2eb] transition-colors hover:bg-[#3d332b]"
            >
              Request a consultation
            </a>
            <a
              href={studioContact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#cbb79f] bg-[#fffaf4] px-7 font-sans text-sm font-semibold tracking-wide text-[#2a231c] transition-colors hover:border-[#2a231c]"
            >
              WhatsApp {studioContact.phoneDisplay}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-sm text-[#6b5b4d]">
            <a
              href={studioContact.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#c4a484] underline-offset-4 hover:text-[#2a231c]"
            >
              Instagram {studioContact.instagramHandle}
            </a>
            <span className="hidden h-1 w-1 rounded-full bg-[#c4a484] sm:inline-block" />
            <a href={`tel:${studioContact.phoneTel}`} className="hover:text-[#2a231c]">
              Call {studioContact.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="rounded-[1.75rem] border border-[#e4d5c3] bg-[#fffaf4] p-6 shadow-[0_24px_60px_rgba(42,35,28,0.08)] md:p-8">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a7460]">
              Studio visit
            </p>
            <p className="mt-4 font-serif text-2xl leading-snug text-[#2a231c]">
              Begin with a private conversation, then a treatment plan made for you.
            </p>
            <dl className="mt-8 space-y-5">
              <div className="border-t border-[#eadfd2] pt-4">
                <dt className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8a7460]">Location</dt>
                <dd className="mt-1 font-sans text-sm text-[#2a231c]">{studioContact.location}</dd>
              </div>
              <div className="border-t border-[#eadfd2] pt-4">
                <dt className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8a7460]">WhatsApp</dt>
                <dd className="mt-1 font-sans text-sm text-[#2a231c]">{studioContact.phoneDisplay}</dd>
              </div>
              <div className="border-t border-[#eadfd2] pt-4">
                <dt className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8a7460]">Instagram</dt>
                <dd className="mt-1 font-sans text-sm text-[#2a231c]">{studioContact.instagramHandle}</dd>
              </div>
            </dl>
            <p className="mt-6 font-sans text-xs leading-relaxed text-[#7a6a5c]">
              Concept copy only. Hours, address details, and clinical claims would be confirmed with
              the studio before a live launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
