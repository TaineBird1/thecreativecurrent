const PRODUCTION_ANALYTICS_HOSTS = new Set([
  "www.thecreativecurrent.co.za",
  "thecreativecurrent.co.za",
]);

/**
 * True only for the live production hostnames. Localhost, loopback,
 * Vercel preview URLs, and every other host return false.
 */
export function isProductionAnalyticsHost(hostname: string): boolean {
  return PRODUCTION_ANALYTICS_HOSTS.has(hostname.trim().toLowerCase());
}

/**
 * Client-only gate for GA4 and PostHog. Safe to call during SSR: missing
 * `window` / `navigator` returns false instead of throwing. Automated
 * browsers (`navigator.webdriver`) never send production analytics.
 */
export function shouldEnableProductionAnalytics(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  if (navigator.webdriver) {
    return false;
  }
  return isProductionAnalyticsHost(window.location.hostname);
}
