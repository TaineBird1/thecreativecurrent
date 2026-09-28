import { Pricing as PricingSection } from "./sections/Pricing";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";
import { useSEO } from "../../lib/seo";

export function Pricing() {
  useSEO({
    title: "Pricing — Web Design Packages | The Creative Current",
    description:
      "Web design packages for Durban businesses, tailored to your project. Compare our packages and contact us for a custom quote.",
  });

  return (
    <>
      <PricingSection />
      <Faq />
      <Contact />
    </>
  );
}
