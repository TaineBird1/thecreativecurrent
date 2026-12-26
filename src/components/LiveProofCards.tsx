const projects = [
  {
    name: "Champagne Holidays",
    href: "https://champagneholidays.com/",
    description: "Ski holiday planning for travellers from South Africa.",
  },
  {
    name: "Cervinia Travel Services",
    href: "https://www.cerviniatravelservices.com/",
    description: "Ski holiday services in Cervinia, including accommodation, transfers and equipment hire.",
  },
];

export function LiveProofCards() {
  return (
    <section aria-labelledby="live-proof-title" className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-10">
      <h2 id="live-proof-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
        See the live websites
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.map(({ name, href, description }) => (
          <a
            key={name}
            href={href}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="mt-2 mb-5 text-muted-foreground">{description}</p>
            <span className="mt-auto text-sm font-semibold text-primary">
              Visit website <span aria-hidden="true">↗</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
