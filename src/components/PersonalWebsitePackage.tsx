import { Link } from "react-router-dom";
import { personalWebsitePackage as plan } from "../data/websitePricing";
import { BookCallLink, ProjectBriefLink, secondaryButton } from "./CtaLinks";

export function PersonalWebsitePackage({ summary = false }: { summary?: boolean }) {
  return (
    <article id="personal-website" aria-labelledby="personal-website-title" className="mt-12 scroll-mt-24 rounded-2xl border border-white/20 bg-card p-6 sm:p-8">
      <div className={summary ? undefined : "grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12"}>
        <div>
          <h3 id="personal-website-title" className="text-3xl font-semibold tracking-tight">{plan.name}</h3>
          <p className="mt-2 text-muted-foreground">{plan.summary}</p>
          <p className="mt-5">
            <span className="text-4xl font-semibold tracking-tight tabular-nums">{plan.price}</span>
            <span className="ml-2 text-muted-foreground">once-off</span>
          </p>
          <p className="mt-2 text-sm text-foreground/80">
            {plan.instalment} (50%) to start and {plan.instalment} (50%) before launch.
          </p>
        </div>
        {!summary && (
          <div className="space-y-3 text-foreground/80">
            <h4 className="text-lg font-semibold text-foreground">What’s included</h4>
            <ul className="list-disc space-y-2 pl-5 marker:text-primary">
              {plan.included.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p>{plan.content} {plan.hosting}</p>
            <p>{plan.exclusions}</p>
            <p>The Website + AI Team Launch Bundle applies to business website packages.</p>
          </div>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <ProjectBriefLink placement={summary ? "home_personal_website" : "pricing_personal_website"} label="Enquire about Personal Website" className={secondaryButton} />
        <BookCallLink placement="personal_website_booking" className="font-semibold text-primary underline underline-offset-4" />
        {summary && (
          <Link to="/pricing#personal-website" className="font-semibold text-primary underline underline-offset-4">
            See Personal Website details
          </Link>
        )}
      </div>
    </article>
  );
}
