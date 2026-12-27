import { initGa4 } from "./lib/ga4";
import { initPostHog, capturePostHogPageview } from "./lib/posthog";
import { trackSiteEvent } from "./lib/siteEvents";
import { shouldEnableProductionAnalytics } from "./lib/productionAnalytics";

if (shouldEnableProductionAnalytics()) {
  initGa4();
  initPostHog(true);
  capturePostHogPageview(location.pathname);
  // Retain the existing public website's monitoring and first-party activity tracking.
  for (const [src, attribute, value] of [
    ["https://tr.vitalsentinel.com/rum.js", "data-key", "c5d842aa-7efd-4db1-948e-d838e7019227"],
    ["https://tr.vitalsentinel.com/analytics.js", "data-key", "c5d842aa-7efd-4db1-948e-d838e7019227"],
    ["/track.js", "data-site", "fb09d46b-37be-4fa3-a580-f95f2c61798b"],
  ]) {
    const trackingScript = document.createElement("script");
    trackingScript.src = src;
    trackingScript.setAttribute(attribute, value);
    trackingScript.async = true;
    document.body.appendChild(trackingScript);
  }
  const industry = document.body.dataset.vertical;
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const link = target?.closest("a");
    const button = target?.closest("button");
    if (link?.href.startsWith("https://cal.com/")) {
      const placement = link.closest("header") ? "header" : link.closest(".hero,.landing-hero") ? "hero" : link.closest("footer,.closing,.landing-cta") ? "footer" : "content";
      trackSiteEvent("discovery_call_click", { placement });
      if (link.dataset.booking === "ai") trackSiteEvent("ai_team_discovery_call_click", { ...(industry ? { industry } : {}), placement });
    }
    if (link?.dataset.brief !== undefined) trackSiteEvent("project_brief_click", { placement: link.dataset.goal ? "goal_picker" : "content", ...(link.dataset.goal ? { goal: link.dataset.goal } : {}) });
    if (link?.href.endsWith("/creative-current-ai-teams-packages.pdf")) trackSiteEvent("ai_team_pdf_click");
    if (button?.dataset.market) trackSiteEvent("ai_team_currency_toggle", { currency: ({ za: "ZAR", uk: "GBP", us: "USD" } as Record<string, string>)[button.dataset.market] ?? "ZAR", ...(industry ? { industry } : {}) });
  });
  document.querySelectorAll<HTMLFormElement>("[data-estimator] form").forEach((form) => {
    form.addEventListener("focusin", () => trackSiteEvent("ai_team_estimator_start", industry ? { industry } : {}), { once: true });
    form.addEventListener("submit", () => {
      if (form.checkValidity()) trackSiteEvent("ai_team_estimator_complete", industry ? { industry } : {});
    });
  });
}
