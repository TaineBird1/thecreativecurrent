import { Hero } from "./sections/Hero";
import { Inquiry } from "./sections/Inquiry";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";

export function Contact() {
  useSEO(PAGE_SEO["/contact"]);

  return (
    <>
      <Hero />
      <Inquiry />
    </>
  );
}
