import { Link } from "react-router-dom";
import { secondaryButton } from "../../../components/CtaLinks";
import { PersonalWebsitePackage } from "../../../components/PersonalWebsitePackage";
import { carePlans, websitePackages } from "../../../data/websitePricing";

export function WebsiteSummary() {
  return (
    <section aria-labelledby="websites-title" className="border-t border-white/15 px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 id="websites-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Websites priced once, not forever
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Fast, mobile-first business sites built to turn visitors into enquiries. You pay once-off in three milestones: a 50%
            deposit, 25% at staging sign-off and 25% before launch.
          </p>
          <Link to="/pricing#websites" className={`mt-8 ${secondaryButton}`}>Compare website packages</Link>
        </div>
        <div>
          <PersonalWebsitePackage summary />
          <ul className="mt-8 border-b border-white/20">
            {websitePackages.map(({ name, summary, price }) => (
              <li key={name} className="grid gap-x-8 gap-y-2 border-t border-white/20 py-6 sm:grid-cols-[1fr_auto]">
                <div>
                  <h3 className="text-2xl font-semibold">{name}</h3>
                  <p className="mt-1 max-w-md text-muted-foreground">{summary}</p>
                </div>
                <p className="sm:text-right">
                  <span className="text-3xl font-semibold tracking-tight tabular-nums">{price}</span>
                  <span className="ml-2 text-muted-foreground sm:ml-0 sm:block">once-off</span>
                </p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 font-semibold">Care plans after launch</h3>
          <ul className="mt-3 space-y-2">
            {carePlans.map(({ name, price }) => (
              <li key={name} className="flex justify-between gap-6 text-foreground/80">
                <span>{name}</span>
                <span className="text-right tabular-nums">{price}/mo</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
