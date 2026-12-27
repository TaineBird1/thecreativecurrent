import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { siteInfo } from "../data/nav";
import { responseTime } from "../data/siteCopy";
import { useLeadSubmit } from "../hooks/useLeadSubmit";
import { BookCallLink, ProjectBriefLink, primaryButton } from "./CtaLinks";

const services = [
  "Website",
  "AI Team",
  "Website + AI Team Launch Bundle",
  "Website care plan",
  "Not sure yet",
];

const fieldClass =
  "mt-2 block min-h-12 w-full rounded-lg border border-white/30 bg-black px-4 py-3 text-base text-foreground placeholder:text-foreground/50 focus:border-primary focus:outline-2 focus:outline-primary";

type LeadFormProps = {
  id: string;
  source: "home" | "pricing";
};

export function LeadForm({ id, source }: LeadFormProps) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service_type: "", start_date: "", details: "", honeypot: "" });
  const [newsletter, setNewsletter] = useState(false);
  const { submit, isSubmitting, error, success } = useLeadSubmit();

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const { details, ...fields } = form;
    await submit({ source, ...fields, newsletter, ...(source === "home" ? { description: details } : { message: details }) });
  }

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-white/15 px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2 id={`${id}-title`} className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Tell us where the leads go cold
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            In 15 minutes we’ll tell you whether you need a website, an AI Team or both, and what it will cost.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:items-start">
            <BookCallLink ai placement={`${source}_form_ai`} />
            <BookCallLink placement={`${source}_form_website`} />
            <ProjectBriefLink placement={`${source}_form`} />
          </div>
          <p className="mt-8 text-muted-foreground">
            Prefer to message? WhatsApp{" "}
            <a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">
              {siteInfo.phone}
            </a>
            , Monday to Friday, 9am to 6pm.
          </p>
        </div>

        {success ? (
          <div role="status" className="self-start rounded-3xl border border-primary/60 bg-card p-8 sm:p-10">
            <p className="text-2xl font-semibold">Message received</p>
            <p className="mt-2 text-muted-foreground">Thanks. {responseTime}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative rounded-3xl border border-border bg-card p-6 sm:p-9">
            <input
              type="text"
              name="honeypot"
              value={form.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] size-0 opacity-0"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="font-medium">
                Full name
                <input name="name" type="text" required minLength={2} maxLength={80} autoComplete="name" value={form.name} onChange={handleChange} className={fieldClass} />
              </label>
              <label className="font-medium">
                Email address
                <input name="email" type="email" required pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$" autoComplete="email" value={form.email} onChange={handleChange} className={fieldClass} />
              </label>
              <label className="font-medium">
                Phone (optional)
                <input name="phone" type="tel" pattern="^[0-9+\s\(\)\-]{7,20}$" title="7 to 20 digits. Spaces, brackets, + and - are fine." autoComplete="tel" value={form.phone} onChange={handleChange} className={fieldClass} />
              </label>
              <label className="font-medium">
                What do you need?
                <select name="service_type" required value={form.service_type} onChange={handleChange} className={fieldClass}>
                  <option value="">Choose one</option>
                  {services.map((service) => <option key={service}>{service}</option>)}
                </select>
              </label>
              <label className="font-medium sm:col-span-2">
                Target start date (optional)
                <input name="start_date" type="date" value={form.start_date} onChange={handleChange} className={fieldClass} />
              </label>
              <label className="font-medium sm:col-span-2">
                About your business and what you want to fix
                <textarea name="details" required rows={5} value={form.details} onChange={handleChange} className={fieldClass} />
              </label>
            </div>
            <label className="mt-5 flex items-start gap-3 text-foreground/80">
              <input type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} className="mt-1 size-4 shrink-0 accent-primary" />
              Send me occasional emails about websites and AI Agents
            </label>
            {error && <p role="alert" className="mt-5 text-red-400">{error}</p>}
            <button type="submit" disabled={isSubmitting} className={`mt-6 w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${primaryButton}`}>
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
            <p className="mt-4 text-sm text-muted-foreground">
              We use these details to reply to you. Read our{" "}
              <Link to="/privacy" className="underline underline-offset-4 hover:text-primary">Privacy Policy</Link>.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
