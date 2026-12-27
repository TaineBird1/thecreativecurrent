import { Accordion, type AccordionItem } from "../../../components/Accordion";
import { websiteProjectTimeline } from "../../../data/siteCopy";

const categories: { title: string; items: AccordionItem[] }[] = [
  {
    title: "AI Teams",
    items: [
      {
        question: "What is the difference between an AI Agent and an AI Team?",
        answer:
          "An AI Agent does one job, such as qualifying a lead or drafting a follow-up. Your AI Team is the set of agents we build, connect and run for you. Starter has 3 agents and Growth has 5. Managed Website Team adds website management, content and receptionist support.",
      },
      {
        question: "Will AI message my customers without me knowing?",
        answer:
          "No. Every outbound email and WhatsApp message is prepared as a draft. You approve it first. For WhatsApp, one click opens the approved message in wa.me, ready for you to send.",
      },
      {
        question: "Do I need my own AI account or API keys?",
        answer:
          "No. AI usage is included in the monthly fee under a fair-use cap, and we handle all of the technical setup.",
      },
      {
        question: "When do I start paying the monthly fee?",
        answer:
          "For Starter and Growth, Month 1 starts at go-live, within 10 business days of kickoff or Month 2 is free. Managed Website Team launch terms are agreed separately.",
      },
      {
        question: "Can I cancel or upgrade?",
        answer:
          "Starter and Growth are month-to-month after Month 1. You can move from Starter to Growth with no upgrade fee. Managed Website Team terms are agreed separately.",
      },
      {
        question: "How do I avoid the setup fee?",
        answer:
          "For Starter and Growth, prepay three months to waive the setup fee, or pair one with a business website package for 25% off AI setup. Managed Website Team has separate setup pricing. Offers do not stack.",
      },
    ],
  },
  {
    title: "Websites",
    items: [
      {
        question: "How long does a website take?",
        answer: websiteProjectTimeline,
      },
      {
        question: "How do payments work?",
        answer:
          "Business website fees are split 50/25/25, with 50% to start, 25% at staging sign-off and 25% before launch. The Personal Website is paid in two halves, 50% to start and 50% before launch. We confirm the fee and scope in writing before work begins.",
      },
      {
        question: "What happens after launch?",
        answer:
          "Business websites come with 90 days of post-launch support. After that you can move onto a care plan from R950 a month for updates, security, uptime checks and backups.",
      },
      {
        question: "Will my site rank on Google?",
        answer:
          "Nobody can promise a position. We build in what search engines reward: clean semantic HTML, fast load times, mobile-first layouts and structured data.",
      },
      {
        question: "Do you work with clients outside South Africa?",
        answer:
          "Yes. We work remotely with UK and international businesses. Starter and Growth have prices in rand, pounds and dollars. Managed Website Team is priced in rand in South Africa and pounds internationally. Business website projects can be quoted in your currency. The Personal Website package is priced in rand.",
      },
    ],
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="faq-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">Questions we get asked</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {categories.map((category) => (
            <div key={category.title}>
              <h3 className="mb-4 text-2xl font-semibold">{category.title}</h3>
              <Accordion items={category.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
