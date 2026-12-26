const phoneHref = "+27614785459";

export const siteInfo = {
  name: "The Creative Current",
  email: "thecreativecurrent01@gmail.com",
  phone: "+27 61 478 5459",
  phoneHref,
  // wa.me requires international format with no "+", spaces, or leading zero.
  whatsappHref: `https://wa.me/${phoneHref.replace("+", "")}`,
  location: "Durban, KZN, South Africa",
};

export type NavLink = {
  label: string;
  to: string;
};

export const headerNavLinks: NavLink[] = [
  { label: "Hospitality", to: "/ai-teams/hospitality" },
  { label: "Trades & Solar", to: "/ai-teams/trades" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about-us" },
  { label: "Contact", to: "/contact" },
];

export const footerServiceLinks: NavLink[] = [
  { label: "AI Teams for Hospitality", to: "/ai-teams/hospitality" },
  { label: "AI Teams for Trades & Solar", to: "/ai-teams/trades" },
  { label: "AI Team pricing", to: "/pricing#ai-teams" },
  { label: "Website packages", to: "/pricing#websites" },
  { label: "Care plans", to: "/pricing#care" },
];

export const footerStudioLinks: NavLink[] = [
  { label: "About", to: "/about-us" },
  { label: "Contact", to: "/contact" },
  { label: "Book a call", to: "/appointment-booking" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
];
