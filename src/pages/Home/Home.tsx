import { Link } from "react-router-dom";
import { LiveProofCards } from "../../components/LiveProofCards";
import { aiTeamPages } from "../AiTeams/content";
import { Evolution } from "./sections/Evolution";
import { Expertise } from "./sections/Expertise";
import { Process } from "./sections/Process";
import { Current } from "./sections/Current";
import { Contact } from "./sections/Contact";
import { Calendarbooking } from "./sections/Calendarbooking";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";

export function Home() {
  useSEO(PAGE_SEO["/"]);

  return (
    <>
      <Evolution />
      <Expertise />
      <section className="mx-auto w-full max-w-6xl px-6 pt-14 sm:px-10">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">AI Teams</h2>
        <p className="mt-3 text-muted-foreground">
          All-inclusive AI subscriptions for qualifying leads, preparing quotes and drafting follow-ups.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {Object.values(aiTeamPages).map(({ label, path }) => (
            <Link key={path} to={path} className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-primary hover:border-primary">
              AI Teams for {label}
            </Link>
          ))}
        </div>
      </section>
      <LiveProofCards />
      <Process />
      <Current />
      <Contact />
      <Calendarbooking />
    </>
  );
}
