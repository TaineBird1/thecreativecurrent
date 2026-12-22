import { Pricing as PricingSection } from "./sections/Pricing";
import { Care } from "./sections/Care";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";
import { useSEO } from "../../lib/seo";

export function Pricing() {
  useSEO({
    title: "Pricing — Web Design Packages | The Creative Current",
    description:
      "Web design packages for Durban businesses from R12,500 once-off, plus monthly care from R950. Compare packages, retainers, and payment terms.",
  });

  return (
    <>
      <PricingSection />
      <Care />
      <Faq />
      <Contact />
    </>
  );
}
