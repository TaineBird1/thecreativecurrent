import type { NicheKey } from "./niches.js";

export const prospectSources = ["places_api", "manual"] as const;
export type ProspectSource = (typeof prospectSources)[number];

export const prospectStatuses = [
  "new",
  "drafted",
  "approved",
  "sent",
  "replied",
  "won",
  "lost",
  // Call-first states. Neither is an outcome -- both mean "tried, try again".
  // "Not interested" reuses 'lost' rather than adding a synonym for it.
  "no_answer",
  "callback",
] as const;
export type ProspectStatus = (typeof prospectStatuses)[number];

/** Statuses that put a lead in the calling queue rather than the email flow. */
export const callQueueStatuses: ProspectStatus[] = ["new", "no_answer", "callback"];

export const prospectReasons = ["no_website", "poor_website"] as const;
export type ProspectReason = (typeof prospectReasons)[number];

// Deterministic outcome of the site check in api/_lib/websiteHealth.ts.
// Declared here rather than there because api/*.ts already imports from
// src/lib/*, and this union is shared by the API handlers and the admin UI.
// Anything other than "live" means the site is broken rather than merely
// dated -- a concrete, verifiable defect to open an outreach email with.
export const websiteHealthStates = [
  "live",
  "dns_failure",
  "connection_refused",
  "tls_error",
  "http_error",
  "parked",
  "builder_subdomain",
  "timeout",
] as const;
export type WebsiteHealth = (typeof websiteHealthStates)[number];

// Short labels for the admin UI, so a result reads as a defect rather than
// an error code.
export const websiteHealthLabel: Record<WebsiteHealth, string> = {
  live: "Live",
  dns_failure: "Domain dead",
  connection_refused: "Server not responding",
  tls_error: "HTTPS broken",
  http_error: "Returns an error",
  parked: "Placeholder page",
  builder_subdomain: "No own domain",
  timeout: "Times out",
};

export const prospectStatusTone: Record<ProspectStatus, "neutral" | "primary" | "success" | "warning"> = {
  new: "neutral",
  drafted: "warning",
  approved: "primary",
  sent: "success",
  replied: "success",
  won: "success",
  lost: "neutral",
  no_answer: "neutral",
  callback: "warning",
};

export type Prospect = {
  id: number;
  business_name: string;
  category: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  maps_url: string | null;
  place_id: string | null;
  source: ProspectSource;
  status: ProspectStatus;
  draft_subject: string | null;
  draft_body: string | null;
  notes: string | null;
  sent_at: string | null;
  created_at: string;
  website: string | null;
  page_speed_score: number | null;
  reason: ProspectReason;
  /** Recipient-facing phrasing of the fault found on their site, if any. */
  email_defect: string | null;
  /** Set once a follow-up has gone out. Non-null means no further contact. */
  followed_up_at: string | null;
  call_notes: string | null;
  last_called_at: string | null;
  call_attempts: number;
  /** Set by api/check-replies.ts when a reply is matched to this prospect. */
  reply_body: string | null;
  reply_received_at: string | null;
  /** The reply's RFC 822 Message-ID, so a sent response threads correctly. */
  reply_message_id: string | null;
  ai_suggested_reply: string | null;
  reply_sent_at: string | null;
  /** Tri-state triage flag, independent of `status` -- null = undecided. */
  interested: boolean | null;
  /** Google Places photo_reference. Render via /api/prospects-search?ref=... */
  photo_reference: string | null;
  // Guest house qualification inputs. Null until verified from the property's
  // own listing -- Places cannot supply them. Everything derived from these
  // (commission, tier, value ratio, grade) lives in src/lib/niches.ts and
  // is deliberately not stored, so one assumption change moves every figure.
  rooms: number | null;
  sleeps: number | null;
  nightly_rate: number | null;
  /** Real occupancy as a fraction, from the owner. Null = use the assumption. */
  occupancy: number | null;
  /** Real share of bookings via OTA, from the owner. Null = use the assumption. */
  ota_share: number | null;
  // --- Multi-niche. See src/lib/niches.ts for what each track means. ---
  niche: NicheKey;
  /** Trade niches: what one job is worth, and how often they land. */
  job_value: number | null;
  jobs_per_month: number | null;
  /** Lead-buying niches: what they already pay per lead. From THEM, not us. */
  cost_per_lead: number | null;
  leads_per_month: number | null;
  /** Agency partners: their retail price and how much work they can feed. */
  their_retail_price: number | null;
  builds_per_month: number | null;
};

/**
 * How long to wait after the first email before a follow-up is offered.
 * Shared so the review page and the send endpoint can never disagree about
 * who is eligible -- the UI listing someone the API then refuses would look
 * like a bug and invite retrying.
 */
export const FOLLOW_UP_AFTER_DAYS = 7;

/**
 * Defaults for the send caps in api/_lib/sendGuard.ts, shared so the review
 * page can show remaining headroom before you click rather than only
 * discovering the limit in the skipped list afterwards.
 *
 * The server reads OUTREACH_MAX_PER_DAY / OUTREACH_MAX_PER_BATCH from the
 * environment and only falls back to these, so if either is overridden there
 * the number shown in the UI is the default rather than the live value. The
 * endpoint is always the authority; this is a guide.
 */
export const DEFAULT_MAX_PER_DAY = 20;
export const DEFAULT_MAX_PER_BATCH = 10;

export type SavedSearch = {
  id: number;
  category: string;
  location: string;
  created_at: string;
};

export type ProspectSearchResult = {
  placeId: string;
  businessName: string;
  phone: string | null;
  address: string | null;
  mapsUrl: string | null;
  hasWebsite: boolean;
  website: string | null;
  pageSpeedScore: number | null;
  isPoorWebsite: boolean;
  email: string | null;
  priceLevel: number | null;
  websiteHealth: WebsiteHealth | null;
  websiteHealthDetail: string | null;
  photoReference: string | null;
};

export type ProspectSearchApiResponse =
  | { ok: true; results: ProspectSearchResult[] }
  | { ok: false; error: string };

export type ProspectSendApiResponse =
  | { ok: true; prospect: Prospect }
  | { ok: false; error: string };

export type ProspectDraftApiResponse =
  | { ok: true; prospect: Prospect; aiGenerated: boolean }
  | { ok: false; error: string };

export type ProspectRunApiResponse =
  | {
      ok: true;
      created: number;
      searchesRun: number;
      errors: string[];
      /** `sendable` = an email was found, so it carries a draft; otherwise it is a call-first lead. */
      newLeads: { businessName: string; category: string; sendable: boolean }[];
    }
  | { ok: false; error: string };

export type ProspectBulkSendApiResponse =
  | { ok: true; sent: number[]; skipped: { id: number; reason: string }[] }
  | { ok: false; error: string };

export type CheckRepliesApiResponse =
  | { ok: true; checked: number; matched: number; errors: string[] }
  | { ok: false; error: string };
