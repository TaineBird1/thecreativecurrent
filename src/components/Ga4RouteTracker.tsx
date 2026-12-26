import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { shouldEnableProductionAnalytics } from "../lib/productionAnalytics";

/**
 * GA4 records the first page view from `initGa4()`. This app is a
 * client-side router, so later navigations never reload that snippet — send
 * a page_view when the path changes. Query strings are omitted so invoice
 * view tokens never reach Google Analytics.
 */
export function Ga4RouteTracker() {
  const location = useLocation();
  const lastPath = useRef(location.pathname);

  useEffect(() => {
    if (lastPath.current === location.pathname) return;
    lastPath.current = location.pathname;

    if (!shouldEnableProductionAnalytics()) return;

    const pageLocation = `${window.location.origin}${location.pathname}`;

    window.gtag?.("event", "page_view", {
      page_path: location.pathname,
      page_location: pageLocation,
      page_title: document.title,
    });
  }, [location.pathname]);

  return null;
}
