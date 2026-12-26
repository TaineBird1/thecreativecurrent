import { useId, useState } from "react";

export type AccordionItem = {
  question: string;
  answer: string;
  bullets?: string[];
};

export function Accordion({ items }: { items: AccordionItem[] }) {
  const id = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/20 border-y border-white/20">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const panelId = `${id}-panel-${i}`;
        const buttonId = `${id}-button-${i}`;

        return (
          <div key={item.question}>
            <h3 className="flex">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex flex-1 cursor-pointer items-start gap-6 py-5 text-left transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="flex-1 text-lg leading-snug font-medium">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-xl leading-snug text-primary transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="max-w-prose pb-6 pr-10 leading-relaxed text-muted-foreground"
            >
              <p>{item.answer}</p>
              {item.bullets && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
