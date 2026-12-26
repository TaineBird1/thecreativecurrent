import { useRef, useState, type FormEvent } from "react";
import { trackAiTeamEvent } from "./analytics";
import { type AiTeamMode } from "./content";

const examples = {
  hospitality: {
    prompt: "Estimate a guest’s stay using the room category, number of nights and an optional transfer.",
    unitLabel: "Nights",
    maxUnits: 30,
    rateLabel: "Room category",
    rates: [{ label: "Classic room", amount: 1200 }, { label: "Suite", amount: 1900 }],
    extra: { label: "Add an airport transfer", amount: 600 },
    draftIntro: "Thanks for your stay enquiry.",
  },
  trades: {
    prompt: "Estimate a plumbing job using the service type, labour hours and an optional materials allowance.",
    unitLabel: "Labour hours",
    maxUnits: 40,
    rateLabel: "Service type",
    rates: [{ label: "Standard plumbing", amount: 600 }, { label: "Urgent plumbing", amount: 900 }],
    extra: { label: "Add a materials allowance", amount: 350 },
    draftIntro: "Thanks for your plumbing enquiry.",
  },
};

const currency = new Intl.NumberFormat("en-ZA", { maximumFractionDigits: 0 });
const rand = (amount: number) => `R${currency.format(amount)}`;

export function InstantEstimator({ mode }: { mode: AiTeamMode }) {
  const example = examples[mode];
  const started = useRef(false);
  const [estimate, setEstimate] = useState<number>();
  const inputClass = "mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground";

  function start() {
    if (started.current) return;
    started.current = true;
    trackAiTeamEvent(mode, { name: "ai_team_estimator_start" });
  }

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const rate = example.rates[Number(fields.get("rate"))];
    const units = Number(fields.get("units"));
    const extra = fields.has("extra") ? example.extra.amount : 0;
    start();
    setEstimate(rate.amount * units + extra);
    trackAiTeamEvent(mode, { name: "ai_team_estimator_complete" });
  }

  return (
    <section id="instant-estimator" aria-labelledby="estimator-title" className="scroll-mt-6 rounded-3xl border border-border bg-card p-6 sm:p-10">
      <h2 id="estimator-title" className="text-3xl font-semibold tracking-tight">Interactive Instant Estimator</h2>
      <p className="mt-3 text-muted-foreground">{example.prompt} The demo uses sample rates in ZAR.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <form onSubmit={calculate} onChange={() => { start(); setEstimate(undefined); }} className="space-y-4">
          <label className="block text-sm font-medium">
            {example.rateLabel}
            <select name="rate" className={inputClass}>
              {example.rates.map((rate, index) => (
                <option key={rate.label} value={index}>{rate.label} · {rand(rate.amount)}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            {example.unitLabel}
            <input name="units" type="number" required min={1} max={example.maxUnits} defaultValue={2} className={inputClass} />
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input name="extra" type="checkbox" className="mt-0.5 size-4 accent-primary" />
            {example.extra.label} ({rand(example.extra.amount)})
          </label>
          <button type="submit" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85">
            Calculate estimate
          </button>
        </form>
        <div aria-live="polite" className="rounded-2xl border border-border bg-background p-5 sm:p-6">
          <h3 className="font-semibold">Estimate preview</h3>
          {estimate === undefined ? (
            <p className="mt-3 text-sm text-muted-foreground">Calculate to see the total, a sample deposit and a follow-up draft.</p>
          ) : (
            <>
              <p className="mt-3 text-3xl font-semibold text-primary">{rand(estimate)}</p>
              <p className="mt-2 text-sm text-muted-foreground">Sample 25% deposit · {rand(Math.round(estimate / 4))}</p>
              <p className="mt-5 border-t border-border pt-4 text-sm font-medium">Follow-up draft · awaiting approval</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {example.draftIntro} Your indicative estimate is {rand(estimate)}, with a sample deposit of {rand(Math.round(estimate / 4))}. Let us know if you’d like to go ahead.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
