export const SITE_ORIGIN = "https://www.thecreativecurrent.co.za";

export type PageSeo = {
  title: string;
  description: string;
  noindex?: boolean;
};

export const PAGE_SEO = {
  "/": {
    title: "The Creative Current — Web Design & Management, Durban",
    description:
      "The Creative Current builds and manages websites for Durban businesses — web design, hosting, and ongoing support so you never have to think about your website again.",
  },
  "/pricing": {
    title: "Pricing — Web Design Packages | The Creative Current",
    description:
      "Web design packages for Durban businesses from R12,500 once-off, plus monthly care from R950. Compare packages, retainers, and payment terms.",
  },
  "/ai-teams/hospitality": {
    title: "AI Teams for Hospitality | The Creative Current",
    description: "Turnkey AI subscriptions for hospitality businesses. Qualify guest enquiries, prepare estimates and approve every email and WhatsApp draft.",
  },
  "/ai-teams/trades": {
    title: "AI Teams for Trades | The Creative Current",
    description: "Turnkey AI subscriptions for trades businesses. Qualify jobs, prepare quotes and approve every email and WhatsApp draft.",
  },
  "/appointment-booking": {
    title: "Book a Consultation | The Creative Current",
    description:
      "Book a free consultation with The Creative Current to discuss your website project. Durban-based web design and management.",
  },
  "/contact": {
    title: "Contact Us | The Creative Current",
    description:
      "Get in touch with The Creative Current for a new website, a redesign, or ongoing website management in Durban, KZN.",
  },
  "/about-us": {
    title: "About Us | The Creative Current",
    description:
      "Meet The Creative Current — a Durban-based web design and management agency helping local businesses grow online.",
  },
  "/privacy": {
    title: "Privacy Policy | The Creative Current",
    description:
      "How The Creative Current collects, uses, and protects your personal information, in line with POPIA.",
  },
  "/terms": {
    title: "Terms of Service | The Creative Current",
    description: "The terms governing your use of The Creative Current's website.",
  },
} as const satisfies Record<string, PageSeo>;

export function canonicalUrl(pathname: string): string {
  if (!pathname || pathname === "/") return `${SITE_ORIGIN}/`;
  const trimmed = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return `${SITE_ORIGIN}${trimmed}`;
}
