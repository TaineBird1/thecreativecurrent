import { ApprovalDemo } from "../../../components/ApprovalDemo";
import { BookCallLink } from "../../../components/CtaLinks";
import { CurrentRings } from "../../../components/CurrentRings";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-14 pb-20 sm:px-10 md:pt-20 md:pb-28">
      <CurrentRings />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <h1 className="text-[2.6rem] leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-6xl xl:text-7xl">
            Beautiful websites. Your own AI team.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed xl:max-w-[32rem] text-foreground/80">
            We design and build custom websites, then give you a managed AI team that handles enquiries, follows up with customers and keeps your website improving. Choose one service or get both together.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a className="rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground" href="#work">Build my website</a>
            <a className="rounded-full border border-primary px-6 py-4 font-semibold" href="#ai-teams">Meet your AI team</a>
            <BookCallLink placement="hero" />
            <BookCallLink ai placement="hero" />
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
