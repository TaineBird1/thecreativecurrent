export const SITE_ORIGIN = "https://www.thecreativecurrent.co.za";

export type PageSeo = {
  title: string;
  description: string;
  noindex?: boolean;
};

export const PAGE_SEO = {
  "/": {
    title: "We build your website. Then we run it. | The Creative Current",
    description:
      "The Creative Current builds and manages websites with a human-approved AI team for enquiries, follow-ups, SEO, updates and weekly reports.",
  },
  "/pricing": {
    title: "Pricing: AI Teams & Websites | The Creative Current",
    description:
      "AI Teams from R4,500, £500 or $650 a month. Websites from R12,500 once-off, with care plans from R950/mo. Compare every package and its terms.",
  },
  "/ai-teams/hospitality": {
    title: "Managed websites for hospitality & travel | The Creative Current",
    description:
      "We build or take over hospitality websites and manage enquiries, quotes, follow-ups, SEO, updates and weekly reports.",
  },
  "/ai-teams/trades": {
    title: "Managed websites for trades & solar | The Creative Current",
    description:
      "We build or take over trades and solar websites and manage enquiries, quotes, follow-ups, SEO, updates and weekly reports.",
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
