import { useSEO } from "../../../lib/seo";
import { ClinicHeader } from "./sections/ClinicHeader";
import { ConceptBanner } from "./sections/ConceptBanner";
import { Consult } from "./sections/Consult";
import { DemoFooter } from "./sections/DemoFooter";
import { Hero } from "./sections/Hero";
import { MobileCtaBar } from "./sections/MobileCtaBar";
import { RebuildProof } from "./sections/RebuildProof";
import { Treatments } from "./sections/Treatments";

export function SandtonAestheticStudio() {
  useSEO({
    title: "Design Concept Preview — Sandton Aesthetic Studio | The Creative Current",
    description:
      "Unlisted design concept preview prepared by The Creative Current. This is not Sandton Aesthetic Studio’s official website.",
    noindex: true,
  });

  return (
    <div className="min-h-screen bg-[#f7f2eb] font-sans text-[#2a231c] [color-scheme:light]">
      <div className="sticky top-0 z-50">
        <ConceptBanner />
        <ClinicHeader />
      </div>
      <main>
        <Hero />
        <Treatments />
        <RebuildProof />
        <Consult />
      </main>
      <DemoFooter />
      <MobileCtaBar />
    </div>
  );
}
