import { useId, useState } from "react";
import type { AiTeamMode } from "../pages/AiTeams/content";

const examples: Record<AiTeamMode, { tab: string; time: string; enquiry: string; facts: [string, string][]; draft: string }> = {
  hospitality: {
    tab: "Guest house",
    time: "Received 22:14",
    enquiry: "Hi, do you have space for 4 of us from the 12th to the 15th? We’d need an airport pickup too.",
    facts: [
      ["Guests", "4"],
      ["Stay", "3 nights"],
      ["Extras", "Airport transfer"],
    ],
    draft:
      "Hi Thandi, thanks for getting in touch. We have two rooms open from the 12th to the 15th and can arrange your airport pickup. Shall I send the full quote?",
  },
  trades: {
    tab: "Solar installer",
    time: "Received 11:32",
    enquiry: "Looking for a quote on solar for a 3-bed house. Our power bill is getting ridiculous. Can someone come look?",
    facts: [
      ["Job", "Home solar"],
      ["Property", "3 bedrooms"],
      ["Next step", "Site visit"],
    ],
    draft:
      "Hi Mark, thanks for the message. We can size a system for a 3-bed home after a short site visit. Would Thursday morning or Friday afternoon suit you?",
  },
};

/** Interactive example of the approval step. Nothing here is sent anywhere. */
export function ApprovalDemo({ mode }: { mode?: AiTeamMode }) {
  const [selected, setSelected] = useState<AiTeamMode>(mode ?? "hospitality");
  const [draft, setDraft] = useState(examples[selected].draft);
  const [approved, setApproved] = useState(false);
  const draftId = useId();
  const example = examples[selected];

  function show(next: AiTeamMode) {
    setSelected(next);
    setDraft(examples[next].draft);
    setApproved(false);
  }

  return (
    <div className="rounded-3xl border border-white/20 bg-[#0b1114] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">Try the approval step</p>
        {!mode && (
          <div role="group" aria-label="Example business" className="flex gap-1 rounded-full border border-white/20 p-1">
            {(Object.keys(examples) as AiTeamMode[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === selected}
                onClick={() => show(key)}
                className="min-h-9 cursor-pointer rounded-full px-3 text-sm font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-primary aria-pressed:bg-white aria-pressed:text-black"
              >
                {examples[key].tab}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 mr-6 rounded-2xl rounded-tl-sm bg-white/10 p-4">
        <p>{example.enquiry}</p>
        <p className="mt-2 text-sm text-foreground/65">{example.time}</p>
      </div>

      <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {example.facts.map(([term, value]) => (
          <div key={term} className="flex gap-2">
            <dt className="text-foreground/65">{term}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 ml-6 rounded-2xl rounded-tr-sm bg-[#0a2a33] p-4">
        <label htmlFor={draftId} className="text-sm font-semibold text-primary">
          {approved ? "Approved reply" : "Draft reply, waiting for you"}
        </label>
        <textarea
          id={draftId}
          rows={4}
          value={draft}
          readOnly={approved}
          onChange={(event) => setDraft(event.target.value)}
          className="mt-2 block field-sizing-content w-full resize-none rounded-lg bg-transparent leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-primary read-only:text-foreground/80"
        />
      </div>

      <div className="mt-5 flex min-h-12 flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-foreground/75">
          {approved ? "Approved. WhatsApp would open with this message, ready to send." : "Edit it if you like. Nothing has been sent."}
        </p>
        <button
          type="button"
          disabled={!approved && !draft.trim()}
          onClick={() => (approved ? show(selected) : setApproved(true))}
          className="min-h-11 cursor-pointer rounded-full bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {approved ? "Start again" : "Approve reply"}
        </button>
      </div>
      <p className="mt-4 border-t border-white/15 pt-4 text-sm text-foreground/65">Example enquiry, not a real customer.</p>
    </div>
  );
}
