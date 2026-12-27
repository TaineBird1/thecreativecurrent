import { useState } from "react";
import { siteInfo } from "../data/nav";
import { websiteProjectTimeline } from "../data/siteCopy";

const quickReplies: { label: string; response: string }[] = [
  {
    label: "Websites",
    response:
      "We build custom, mobile-first websites that turn visitors into enquiries, then look after them on a care plan.",
  },
  {
    label: "AI Teams",
    response:
      "A managed team of 3 or 5 AI Agents that qualifies leads and drafts your follow-ups. You approve every message before it reaches a customer.",
  },
  {
    label: "Pricing",
    response:
      "A Personal Website is R4,500 once-off. Business websites start from R12,500 once-off, with care plans from R950/mo. AI Teams start at R4,500/mo plus R2,500 setup. The Pricing page has every package, including GBP and USD for AI Teams.",
  },
  {
    label: "Time Frames",
    response: `${websiteProjectTimeline} AI Teams go live within 10 business days of your kickoff call, or Month 2 is free.`,
  },
  {
    label: "FAQs",
    response:
      "Most common questions are answered at the bottom of the Pricing page.",
  },
  {
    label: "Get Quote",
    response: `Book a 15-min discovery call from the top of the page, or email us at ${siteInfo.email}.`,
  },
];

type Message = { from: "tony" | "user"; text: string };

export function TonyWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "tony",
      text: "Hi, I'm Tony. Pick a topic for a quick answer on websites, AI Teams, pricing or timing.",
    },
  ]);
  const [input, setInput] = useState("");

  function handleQuickReply(reply: (typeof quickReplies)[number]) {
    setMessages((prev) => [
      ...prev,
      { from: "user", text: reply.label },
      { from: "tony", text: reply.response },
    ]);
  }

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text },
      {
        from: "tony",
        text: "I only have answers for the topics above. For anything else, send us a message from the Contact page and we'll reply within one business day.",
      },
    ]);
    setInput("");
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <div className="relative">
        <button
          type="button"
          aria-label={open ? "Close quick answers" : "Open quick answers"}
          onClick={() => setOpen((o) => !o)}
          className="flex size-14 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform duration-300 hover:scale-105"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-6"
            aria-hidden="true"
          >
            <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
          </svg>
        </button>

        {open && (
          <div className="absolute bottom-20 right-0 w-80 max-w-[calc(100vw-2rem)]">
            <div className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-black shadow-2xl">
              <div className="flex flex-row items-center justify-between border-b border-white/10 bg-white/5 p-4">
                <span className="text-sm font-bold">Quick answers from Tony</span>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                  className="flex size-6 items-center justify-center text-white/70 hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-4 p-4 text-sm text-white/80">
                <div className="h-60 space-y-2 overflow-y-auto pr-2">
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`rounded-lg p-2 ${
                        m.from === "tony" ? "mr-8 bg-white/10" : "ml-8 bg-primary/20 text-right"
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 py-1">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply.label}
                      type="button"
                      onClick={() => handleQuickReply(reply)}
                      className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-shadow hover:shadow-glow-cyan"
                    >
                      {reply.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSend();
                    }}
                    aria-label="Your question"
                    placeholder="Type your question"
                    className="h-9 w-full rounded-md border border-white/10 bg-white/5 px-3 text-sm outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    aria-label="Send message"
                    onClick={handleSend}
                    className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                      <path d="m21.854 2.147-10.94 10.939" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
