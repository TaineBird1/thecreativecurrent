import { useState } from "react";
import { Link } from "react-router-dom";
import { LiveProofCards } from "../../components/LiveProofCards";
import { siteInfo } from "../../data/nav";
import { humanApprovedDrafts } from "../../data/siteCopy";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";
import { trackAiTeamEvent } from "./analytics";
import { aiTeamPages, aiTeamPlans, currencies, subscriptionTerms, type AiTeamMode, type Currency } from "./content";
import { InstantEstimator } from "./InstantEstimator";

const primaryButton = "inline-flex justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export function AiTeamLanding({ mode }: { mode: AiTeamMode }) {
  const page = aiTeamPages[mode];
  const [currency, setCurrency] = useState<Currency>("ZAR");
  useSEO(PAGE_SEO[page.path]);

  function changeCurrency(next: Currency) {
    if (next === currency) return;
    setCurrency(next);
    trackAiTeamEvent(mode, { name: "ai_team_currency_toggle", currency: next });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto max-w-6xl px-6 py-6 sm:px-10">
        <Link to="/" className="font-semibold tracking-tight hover:text-primary">{siteInfo.name}</Link>
      </header>
      <main>
        <section className="border-y border-border bg-[radial-gradient(ellipse_at_top_left,#10282c,transparent_72%)]">
          <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
            <h1 className="max-w-4xl text-5xl font-semibold leading-none tracking-tight sm:text-7xl">{page.headline}</h1>
            <p className="mt-5 max-w-2xl text-xl text-foreground">{page.introduction}</p>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              We set up and run your all-inclusive AI Team. AI usage is included up to a monthly fair-use cap, with no API keys to set up or separate AI bills to pay.
            </p>
            <p className="mt-4 font-semibold text-primary">{humanApprovedDrafts}</p>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Your team approves every email and every one-click WhatsApp draft before sending. The WhatsApp link opens the approved message in wa.me for you to send.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/appointment-booking"
                onClick={() => trackAiTeamEvent(mode, { name: "ai_team_discovery_call_click", placement: "hero" })}
                className={primaryButton}
              >
                Book a discovery call
              </Link>
              <a href="#instant-estimator" className="inline-flex justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold hover:border-primary hover:text-primary">
                Try the estimator
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-14 px-6 pt-14 sm:px-10 sm:pt-16">
          <section aria-labelledby="ai-team-plans">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="ai-team-plans" className="text-3xl font-semibold tracking-tight sm:text-4xl">AI Team subscriptions</h2>
              <div role="group" aria-label="Pricing currency" className="inline-flex gap-1 rounded-full border border-border bg-card p-1">
                {currencies.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={option === currency}
                    onClick={() => changeCurrency(option)}
                    className="rounded-full px-4 py-2 text-sm font-semibold hover:text-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {aiTeamPlans.map(({ name, flagship, roles, prices }) => (
                <article key={name} className={`rounded-2xl border bg-card p-6 sm:p-8 ${flagship ? "border-primary/60" : "border-border"}`}>
                  <h3 className="text-2xl font-semibold">{name}</h3>
                  <p className="mt-2 text-sm font-medium text-primary">{roles.length} roles{flagship && " · Flagship"}</p>
                  <div aria-live="polite" className="mt-5">
                    <p className="text-3xl font-semibold">{prices[currency].monthly}<span className="text-base font-normal text-muted-foreground">/mo</span></p>
                    <p className="mt-1 text-sm text-muted-foreground">+ {prices[currency].setup} setup</p>
                  </div>
                  <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground marker:text-primary">
                    {roles.map((role) => <li key={role}>{role}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="ai-team-terms">
            <h2 id="ai-team-terms" className="text-3xl font-semibold tracking-tight">Subscription terms</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {subscriptionTerms.map(({ title, detail }) => (
                <div key={title} className="border-l-2 border-primary/60 pl-4">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{detail}</dd>
                </div>
              ))}
            </dl>
          </section>

          <InstantEstimator mode={mode} />
        </div>

        <LiveProofCards />

        <section className="border-t border-border bg-card px-6 py-12 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">Let’s talk about your workflow</h2>
          <Link
            to="/appointment-booking"
            onClick={() => trackAiTeamEvent(mode, { name: "ai_team_discovery_call_click", placement: "footer" })}
            className={`mt-5 ${primaryButton}`}
          >
            Book a discovery call
          </Link>
        </section>
      </main>
    </div>
  );
}
