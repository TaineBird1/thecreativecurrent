import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * GA4 records the first page view from the snippet in index.html. This app is
 * a client-side router, so later navigations never reload that snippet — send
 * a page_view when the path changes. Query strings are omitted so invoice
 * view tokens never reach Google Analytics.
 */
export function Ga4RouteTracker() {
  const location = useLocation();
  const isFirstView = useRef(true);

  useEffect(() => {
    if (isFirstView.current) {
      isFirstView.current = false;
      return;
    }

    const pageLocation = `${window.location.origin}${location.pathname}`;

    window.gtag?.("event", "page_view", {
      page_path: location.pathname,
      page_location: pageLocation,
      page_title: document.title,
    });
  }, [location.pathname]);

  return null;
}
