import { Link } from "react-router-dom";
import { AiTeamPricing } from "../../components/AiTeamPricing";
import { ApprovalDemo } from "../../components/ApprovalDemo";
import { BookCallLink, ProjectBriefLink } from "../../components/CtaLinks";
import { CurrentRings } from "../../components/CurrentRings";
import { LiveProofCards } from "../../components/LiveProofCards";
import { WvcLogo } from "../../components/WvcLogo";
import { siteInfo } from "../../data/nav";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";
import { LegalBar } from "../../reusable_sections/Footer";
import { trackAiTeamEvent } from "./analytics";
import { aiTeamPages, type AiTeamMode } from "./content";
import { InstantEstimator } from "./InstantEstimator";

export function AiTeamLanding({ mode }: { mode: AiTeamMode }) {
  const page = aiTeamPages[mode];
  useSEO(PAGE_SEO[page.path]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="px-6 sm:px-10">
        <div className="mx-auto flex h-18 max-w-6xl items-center">
          <Link to="/" className="flex items-center gap-3 rounded-full font-semibold hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            <WvcLogo alt="" className="size-10 rounded-full" />
            {siteInfo.name}
          </Link>
        </div>
      </header>
      <main>
        <section className="relative isolate overflow-hidden px-6 pt-12 pb-20 sm:px-10 md:pt-16 md:pb-28">
          <CurrentRings />
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div>
              <h1 className="text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">
                {page.headline}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed xl:max-w-[32rem] text-foreground/80">{page.introduction}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <BookCallLink
                ai
                  placement="hero"
                  onClick={() => trackAiTeamEvent(mode, { name: "ai_team_discovery_call_click", placement: "hero" })}
                />
                <BookCallLink placement="hero" />
                <ProjectBriefLink placement="hero" />
              </div>
            </div>
            <ApprovalDemo mode={mode} />
          </div>
        </section>

        <section aria-labelledby="uses-title" className="bg-white px-6 py-16 text-black sm:px-10 md:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="uses-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">What it takes off your plate</h2>
            <dl className="mt-10 grid gap-8 md:grid-cols-3">
              {page.uses.map(({ title, detail }) => (
                <div key={title} className="border-t-2 border-black pt-4">
                  <dt className="text-xl font-semibold">{title}</dt>
                  <dd className="mt-2 text-black/70">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="px-6 pt-20 sm:px-10 md:pt-28">
          <div className="mx-auto max-w-6xl">
            <InstantEstimator mode={mode} />
          </div>
        </div>

        <AiTeamPricing mode={mode} />
        <LiveProofCards />

        <section aria-labelledby="landing-cta" className="border-t border-white/15 px-6 py-20 text-center sm:px-10">
          <h2 id="landing-cta" className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Show us your last ten enquiries
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            In 15 minutes we’ll tell you what an AI Team would have done with them.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <BookCallLink
                ai
              placement="footer"
              onClick={() => trackAiTeamEvent(mode, { name: "ai_team_discovery_call_click", placement: "footer" })}
            />
            <BookCallLink placement="footer" />
            <ProjectBriefLink placement="footer" />
          </div>
        </section>
      </main>
      <footer className="px-6 sm:px-10"><LegalBar /></footer>
    </div>
  );
}
