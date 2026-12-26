import { ApprovalDemo } from "../../../components/ApprovalDemo";
import { BookCallLink, ProjectBriefLink } from "../../../components/CtaLinks";
import { CurrentRings } from "../../../components/CurrentRings";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-14 pb-20 sm:px-10 md:pt-20 md:pb-28">
      <CurrentRings />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <h1 className="text-[2.6rem] leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-6xl xl:text-7xl">
            Websites & Managed AI Agents, built as your dedicated AI Team
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed xl:max-w-[32rem] text-foreground/80">
            We build the website that brings enquiries in, then run the AI Agents that qualify them, draft the
            follow-ups and prepare the quotes. You approve every message.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookCallLink placement="hero" />
            <ProjectBriefLink placement="hero" />
          </div>
          <p className="mt-7 text-foreground/70">
            Websites from R12,500 once-off. AI Teams from R4,500 a month.
          </p>
        </div>
        <ApprovalDemo />
      </div>
    </section>
  );
}
