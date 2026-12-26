import { Link } from "react-router-dom";
import { aiTeamPages } from "../../AiTeams/content";

export function Industries() {
  return (
    <section aria-labelledby="industries-title" className="bg-white px-6 py-20 text-black sm:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="industries-title" className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Built first for businesses where the fastest reply wins the job
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          {Object.values(aiTeamPages).map(({ path, label, summary, uses }) => (
            <article key={path} className="flex flex-col">
              <h3 className="text-3xl font-semibold tracking-tight">{label}</h3>
              <p className="mt-3 text-lg text-black/70">{summary}</p>
              <dl className="mt-6 mb-8 space-y-4">
                {uses.map(({ title, detail }) => (
                  <div key={title} className="border-t border-black/20 pt-4">
                    <dt className="font-semibold">{title}</dt>
                    <dd className="mt-1 text-black/70">{detail}</dd>
                  </div>
                ))}
              </dl>
              <Link
                to={path}
                className="mt-auto inline-flex min-h-12 items-center justify-center self-start rounded-full bg-black px-6 font-semibold text-white transition-colors hover:bg-[#00546a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                See AI Teams for {label}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
