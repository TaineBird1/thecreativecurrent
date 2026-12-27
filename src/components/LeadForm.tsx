import { Link } from "react-router-dom";
import { siteInfo } from "../data/nav";
import { BookCallLink, ProjectBriefLink, primaryButton, secondaryButton } from "./CtaLinks";

type LeadFormProps = {
  id: string;
  source: "home" | "pricing";
};

export function LeadForm({ id, source }: LeadFormProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-white/15 px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2 id={`${id}-title`} className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Tell us where the leads go cold
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            In 15 minutes we’ll tell you whether you need a website, an AI Team or both, and what it will cost.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:items-start">
            <BookCallLink placement={`${source}_website_call`} />
            <BookCallLink ai placement={`${source}_ai_call`} className={secondaryButton} />
          </div>
          <p className="mt-8 text-muted-foreground">
            Prefer to message? <a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">WhatsApp {siteInfo.phone}</a> or <a href={`mailto:${siteInfo.email}`} className="break-all text-foreground underline underline-offset-4 hover:text-primary">{siteInfo.email}</a>.
          </p>
        </div>
        <div className="self-start rounded-3xl border border-border bg-card p-6 sm:p-9">
          <h3 className="text-2xl font-semibold">Send us the details</h3>
          <p className="mt-3 text-muted-foreground">Complete our short Tally enquiry form once. We’ll reply directly.</p>
          <ProjectBriefLink placement={`${source}_form`} className={`mt-6 w-full ${primaryButton}`} />
          <p className="mt-4 text-sm text-muted-foreground">Read our <Link to="/privacy" className="underline underline-offset-4 hover:text-primary">Privacy Policy</Link>.</p>
        </div>
      </div>
    </section>
  );
}
