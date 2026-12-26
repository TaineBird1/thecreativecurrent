import { Accordion, type AccordionItem } from "../../../components/Accordion";

const faqItems: AccordionItem[] = [
  {
    question: "What happens on the call?",
    answer:
      "We ask how customers find and contact you, where you lose time or leads, and what you want to change. You leave with a recommended package and its price.",
  },
  {
    question: "What should I have ready?",
    answer: "Nothing is required, but these help:",
    bullets: [
      "Your current website address, if you have one",
      "A few recent enquiries and how you replied",
      "How you price a typical job or stay",
    ],
  },
  {
    question: "Can we sign a non-disclosure agreement first?",
    answer: "Yes. Ask when you book and we’ll send a mutual NDA before you share anything sensitive.",
  },
  {
    question: "Do you work with businesses outside Durban?",
    answer: "Yes. We work remotely with clients across South Africa, the UK and internationally.",
  },
  {
    question: "Can you handle something urgent?",
    answer: "Often, depending on scope and what we have on. Tell us your deadline when you book and we’ll give you a straight answer.",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="booking-faq-title" className="border-t border-white/15 px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 id="booking-faq-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">Before the call</h2>
        <Accordion items={faqItems} />
      </div>
    </section>
  );
}
