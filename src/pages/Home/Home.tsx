import { AiTeamPricing } from "../../components/AiTeamPricing";
import { LeadForm } from "../../components/LeadForm";
import { LiveProofCards } from "../../components/LiveProofCards";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";
import { Hero } from "./sections/Hero";
import { Industries } from "./sections/Industries";
import { Process } from "./sections/Process";
import { WebsiteSummary } from "./sections/WebsiteSummary";

export function Home() {
  useSEO(PAGE_SEO["/"]);

  return (
    <>
      <Hero />
      <Industries />
      <AiTeamPricing />
      <WebsiteSummary />
      <LiveProofCards />
      <Process />
      <LeadForm id="get-in-touch" source="home" />
    </>
  );
}
