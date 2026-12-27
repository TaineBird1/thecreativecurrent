export const aiTeamPages = {
  hospitality: {
    path: "/ai-teams/hospitality",
    label: "Hospitality",
    headline: "Custom websites and managed AI teams for hospitality & travel",
    introduction:
      "We design beautiful travel websites and provide managed AI teams that capture guest enquiries, prepare quotes and replies for approval, and keep your site improving. Choose either service or both.",
    summary: "For guest houses, lodges, hotels and travel operators that lose bookings to slow replies.",
    uses: [
      { title: "Late-night enquiries", detail: "Dates, guest numbers and room needs are captured while your front desk is closed." },
      { title: "Quotes and deposits", detail: "Room, nights and extras become a priced quote with the deposit amount worked out." },
      { title: "Reviews and return stays", detail: "Past guests get a review request or a reason to come back, once you approve it." },
    ],
  },
  trades: {
    path: "/ai-teams/trades",
    label: "Trades & Solar",
    headline: "Custom websites and managed AI teams for trades & solar",
    introduction:
      "We design custom trade and solar websites and provide managed AI teams that capture job enquiries, prepare quotes and follow-ups for approval, and keep your site improving. Choose either service or both.",
    summary: "For solar installers, plumbers, electricians and contractors who quote after hours.",
    uses: [
      { title: "Enquiries that land mid-job", detail: "Job type, location and urgency are captured, so you know which leads to ring first." },
      { title: "Quotes that go out sooner", detail: "Labour, materials and call-out rates become a priced quote with a deposit request." },
      { title: "Reviews and repeat work", detail: "Finished jobs prompt a review request, and past clients hear from you when a service is due." },
    ],
  },
} as const;

export type AiTeamMode = keyof typeof aiTeamPages;

export const currencies = ["ZAR", "GBP", "USD"] as const;
export type Currency = (typeof currencies)[number];

export const zeroFee: Record<Currency, string> = { ZAR: "R0", GBP: "£0", USD: "$0" };

export const aiTeamPlans = [
  {
    name: "Starter AI Team",
    agentCount: 3,
    flagship: false,
    summary: "Catch every lead and never forget a follow-up.",
    includes: null,
    agents: [
      { name: "24/7 Lead Qualifier", detail: "Captures each enquiry and sorts the serious buyers from the rest." },
      {
        name: "Human-Approved Follow-Up Drafter",
        detail: "Writes the email or 1-click WhatsApp (wa.me) message. You approve it, then send.",
      },
      { name: "Weekly Friday Ops Digest", detail: "One summary every Friday: what came in, what moved and what needs you." },
    ],
    prices: {
      ZAR: { monthly: "R4,500", setup: "R2,500" },
      GBP: { monthly: "£500", setup: "£350" },
      USD: { monthly: "$650", setup: "$450" },
    },
  },
  {
    name: "Growth AI Team",
    agentCount: 5,
    flagship: false,
    summary: "Turn enquiries into quotes and deposits, then bring past clients back.",
    includes: "Everything in Starter, plus:",
    agents: [
      {
        name: "Instant Quote & Deposit Collector",
        detail: "Prices a job or stay from up to 10 variables and prepares the deposit request.",
      },
      {
        name: "Google Review & Past-Client Recall Loop",
        detail: "Drafts review requests and check-ins that bring previous clients back.",
      },
    ],
    prices: {
      ZAR: { monthly: "R7,500", setup: "R3,500" },
      GBP: { monthly: "£850", setup: "£500" },
      USD: { monthly: "$1,100", setup: "$650" },
    },
  },
  {
    name: "Managed Website Team",
    agentCount: null,
    flagship: true,
    summary: "Your website and customer journey, managed every month.",
    includes: "Everything in Growth, plus:",
    agents: [
      { name: "Receptionist", detail: "Answers questions and prepares bookings for human review." },
      { name: "SEO & content", detail: "Two SEO content pieces each month." },
      { name: "Website manager", detail: "Up to four routine website edits each month, website care, and website and enquiry-form monitoring." },
      { name: "Conversion & reporting", detail: "One conversion improvement recommendation per month and one weekly report." },
      { name: "AI usage included", detail: "Agreed fair-use cap; no client AI accounts or API keys required." },
    ],
    prices: {
      ZAR: { monthly: "R12,500", setup: "R5,000" },
      GBP: { monthly: "£1,350", setup: "£750" },
      USD: { monthly: "£1,350", setup: "£750" },
    },
  },
];

export function subscriptionTerms(currency: Currency) {
  const zero = zeroFee[currency];
  return [
    {
      title: "Nothing sends without your approval",
      detail: "Every outbound email and WhatsApp is a draft until a person on your team approves it.",
    },
    {
      title: "Live in 10 business days, or Month 2 is free",
      detail: "The 10 days run from your kickoff call. Month 1 only starts on the day your AI Team goes live.",
    },
    {
      title: "AI usage is included",
      detail: "One monthly fee covers it under a fair-use cap. No API keys to supply and no technical setup on your side.",
    },
    {
      title: "Month-to-month after Month 1",
      detail: `No long contract. Move from Starter to Growth whenever you like for a ${zero} upgrade fee.`,
    },
    {
      title: `${zero} setup on quarterly prepay`,
      detail: "Pay three months upfront and we waive the setup fee.",
    },
   ];
}
