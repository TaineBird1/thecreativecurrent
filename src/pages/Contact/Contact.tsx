import { BookCallLink, ProjectBriefLink, primaryButton } from "../../components/CtaLinks";
import { PageIntro } from "../../components/PageIntro";
import { siteInfo } from "../../data/nav";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";

export function Contact() {
  useSEO(PAGE_SEO["/contact"]);

  return (
    <>
      <PageIntro title="Talk to the people who’ll build it">
        <p>
          Send an enquiry, book a call, or WhatsApp us on{" "}
          <a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">
            {siteInfo.phone}
          </a>
          . We’re in Durban and work Monday to Friday, 9am to 6pm.
        </p>
        <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
          <ProjectBriefLink placement="contact" className={primaryButton} />
          <BookCallLink placement="contact_website" />
          <BookCallLink ai placement="contact_ai" />
        </div>
      </PageIntro>
      <section className="px-6 pb-24 pt-10 sm:px-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-6 sm:p-9">
          <h2 className="text-2xl font-semibold">Prefer to get in touch directly?</h2>
          <p className="mt-3 text-muted-foreground">
            Email <a className="break-all text-primary underline underline-offset-4" href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a> or message us on{" "}
            <a className="text-primary underline underline-offset-4" href={siteInfo.whatsappHref} target="_blank" rel="noopener">WhatsApp</a>.
            No enquiry form is required to book a call or contact us directly.
          </p>
        </div>
      </section>
    </>
  );
}
