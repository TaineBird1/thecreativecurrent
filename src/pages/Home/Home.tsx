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
      <Process />
      <Current />
      <Contact />
      <Calendarbooking />
    </>
  );
}
