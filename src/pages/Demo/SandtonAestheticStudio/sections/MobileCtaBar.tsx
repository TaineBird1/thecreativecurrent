import { studioContact } from "../contact";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e6d9c8] bg-[#f7f2eb]/95 p-3 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-6xl gap-2">
        <a
          href="#consult"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full border border-[#cbb79f] bg-[#fffaf4] font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#2a231c]"
        >
          Consult
        </a>
        <a
          href={studioContact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 flex-[1.3] items-center justify-center rounded-full bg-[#2a231c] font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#f7f2eb]"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
