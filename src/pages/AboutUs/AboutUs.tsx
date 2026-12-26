import { BookCallLink, ProjectBriefLink } from "../../components/CtaLinks";
import { CurrentRings } from "../../components/CurrentRings";
import { LiveProofCards } from "../../components/LiveProofCards";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";

const principles = [
  { title: "You approve what goes out", detail: "AI drafts. People decide. No agent we run messages your customers on its own." },
  { title: "Prices are public", detail: "Our packages and their terms are on the pricing page, so the first call can be about your business." },
  { title: "We run what we build", detail: "Launch is the start of the job. Care plans and managed AI Teams mean the same studio stays on it." },
];

export function AboutUs() {
  useSEO(PAGE_SEO["/about-us"]);

  return (
    <>
      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-10 md:py-32">
        <CurrentRings />
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-4xl text-5xl leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-7xl">
            A founder-led studio in Durban
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed xl:max-w-[32rem] text-foreground/85">
            The Creative Current builds websites and managed AI Agents for businesses in South Africa, the UK and
            beyond. A good site brings enquiries in, but someone still has to answer them quickly, quote them and follow
            up. We build both halves, and keep running them after launch.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookCallLink placement="about" />
            <ProjectBriefLink placement="about" />
          </div>
        </div>
      </section>
      <section aria-labelledby="principles-title" className="bg-white px-6 py-20 text-black sm:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 id="principles-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">How we work</h2>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {principles.map(({ title, detail }) => (
              <div key={title} className="border-t-2 border-black pt-4">
                <dt className="text-xl font-semibold">{title}</dt>
                <dd className="mt-2 text-black/70">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <LiveProofCards />
    </>
  );
}
