import { ProjectBriefLink } from "../../../components/CtaLinks";
import { carePlans } from "../../../data/websitePricing";

export function Care() {
  return (
    <section id="care" aria-labelledby="care-title" className="scroll-mt-20 bg-white px-6 py-20 text-black sm:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="care-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">Care plans</h2>
        <p className="mt-4 max-w-2xl text-lg text-black/70">
          For after launch, when the site needs to stay fast, secure and useful.
        </p>
        <ul className="mt-10 border-b border-black/20">
          {carePlans.map(({ name, price, summary, features }) => (
            <li key={name} className="grid gap-x-10 gap-y-5 border-t border-black/20 py-8 lg:grid-cols-[1.2fr_1.6fr_auto]">
              <div>
                <h3 className="text-2xl font-semibold">{name}</h3>
                <p className="mt-2 text-black/70">{summary}</p>
              </div>
              <ul className="grid list-disc content-start gap-x-8 gap-y-2 pl-5 text-black/80 sm:grid-cols-2">
                {features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <p className="lg:min-w-56 lg:text-right">
                <span className="text-2xl font-semibold whitespace-nowrap tabular-nums sm:text-3xl">{price}</span>
                <span className="text-black/70">/mo</span>
              </p>
            </li>
          ))}
        </ul>
        <ProjectBriefLink
          placement="care_pricing"
          label="Ask about a care plan"
          className="mt-8 inline-flex min-h-12 items-center rounded-full bg-black px-6 font-semibold text-white transition-colors hover:bg-[#00546a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        />
      </div>
    </section>
  );
}
