import { useState } from "react";
import { aiTeamsPdfPath } from "../data/links";
import { trackSiteEvent } from "../lib/siteEvents";
import { trackAiTeamEvent } from "../pages/AiTeams/analytics";
import {
  aiTeamPlans,
  currencies,
  subscriptionTerms,
  type AiTeamMode,
  type Currency,
} from "../pages/AiTeams/content";
import { BookCallLink, primaryButton, secondaryButton } from "./CtaLinks";

/** AI Team plans, terms and currency toggle. `mode` tags analytics with the industry page. */
export function AiTeamPricing({ mode }: { mode?: AiTeamMode }) {
  const [currency, setCurrency] = useState<Currency>("ZAR");

  function changeCurrency(next: Currency) {
    if (next === currency) return;
    setCurrency(next);
    if (mode) trackAiTeamEvent(mode, { name: "ai_team_currency_toggle", currency: next });
    else trackSiteEvent("ai_team_currency_toggle", { currency: next });
  }

  return (
    <section id="ai-teams" aria-labelledby="ai-teams-title" className="scroll-mt-20 px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 id="ai-teams-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              AI Team pricing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We build, run and maintain your AI Agents for one monthly fee.
            </p>
          </div>
          <div role="group" aria-label="Show AI Team prices in" className="flex rounded-full border border-white/25 p-1">
            {currencies.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === currency}
                onClick={() => changeCurrency(option)}
                className="min-h-11 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:bg-white aria-pressed:text-black"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {aiTeamPlans.map(({ name, agentCount, flagship, summary, includes, agents, prices }) => (
            <article
              key={name}
              className={`flex flex-col rounded-3xl p-6 sm:p-9 ${
                flagship ? "bg-[#0a2a33] ring-1 ring-primary/60" : "border border-border bg-card"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold">{name}</h3>
                <p className="text-sm font-medium text-foreground/80">
                  {flagship ? "Our flagship · Fully managed" : `${agentCount} AI Agents`}
                </p>
              </div>
              <p className="mt-3 max-w-md text-foreground/75">{summary}</p>
              <p aria-live="polite" className="mt-7">
                <span className="text-5xl font-semibold tracking-tight tabular-nums">{prices[currency].monthly}</span>
                <span className="text-lg text-foreground/75">/mo</span>
                <span className="mt-2 block text-foreground/75">+ {prices[currency].setup} setup</span>
                {flagship && currency === "USD" && <span className="block text-sm text-muted-foreground">International price in GBP; no USD price set.</span>}
              </p>
              {includes && <p className="mt-8 font-semibold">{includes}</p>}
              <dl className={`mb-9 space-y-5 ${includes ? "mt-4" : "mt-8"}`}>
                {agents.map((agent) => (
                  <div key={agent.name}>
                    <dt className="font-semibold text-primary">{agent.name}</dt>
                    <dd className="mt-1 text-foreground/80">{agent.detail}</dd>
                  </div>
                ))}
              </dl>
              <BookCallLink
                ai
                placement={`ai_pricing_${flagship ? "managed" : agentCount === 5 ? "growth" : "starter"}`}
                onClick={
                  mode
                    ? () => trackAiTeamEvent(mode, { name: "ai_team_discovery_call_click", placement: "pricing" })
                    : undefined
                }
                className={`mt-auto ${flagship ? primaryButton : secondaryButton}`}
              />
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 sm:p-9 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-semibold">Website + AI Team Launch Bundle: 25% off AI setup</h3>
            <p className="mt-2 text-muted-foreground">
              Take any website package with a Starter or Growth AI Team and we take 25% off the AI setup fee.
            </p>
          </div>
          <a
            href={aiTeamsPdfPath}
            target="_blank"
            rel="noopener"
            onClick={() => trackSiteEvent("ai_team_pdf_click")}
            className={`shrink-0 ${secondaryButton}`}
          >
            Download Starter & Growth Packages PDF
          </a>
        </div>

        <h3 className="mt-16 text-2xl font-semibold">Existing Starter &amp; Growth offers</h3>
        <p className="mt-3 text-muted-foreground">Guarantees, setup waivers, bundle discounts and upgrade offers apply to Starter and Growth only. Managed Website Team terms are agreed separately. All plans require human approval of outbound messages.</p>
        <dl className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {subscriptionTerms(currency).map(({ title, detail }) => (
            <div key={title} className="border-t border-white/20 pt-4">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-2 text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
