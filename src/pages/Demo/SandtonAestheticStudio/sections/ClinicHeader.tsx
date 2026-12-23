import { studioContact } from "../contact";

const navItems = [
  { href: "#treatments", label: "Treatments" },
  { href: "#rebuild", label: "The rebuild" },
  { href: "#consult", label: "Consult" },
];

export function ClinicHeader() {
  return (
    <header className="border-b border-[#e6d9c8] bg-[#f7f2eb]/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8 md:py-4">
        <a href="#top" className="min-w-0">
          <p className="font-serif text-lg leading-none tracking-tight text-[#2a231c] md:text-xl">
            {studioContact.name}
          </p>
          <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.18em] text-[#8a7460]">
            {studioContact.location}
          </p>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Concept page">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-[#5c4e42] transition-colors hover:text-[#2a231c]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={studioContact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="hidden h-11 shrink-0 items-center justify-center rounded-full bg-[#2a231c] px-5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f7f2eb] transition-colors hover:bg-[#3d332b] md:inline-flex"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
