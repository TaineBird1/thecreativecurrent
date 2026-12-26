import { Link } from "react-router-dom";
import { ProjectBriefLink } from "../components/CtaLinks";
import { TonyWidget } from "../components/TonyWidget";
import { WvcLogo } from "../components/WvcLogo";
import { footerServiceLinks, footerStudioLinks, legalLinks, siteInfo, type NavLink } from "../data/nav";

const linkClass =
  "inline-block py-1 text-foreground/80 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function LinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3 space-y-1">
        {links.map((link) => (
          <li key={link.to}>
            <Link reloadDocument to={link.to} className={linkClass}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Copyright and legal links. Used alone on the nav-stripped landing pages. */
export function LegalBar() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-white/15 py-7 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p className="text-foreground/70">© {new Date().getFullYear()} {siteInfo.name}, Durban</p>
      <ul className="flex gap-6">
        {legalLinks.map((link) => (
          <li key={link.to}>
            <Link reloadDocument to={link.to} className={linkClass}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-background px-6 pt-16 text-foreground sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1fr_1.5fr]">
        <div className="max-w-xs">
          <WvcLogo className="size-14 rounded-full" />
          <p className="mt-4 text-foreground/80">
            Websites and managed AI Agents for businesses in South Africa, the UK and beyond.
          </p>
        </div>
        <LinkColumn title="Services" links={footerServiceLinks} />
        <LinkColumn title="Studio" links={footerStudioLinks} />
        <div>
          <h2 className="font-semibold">Talk to us</h2>
          <ul className="mt-3 space-y-1">
            <li><a href={`mailto:${siteInfo.email}`} className={`${linkClass} break-all`}>{siteInfo.email}</a></li>
            <li>
              <a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp {siteInfo.phone}
              </a>
            </li>
            <li><ProjectBriefLink placement="footer" className={linkClass} /></li>
            <li className="py-1 text-foreground/70">{siteInfo.location}</li>
          </ul>
        </div>
      </div>
      <LegalBar />
      <TonyWidget />
    </footer>
  );
}
