import { trackSiteEvent } from "../../lib/siteEvents";
import { aiTeamPages, type AiTeamMode, type Currency } from "./content";

type AiTeamEvent =
  | { name: "ai_team_currency_toggle"; currency: Currency }
  | { name: "ai_team_estimator_start" }
  | { name: "ai_team_estimator_complete" }
  | { name: "ai_team_discovery_call_click"; placement: "hero" | "pricing" | "footer" };

export function trackAiTeamEvent(mode: AiTeamMode, { name, ...details }: AiTeamEvent) {
  trackSiteEvent(name, { industry: mode, page_path: aiTeamPages[mode].path, ...details });
}
