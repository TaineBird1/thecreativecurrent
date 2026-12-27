import { Accordion, type AccordionItem } from "../../../components/Accordion";
import { websiteProjectTimeline } from "../../../data/siteCopy";

const categories: { title: string; items: AccordionItem[] }[] = [
  {
    title: "AI Teams",
    items: [
      {
        question: "What is the difference between an AI Agent and an AI Team?",
        answer:
          "An AI Agent does one job, such as qualifying a lead or drafting a follow-up. Your AI Team is the set of agents we build, connect and run for you. Starter has 3 agents and Growth has 5.",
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
          "Month 1 starts on the day your AI Team goes live. We go live within 10 business days of your kickoff call, or Month 2 is free.",
      },
      {
        question: "Can I cancel or upgrade?",
        answer:
          "After Month 1 you are month-to-month. You can move from Starter to Growth at any time with no upgrade fee.",
      },
      {
        question: "How do I avoid the setup fee?",
        answer:
          "Prepay three months, or join as a Founding Partner with a named case study and two warm introductions. If you are booking a business website too, the Launch Bundle takes 25% off the AI setup fee.",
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
          "Yes. We work remotely with UK and international businesses. AI Teams have set prices in rand, pounds and dollars, and international business website projects are quoted in your currency. The Personal Website package is priced in rand.",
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
