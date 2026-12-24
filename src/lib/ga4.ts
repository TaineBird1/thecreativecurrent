import { shouldEnableProductionAnalytics } from "./productionAnalytics";

const DEFAULT_GA_MEASUREMENT_ID = "G-ZFKZE3V96V";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

function gaMeasurementId(): string {
  return import.meta.env.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_MEASUREMENT_ID;
}

/** Drop invoice view tokens (`?t=`) so they never reach Google Analytics. */
function sanitizedPageLocation(): string {
  const url = new URL(window.location.href);
  url.searchParams.delete("t");
  return url.toString();
}

/**
 * Load and configure GA4 on live production hostnames only. The snippet
 * used to live in index.html and fired on every host, including localhost
 * and Vercel previews.
 */
export function initGa4(): void {
  if (initialized) return;
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (!shouldEnableProductionAnalytics()) return;

  const measurementId = gaMeasurementId();

  window.dataLayer = window.dataLayer || [];
  // Official gtag snippet pushes the Arguments object, not a rest array.
  window.gtag = function gtag() {
    window.dataLayer!.push(arguments);
  };

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    page_location: sanitizedPageLocation(),
  });

  initialized = true;
}
