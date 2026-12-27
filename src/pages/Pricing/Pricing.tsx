import { AiTeamPricing } from "../../components/AiTeamPricing";
import { LeadForm } from "../../components/LeadForm";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";
import { Care } from "./sections/Care";
import { Faq } from "./sections/Faq";
import { Pricing as WebsitePricing } from "./sections/Pricing";

const sections = [
  { href: "#websites", label: "Websites" },
  { href: "#personal-website", label: "Personal Website" },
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
            Two services. Clear pricing.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/80">
            Custom websites on a once-off fee. Managed AI teams on a monthly fee. Pair a business website package with Starter or Growth and the AI setup costs 25% less. Managed Website Team has separate setup pricing.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href="#websites" className="flex min-h-28 flex-col justify-between rounded-xl border border-primary p-5 text-primary hover:bg-primary/10"><strong className="text-2xl">Custom websites</strong><span>From R12,500 once-off ↓</span></a>
            <a href="#ai-teams" className="flex min-h-28 flex-col justify-between rounded-xl bg-primary p-5 text-primary-foreground"><strong className="text-2xl">Managed AI teams</strong><span>From R4,500/month ↓</span></a>
          </div>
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
