export const SITE_ORIGIN = "https://www.thecreativecurrent.co.za";

export type PageSeo = {
  title: string;
  description: string;
  noindex?: boolean;
};

export const PAGE_SEO = {
  "/": {
    title: "Custom Websites & Managed AI Teams | The Creative Current",
    description:
      "Custom website design and development, and human-approved managed AI teams for enquiries, follow-ups, SEO and website updates. Choose either service or both.",
  },
  "/pricing": {
    title: "Pricing: Websites & AI Teams | The Creative Current",
    description:
      "Websites from R12,500 once-off, with care plans from R950/mo. AI Teams from R4,500, £500 or $650 a month. Compare every package and its terms.",
  },
  "/ai-teams/hospitality": {
    title: "Custom Websites & AI Teams for Hospitality & Travel | The Creative Current",
    description:
      "Custom hospitality and travel websites, plus managed AI teams for enquiries, quotes, follow-ups, SEO and website care. Choose one or both.",
  },
  "/ai-teams/trades": {
    title: "Custom Websites & AI Teams for Trades & Solar | The Creative Current",
    description:
      "Custom websites for trades and solar businesses, plus managed AI teams for enquiries, quotes, follow-ups, SEO and website care. Choose one or both.",
  },
  "/appointment-booking": {
    title: "Book a 15-Min Discovery Call | The Creative Current",
    description:
      "Book a 15-minute discovery call about a website, a managed AI Team or both. We’ll recommend a package and tell you what it costs.",
  },
  "/contact": {
    title: "Contact | The Creative Current",
    description:
      "Book a call, submit a project brief or WhatsApp The Creative Current about a website, Managed AI Agents or ongoing care.",
  },
  "/about-us": {
    title: "About | The Creative Current",
    description:
      "A founder-led studio in Durban building websites and Managed AI Agents for businesses in South Africa, the UK and beyond.",
  },
  "/privacy": {
    title: "Privacy Policy | The Creative Current",
    description:
      "How The Creative Current collects, uses, and protects your personal information, in line with POPIA.",
  },
  "/terms": {
    title: "Terms of Service | The Creative Current",
    description: "Terms for using The Creative Current's website, with a summary of website project and AI Team subscription terms.",
  },
} as const satisfies Record<string, PageSeo>;

export function canonicalUrl(pathname: string): string {
  if (!pathname || pathname === "/") return `${SITE_ORIGIN}/`;
  const trimmed = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return `${SITE_ORIGIN}${trimmed}`;
}
