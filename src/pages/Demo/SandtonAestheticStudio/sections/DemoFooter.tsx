import { studioContact } from "../contact";

export function DemoFooter() {
  return (
    <footer className="border-t border-[#e6d9c8] bg-[#2a231c] pb-28 pt-12 text-[#f7f2eb] md:pb-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          <p className="font-serif text-xl">{studioContact.name}</p>
          <p className="mt-2 font-sans text-sm text-[#d8cbbd]">{studioContact.location}</p>
          <p className="mt-1 font-sans text-sm text-[#d8cbbd]">{studioContact.phoneDisplay}</p>
        </div>
        <div className="max-w-md">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c4a484]">
            POPIA note
          </p>
          <p className="mt-3 font-sans text-sm leading-relaxed text-[#d8cbbd]">
            This unlisted preview does not store visitor information. If a live site is commissioned,
            enquiry details would be used only to respond to a consultation request, in line with
            South Africa’s Protection of Personal Information Act.
          </p>
          <p className="mt-4 font-sans text-xs leading-relaxed text-[#b7a898]">
            Design concept prepared by{" "}
            <a
              href="https://www.thecreativecurrent.co.za"
              className="underline decoration-[#c4a484] underline-offset-4 hover:text-white"
            >
              The Creative Current
            </a>
            . Not the clinic’s official website.
          </p>
        </div>
      </div>
    </footer>
  );
}
