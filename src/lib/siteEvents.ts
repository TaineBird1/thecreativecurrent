import { capturePostHogEvent } from "./posthog";
import { shouldEnableProductionAnalytics } from "./productionAnalytics";

/** Send one conversion event to GA4 and PostHog. No-op off the live hostnames. */
export function trackSiteEvent(name: string, details: Record<string, string> = {}) {
  if (!shouldEnableProductionAnalytics()) return;
  const properties = { page_path: window.location.pathname, ...details };
  window.gtag?.("event", name, properties);
  capturePostHogEvent(name, properties);
}
