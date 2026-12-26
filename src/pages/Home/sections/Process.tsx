const tracks = [
  {
    title: "Your website",
    duration: "6–12 weeks, depending on scope",
    steps: [
      { title: "Discovery", detail: "We agree the goal, scope and fixed fee. A 50% deposit starts the work." },
      { title: "Design and build", detail: "You see the real site early and comment as it takes shape." },
      { title: "Staging sign-off", detail: "You test everything on a private link. 25% is due when you approve it." },
      { title: "Launch", detail: "The final 25% is due before we go live. Post-launch support or a care plan takes it from there." },
    ],
  },
  {
    title: "Your AI Team",
    duration: "Live within 10 business days of your kickoff call",
    steps: [
      { title: "Discovery call", detail: "In 15 minutes we find where leads go cold and which team fits." },
      { title: "Setup", detail: "A 30-minute kickoff call starts the 10 days. We load your services, prices, tone and rules. There is nothing technical for you to do." },
      { title: "Your review", detail: "You check sample drafts and quotes, and we correct what isn’t right." },
      { title: "Go live", detail: "Month 1 starts today, not before. You approve drafts and get the digest every Friday." },
    ],
  },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="border-t border-white/15 px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="process-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">How it runs</h2>
        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-16">
          {tracks.map(({ title, duration, steps }) => (
            <div key={title}>
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-1 text-primary">{duration}</p>
              <ol className="mt-7">
                {steps.map((step, index) => (
                  <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                    {index < steps.length - 1 && (
                      <span aria-hidden="true" className="absolute top-9 bottom-0 left-4.5 w-px bg-white/25" />
                    )}
                    <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-sm font-semibold">
                      {index + 1}
                    </span>
                    <div className="pt-1">
                      <h4 className="text-lg font-semibold">{step.title}</h4>
                      <p className="mt-1 text-muted-foreground">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
