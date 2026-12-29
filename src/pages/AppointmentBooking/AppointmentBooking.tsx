import { BookCallLink, ProjectBriefLink } from "../../components/CtaLinks";
import { PageIntro } from "../../components/PageIntro";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";
import { Faq } from "./sections/Faq";

export function AppointmentBooking() {
  useSEO(PAGE_SEO["/appointment-booking"]);

  return (
    <>
      <PageIntro title="Book a 15-minute discovery call">
        <p>
          Pick a time that suits you. We’ll look at how enquiries reach you today, where they go cold, and which package
          fits. If none does, we’ll say so.
        </p>
        <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
          <BookCallLink placement="booking_website" />
          <BookCallLink ai placement="booking_ai" />
          <ProjectBriefLink placement="booking" />
        </div>
      </PageIntro>
      <Faq />
    </>
  );
}
