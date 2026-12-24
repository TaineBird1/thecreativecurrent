import { AboutHero } from "./sections/AboutHero";
import { Mission } from "./sections/Mission";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";

export function AboutUs() {
  useSEO(PAGE_SEO["/about-us"]);

  return (
    <>
      <AboutHero />
      <Mission />
    </>
  );
}
