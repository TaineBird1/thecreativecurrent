import { websitePackages, websitePaymentTerms } from "../../../data/websitePricing";
import { ProjectBriefLink, secondaryButton } from "../../../components/CtaLinks";
import { PersonalWebsitePackage } from "../../../components/PersonalWebsitePackage";

export function Pricing() {
  return (
    <section id="websites" aria-labelledby="websites-title" className="scroll-mt-20 border-t border-white/15 px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="websites-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">Website packages</h2>
        <PersonalWebsitePackage />
        <h3 className="mt-12 text-3xl font-semibold tracking-tight">Business website packages</h3>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Once-off project fees in rand. International projects are quoted in your currency on the discovery call.
        </p>
        <div className="mt-10 grid border-y border-white/20 lg:grid-cols-3 lg:divide-x lg:divide-white/20">
          {websitePackages.map((tier) => (
            <article key={tier.name} className="flex flex-col border-white/20 py-9 not-first:border-t lg:px-8 lg:not-first:border-t-0 lg:first:pl-0 lg:last:pr-0">
              <h4 className="text-2xl font-semibold">{tier.name}</h4>
              <p className="mt-1 text-muted-foreground">{tier.audience}</p>
              <p className="mt-6">
                <span className="text-5xl font-semibold tracking-tight tabular-nums">{tier.price}</span>
                <span className="ml-2 text-muted-foreground">once-off</span>
              </p>
              <p className="mt-4 text-foreground/80">{tier.summary}</p>
              <ul className="mt-6 mb-8 list-disc space-y-2 pl-5 text-foreground/80 marker:text-primary">
                {tier.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <ProjectBriefLink placement={`website_pricing_${tier.name.toLowerCase()}`} label={`Enquire about ${tier.name}`} className={`mt-auto ${secondaryButton}`} />
            </article>
          ))}
        </div>

        <h4 className="mt-14 text-2xl font-semibold">Paid in three milestones</h4>
        <ol className="mt-6 grid gap-6 sm:grid-cols-[2fr_1fr_1fr] sm:gap-2">
          {websitePaymentTerms.map(({ share, when }) => (
            <li key={when} className="border-t-4 border-primary pt-4">
              <span className="block text-2xl font-semibold tabular-nums">{share}</span>
              <span className="text-muted-foreground">{when}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
