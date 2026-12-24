import { Pricing as PricingSection } from "./sections/Pricing";
import { Care } from "./sections/Care";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";

export function Pricing() {
  useSEO(PAGE_SEO["/pricing"]);

  return (
    <>
      <PricingSection />
      <Care />
      <Faq />
      <Contact />
    </>
  );
}
