import { studioContact } from "../contact";

export function Consult() {
  return (
    <section id="consult" className="scroll-mt-40 bg-[#f7f2eb] py-16 md:scroll-mt-44 md:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-6">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a7460]">
            Consultation
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[#2a231c] md:text-4xl">
            Start with a conversation, on WhatsApp or Instagram.
          </h2>
          <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-[#5c4e42]">
            This concept page does not include a form. A live rebuild can add a short POPIA-ready
            enquiry later — name, contact number, and preferred treatment only.
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-[#e4d5c3] bg-[#fffaf4] p-6 md:col-span-6 md:p-8">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a7460]">
            Direct studio contact
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={studioContact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#2a231c] px-6 font-sans text-sm font-semibold text-[#f7f2eb] transition-colors hover:bg-[#3d332b]"
            >
              WhatsApp {studioContact.phoneDisplay}
            </a>
            <a
              href={`tel:${studioContact.phoneTel}`}
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#cbb79f] px-6 font-sans text-sm font-semibold text-[#2a231c] transition-colors hover:border-[#2a231c]"
            >
              Call the studio
            </a>
            <a
              href={studioContact.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#cbb79f] px-6 font-sans text-sm font-semibold text-[#2a231c] transition-colors hover:border-[#2a231c]"
            >
              Instagram
              <span className="hidden sm:inline">&nbsp;{studioContact.instagramHandle}</span>
            </a>
          </div>
          <p className="mt-6 font-sans text-xs leading-relaxed text-[#7a6a5c]">
            No personal, medical, or payment details are collected on this preview. Please do not
            send clinical photographs or ID documents through this concept page.
          </p>
        </div>
      </div>
    </section>
  );
}
