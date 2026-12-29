import { ProjectBriefLink, primaryButton } from "../../components/CtaLinks";
import { AiTeamPricing } from "../../components/AiTeamPricing";
import { LeadForm } from "../../components/LeadForm";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";
import { Care } from "./sections/Care";
import { Faq } from "./sections/Faq";
import { Pricing as WebsitePricing } from "./sections/Pricing";

const sections = [
  { href: "#personal-website", label: "Personal Website" },
  { href: "#websites", label: "Websites" },
  { href: "#ai-teams", label: "AI Teams" },
  { href: "#care", label: "Care plans" },
];

export function Pricing() {
  useSEO(PAGE_SEO["/pricing"]);

  return (
    <>
      <section className="border-b border-white/15 px-6 pt-16 pb-12 sm:px-10 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-4xl text-5xl leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-7xl">
            Every price, before you call us
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/80">
            Managed AI Agents on a monthly fee. Websites on a once-off fee. Pair a business website package with an AI Team and the AI setup costs 25% less.
          </p>
          <div className="mt-6"><ProjectBriefLink placement="pricing_intro" className={primaryButton} /></div>
          <nav aria-label="On this page" className="mt-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {sections.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="inline-block py-2 font-semibold text-primary underline underline-offset-8 hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <WebsitePricing />
      <AiTeamPricing />
      <Care />
      <Faq />
      <LeadForm id="pricing-get-in-touch" source="pricing" />
    </>
  );
}
