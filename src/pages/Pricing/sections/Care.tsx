import { Link } from "react-router-dom";

const plans = [
  {
    name: "Essential Care",
    price: "R950",
    cadence: "/mo",
    summary: "Steady upkeep so your site stays current, secure, and online.",
    features: [
      "Content and site updates",
      "Security monitoring",
      "Uptime checks",
      "Regular backups",
    ],
    featured: false,
  },
  {
    name: "Growth Care",
    price: "R2,500",
    cadence: "/mo",
    summary: "Everything in Essential, with faster edits and a monthly performance view.",
    features: [
      "Everything in Essential Care",
      "Priority edits",
      "Performance and SEO check-ins",
      "Monthly analytics reporting",
    ],
    featured: true,
  },
  {
    name: "Partner Retainer",
    price: "R5,500–R9,500",
    cadence: "/mo",
    summary: "Hands-on growth support for brands that keep shipping and converting.",
    features: [
      "Ongoing development",
      "Conversion optimization",
      "New landing pages",
      "Strategy and priority growth support",
    ],
    featured: false,
  },
];

export function Care() {
  return (
    <section className="bg-background px-6 pb-24 pt-8 text-foreground md:px-10 md:pb-32 md:pt-12 lg:px-16 lg:pb-40 lg:pt-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-primary">— Ongoing Care</p>
        <h2 className="font-sans text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Monthly care. <span className="italic text-primary">Lasting presence.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
          After launch, keep your site maintained, measured, and ready to grow. Choose the level of
          support that matches how actively you want to move.
        </p>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-8 md:mt-24 lg:grid-cols-12 lg:gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative lg:col-span-4 ${plan.featured ? "lg:-translate-y-10" : ""}`}
          >
            <div className="relative flex h-full flex-col rounded-lg border border-border/40 bg-card p-8 shadow-lg md:p-10">
              {plan.featured && (
                <span className="absolute -top-3 right-6 rounded-lg bg-primary px-3 py-1 font-sans text-[0.65rem] uppercase tracking-[0.18em] text-primary-foreground shadow-sm">
                  Recommended
                </span>
              )}
              <div className="mb-2">
                <h3 className="font-sans text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  {plan.name}
                </h3>
              </div>
              <div className="mt-8 flex items-baseline gap-1 whitespace-nowrap">
                <span
                  className={`font-sans font-bold italic tracking-tight text-foreground ${
                    plan.price.length > 8 ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"
                  }`}
                >
                  {plan.price}
                </span>
                <span className="font-sans text-sm uppercase tracking-[0.18em] text-muted-foreground">
                  {plan.cadence}
                </span>
              </div>
              <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">{plan.summary}</p>
              <div className="my-8 h-px w-full bg-border" />
              <ul className="flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="font-sans text-lg leading-snug text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <a
                  href="#pricing-get-in-touch"
                  className={`flex h-12 w-full items-center justify-center rounded-lg px-6 font-sans text-xs uppercase tracking-[0.2em] transition-colors ${
                    plan.featured
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border border-primary/30 bg-transparent text-foreground hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  Enquire
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="#pricing-get-in-touch"
          className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 font-sans text-xs uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary/90"
        >
          Request a Care Plan
        </a>
        <Link
          to="/appointment-booking"
          className="inline-flex h-12 items-center justify-center rounded-lg border border-primary/30 px-8 font-sans text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Book a Consultation
        </Link>
      </div>
    </section>
  );
}
