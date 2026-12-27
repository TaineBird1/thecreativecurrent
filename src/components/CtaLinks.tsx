import { aiDiscoveryCallUrl, discoveryCallUrl, projectBriefUrl } from "../data/links";
import { trackSiteEvent } from "../lib/siteEvents";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full px-4 py-3 text-center sm:px-6 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
export const primaryButton = `${base} bg-primary text-primary-foreground hover:bg-white`;
export const secondaryButton = `${base} border border-white/35 text-foreground hover:border-primary hover:text-primary`;

type CtaProps = {
  /** Where on the page the link sits, for analytics. */
  placement: string;
  ai?: boolean;
  /** Overrides the default analytics event. */
  onClick?: () => void;
  className?: string;
};

export function BookCallLink({ placement, onClick, className = primaryButton, ai = false, label }: CtaProps & { label?: string }) {
  return (
    <a
      href={ai ? aiDiscoveryCallUrl : discoveryCallUrl}
      target="_blank"
      rel="noopener"
      onClick={onClick ?? (() => trackSiteEvent(ai ? "ai_team_discovery_call_click" : "discovery_call_click", { placement }))}
      className={className}
    >
      {label ?? (ai ? "Book a free 15-min AI call" : "Book a free 15-min website call")}
    </a>
  );
}

export function ProjectBriefLink({ placement, onClick, className = secondaryButton }: CtaProps) {
  return (
    <a
      href={projectBriefUrl}
      onClick={onClick ?? (() => trackSiteEvent("project_brief_click", { placement }))}
      className={className}
    >
      Submit Project Brief
    </a>
  );
}
