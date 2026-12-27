import { BookCallLink, ProjectBriefLink } from "../../components/CtaLinks";
import { PageIntro } from "../../components/PageIntro";
import { siteInfo } from "../../data/nav";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";
import { Inquiry } from "./sections/Inquiry";

export function Contact() {
  useSEO(PAGE_SEO["/contact"]);

  return (
    <>
      <PageIntro title="Talk to the people who’ll build it">
        <p>
          Book a call, submit a brief, or WhatsApp us on{" "}
          <a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">
            {siteInfo.phone}
          </a>
          . We’re in Durban and work Monday to Friday, 9am to 6pm.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookCallLink ai placement="contact_ai" />
          <BookCallLink placement="contact_website" />
          <ProjectBriefLink placement="contact" />
        </div>
      </PageIntro>
      <Inquiry />
    </>
  );
}
