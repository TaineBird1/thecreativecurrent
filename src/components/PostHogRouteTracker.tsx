import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { capturePostHogPageview } from "../lib/posthog";

/**
 * PostHog's automatic pageview only covers the first load. This app is a
 * client-side router, so send a $pageview when the path changes. Invoice
 * view tokens are stripped from `$current_url` so they never reach PostHog.
 */
export function PostHogRouteTracker() {
  const location = useLocation();

  useEffect(() => {
    capturePostHogPageview(location.pathname);
  }, [location.pathname]);

  return null;
}
