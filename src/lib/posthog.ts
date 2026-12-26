import posthog from "posthog-js";
import type { CaptureResult, Properties } from "posthog-js";
import { shouldEnableProductionAnalytics } from "./productionAnalytics";

const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY;
const POSTHOG_HOST = import.meta.env.VITE_POSTHOG_HOST;

let initialized = false;
let lastPageviewKey: string | null = null;

const URL_PROPERTY_KEYS = [
  "$current_url",
  "$referrer",
  "$initial_current_url",
  "$initial_referrer",
  "$session_entry_url",
  "$session_entry_referrer",
  "$external_click_url",
] as const;

/** Drop invoice view tokens (`?t=`) from a URL or query string. */
export function stripInvoiceViewToken(raw: string): string {
  if (!raw || !raw.includes("t=")) return raw;

  try {
    if (raw.startsWith("?") || (!raw.includes("://") && raw.includes("=") && !raw.startsWith("/"))) {
      const hadPrefix = raw.startsWith("?");
      const params = new URLSearchParams(hadPrefix ? raw.slice(1) : raw);
      if (!params.has("t")) return raw;
      params.delete("t");
      const next = params.toString();
      if (!next) return "";
      return hadPrefix ? `?${next}` : next;
    }

    const url = new URL(raw, window.location.origin);
    if (!url.searchParams.has("t")) return raw;
    url.searchParams.delete("t");

    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      return url.toString();
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return raw;
  }
}

function sanitizeUrlProperties(properties: Properties | undefined): void {
  if (!properties) return;

  for (const key of URL_PROPERTY_KEYS) {
    const value = properties[key];
    if (typeof value === "string") {
      properties[key] = stripInvoiceViewToken(value);
    }
  }

  if (typeof properties.$search === "string") {
    properties.$search = stripInvoiceViewToken(properties.$search);
  }
}

function sanitizeCapture(event: CaptureResult): CaptureResult | null {
  sanitizeUrlProperties(event.properties);
  sanitizeUrlProperties(event.$set);
  sanitizeUrlProperties(event.$set_once);
  return event;
}

export function sanitizedPageUrl(): string {
  const url = new URL(window.location.href);
  url.searchParams.delete("t");
  return url.toString();
}

/**
 * Start PostHog when both Vite env vars are present. Missing config is a
 * no-op so local builds without the key still succeed. Also skipped off
 * the live production hostnames and in automated browsers.
 */
export function initPostHog(briefPrivacyMode = false): void {
  if (initialized) return;
  if (!shouldEnableProductionAnalytics()) return;
  if (!POSTHOG_KEY || !POSTHOG_HOST) return;

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    defaults: "2026-08-30",
    // SPA navigations are captured by PostHogRouteTracker so invoice
    // `?t=` tokens can be stripped the same way Ga4RouteTracker does.
    capture_pageview: false,
    capture_pageleave: true,
    ...(briefPrivacyMode ? { autocapture: false, disable_session_recording: true } : {}),
    before_send: sanitizeCapture,
  });
  posthog.register({ site: "thecreativecurrent" });
  initialized = true;
}

export function capturePostHogPageview(pathname: string): void {
  if (!initialized) return;
  if (lastPageviewKey === pathname) return;
  lastPageviewKey = pathname;

  posthog.capture("$pageview", {
    $current_url: sanitizedPageUrl(),
  });
}

export function capturePostHogEvent(name: string, properties: Properties): void {
  if (!initialized) return;
  posthog.capture(name, properties);
}
