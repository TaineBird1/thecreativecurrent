export const aiTeamPages = {
  hospitality: {
    path: "/ai-teams/hospitality",
    label: "Hospitality",
    headline: "An AI Team for hospitality",
    introduction: "Qualify new enquiries around the clock, prepare booking estimates and keep guest follow-ups moving.",
  },
  trades: {
    path: "/ai-teams/trades",
    label: "Trades",
    headline: "An AI Team for trades",
    introduction: "Qualify incoming jobs while you’re on site, prepare quotes and follow up with customers on your terms.",
  },
} as const;

export type AiTeamMode = keyof typeof aiTeamPages;

export const currencies = ["ZAR", "GBP", "USD"] as const;
export type Currency = (typeof currencies)[number];

const starterRoles = ["24/7 Lead Qualifier", "Human-Approved Follow-Up Drafter", "Friday Ops Digest"];

export const aiTeamPlans = [
  {
    name: "Starter AI Team",
    flagship: false,
    roles: starterRoles,
    prices: {
      ZAR: { monthly: "R4,500", setup: "R2,500" },
      GBP: { monthly: "£500", setup: "£350" },
      USD: { monthly: "$650", setup: "$450" },
    },
  },
  {
    name: "Growth AI Team",
    flagship: true,
    roles: [...starterRoles, "Instant Quote & Deposit Collector (up to 10 variables)", "Google Review & Recall Loop"],
    prices: {
      ZAR: { monthly: "R7,500", setup: "R3,500" },
      GBP: { monthly: "£850", setup: "£500" },
      USD: { monthly: "$1,100", setup: "$650" },
    },
  },
];

export const subscriptionTerms = [
  { title: "R0 upgrade fee", detail: "Move from Starter to Growth with no upgrade fee." },
  { title: "R0 setup with 3-month prepay", detail: "Prepay three months and we waive the setup fee." },
  { title: "Month-to-month after Month 1", detail: "Your subscription clock starts on go-live day." },
  { title: "10-business-day go-live guarantee", detail: "If we miss it, Month 2 is free." },
];
