import { LegalLayout, LegalSection } from "../../components/LegalLayout";
import { siteInfo } from "../../data/nav";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";

export function Privacy() {
  useSEO(PAGE_SEO["/privacy"]);

  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="27 December 2026"
      intro={`This policy explains what personal information ${siteInfo.name} collects through this website, why we collect it, and how it's handled. For privacy requests, contact us using the details below.`}
    >
      <LegalSection heading="Information We Collect">
        <p>When you submit one of our contact or enquiry forms, we collect the information you provide, which may include:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Your name, email address, and phone number</li>
          <li>Your company or business name</li>
          <li>The type of service you're interested in and details about your project</li>
          <li>Any dates, files, or additional messages you choose to share</li>
        </ul>
        <p>
          On our multi-step enquiry form, we save your details once you have entered a valid name, email address and
          phone number, even if you leave before pressing Submit. We use them only to follow up on that enquiry. Ask us
          to delete them at any time.
        </p>
        <p>
          When you book a call through Cal.com, that service handles your booking information. Project briefs are submitted through Tally, which processes the information you enter so we can respond to your enquiry. The estimator uses example values in your browser and does not send a quote or collect payment.
        </p>
        <p>
          We also collect usage data, such as pages viewed, links clicked, approximate location, device and browser
          type, and how fast pages load. See "Cookies & Analytics" below.
        </p>
      </LegalSection>

      <LegalSection heading="How We Use Your Information">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>To respond to your enquiry and discuss your project</li>
          <li>To prepare quotes, proposals, and project timelines</li>
          <li>To deliver and manage services for existing clients</li>
          <li>To send you updates related to a project you've engaged us for</li>
          <li>To understand and improve traffic to our own website</li>
        </ul>
        <p>We do not sell your information to third parties, and we only email you newsletters if you have asked for them.</p>
      </LegalSection>

      <LegalSection heading="How We Store & Protect Your Information">
        <p>
          Information submitted through our website’s own forms is stored in a secure, access-controlled database
          (provided by Supabase) and email notifications are sent via a transactional email provider
          (Resend). Project briefs submitted through Tally are handled by Tally. This website itself is hosted on Vercel. Access to your information is limited to
          the people at {siteInfo.name} who need it to respond to you or deliver a service.
        </p>
      </LegalSection>

      <LegalSection heading="Third-Party Service Providers">
        <p>We rely on the following service providers to operate this website and respond to enquiries:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong className="text-foreground">Supabase</strong>: database storage</li>
          <li><strong className="text-foreground">Resend</strong>: transactional email delivery</li>
          <li><strong className="text-foreground">Vercel</strong>: website hosting</li>
          <li><strong className="text-foreground">Google</strong>: Google Analytics 4, web fonts and email</li>
          <li><strong className="text-foreground">PostHog</strong>: product analytics</li>
          <li><strong className="text-foreground">VitalSentinel</strong>: website performance monitoring and analytics</li>
          <li><strong className="text-foreground">Cal.com</strong>: discovery call bookings</li>
          <li><strong className="text-foreground">Tally</strong>: project brief form submissions</li>

          <li><strong className="text-foreground">WhatsApp</strong>: messages, if you choose to contact us there</li>
        </ul>
        <p>Each of these providers has its own privacy and security practices governing how they handle data on our behalf.</p>
        <p>
          Some of these providers store or process information outside South Africa. Where that happens, we rely on the
          grounds POPIA allows for cross-border transfers, including your consent and the provider's own data protection
          commitments.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies & Analytics">
        <p>
          We use Google Analytics 4, PostHog, VitalSentinel and our own analytics script to understand how people use
          this site and to keep it fast. These tools may set cookies or store a randomly generated identifier in your
          browser. We do not run advertising on this site.
        </p>
        <p>
          You can block or delete cookies and site storage in your browser settings, or use Google's Analytics opt-out
          browser add-on. The site still works without them.
        </p>
      </LegalSection>

      <LegalSection heading="When We Run an AI Team for Your Business">
        <p>
          If you subscribe to an AI Team, we process your customers' enquiry details on your behalf and on your
          instructions. You remain the responsible party under POPIA and we act as your operator. The details are set
          out in your service agreement.
        </p>
      </LegalSection>

      <LegalSection heading="Data Retention">
        <p>
          We keep information you submit for as long as necessary to respond to your enquiry or
          deliver a service you've engaged us for. You may request that we delete your information
          at any time. See "Your Rights Under POPIA" below.
        </p>
      </LegalSection>

      <LegalSection heading="Your Rights Under POPIA">
        <p>You have the right to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Ask what personal information we hold about you</li>
          <li>Ask us to correct inaccurate information</li>
          <li>Ask us to delete your information</li>
          <li>Object to how we're processing your information, or withdraw your consent</li>
          <li>Lodge a complaint with South Africa's Information Regulator (inforegulator.org.za) if you believe your rights have been infringed</li>
        </ul>
        <p>To exercise any of these rights, contact us using the details below.</p>
      </LegalSection>

      <LegalSection heading="Children's Privacy">
        <p>This website is intended for business use and is not directed at children. We do not knowingly collect personal information from minors.</p>
      </LegalSection>

      <LegalSection heading="Changes to This Policy">
        <p>We may update this policy from time to time. The "Last updated" date at the top of this page reflects the most recent revision.</p>
      </LegalSection>

      <LegalSection heading="Contact Us">
        <p>
          Questions about this policy or your information? Reach us at{" "}
          <a href={`mailto:${siteInfo.email}`} className="text-primary underline underline-offset-4 hover:text-white">
            {siteInfo.email}
          </a>{" "}
          or{" "}
          <a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-white">
            {siteInfo.phone}
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
