// The niche registry -- every track The Creative Current sells into, and the
// DIFFERENT arithmetic each one needs.
//
// The mistake this file exists to prevent: assuming every prospect is a guest
// house. They are not. Each niche leaks money in a different shape, so each
// needs its own model of "what is this worth to the client per month" -- but
// they all pass through the SAME rule at the end:
//
//     monthly value to client / monthly fee  >=  2.0
//
// Below that, do not sell the tier. That rule is the only thing that has
// survived every revision of this business, so it is the one thing every
// niche shares.
//
// The four leak types:
//   commission  -- they pay a % to a marketplace (guest houses: OTAs)
//   job_value   -- one extra job a year dwarfs the fee (boreholes, solar C&I)
//   lead_cost   -- they already buy leads; we replace N of them (solar C&I)
//   capacity    -- not a leak at all; we sell build capacity (agency partners)

export const nicheKeys = ["guest_house", "borehole", "solar_ci", "agency_partner"] as const;
export type NicheKey = (typeof nicheKeys)[number];

export type LeakType = "commission" | "job_value" | "lead_cost" | "capacity";

export type Tier = { name: string; fee: number; includes: string };

export type NicheDefinition = {
  key: NicheKey;
  label: string;
  /** Short label for a card chip. */
  chip: string;
  leakType: LeakType;
  /** One line: what we actually sell them. */
  proposition: string;
  /** The opening line that has evidence behind it. */
  opener: string;
  /** What must be true for a prospect to qualify. */
  qualification: string[];
  /** What disqualifies them. */
  disqualify: string[];
  /** Where the prospect list comes from. */
  leadSources: string[];
  /** Build price band in rand. */
  build: { low: number; high: number };
  tiers: Tier[];
  /** The fields the model needs from this prospect, in plain language. */
  needs: string[];
  /** Anything that will get us hurt in this niche. */
  risks: string[];
};

export const NICHES: Record<NicheKey, NicheDefinition> = {
  guest_house: {
    key: "guest_house",
    label: "Guest houses, B&Bs and small lodges",
    chip: "Guest house",
    leakType: "commission",
    proposition:
      "A direct booking channel, and the legal right to undercut the OTA on it. We are the conversion layer on top of their existing booking engine, never a replacement for it.",
    opener:
      "Since August 2024 you're allowed to be cheaper on your own site than on Booking.com — the Competition Commission made them drop the price parity clause. Are you?",
    qualification: [
      "6-20 rooms (below 6 the commission pool is too thin)",
      "Listed on Booking.com, SafariNow, LekkeSlaap or NightsBridge",
      "No website, or one that's slow, not mobile-friendly, or has no working enquiry form",
      "Owner-operated, one decision-maker",
    ],
    disqualify: [
      "Part of a chain or franchise — web is decided at head office",
      "Airbnb-only hosts with 1-2 units",
      "Under 6 rooms and under R800/night",
    ],
    leadSources: [
      "SA-Venues suburb pages — publishes room counts AND nightly rates, the only source that does",
      "SafariNow and LekkeSlaap listings, filtered for no website link",
      "NightsBridge-powered properties — already bought an engine, highest intent",
      "Google Maps profiles with unanswered reviews",
    ],
    build: { low: 9500, high: 14000 },
    tiers: [
      { name: "Essential", fee: 650, includes: "Hosting, security, backups, unlimited small changes, GBP kept current" },
      { name: "Growth", fee: 1100, includes: "+ local SEO, review responses, rate-parity monitoring, monthly enquiry report" },
      { name: "Performance", fee: 1750, includes: "+ seasonal rate and photo campaigns, Google Hotels and metasearch, conversion work" },
    ],
    needs: ["rooms", "nightly rate", "occupancy (ASK — do not assume)", "OTA share (ASK)"],
    risks: [
      "Stats SA measures this segment at 22-24% occupancy, not 50%. Assume 30% at most and ask for the real figure.",
      "NightsBridge sells the actual booking engine at R715-R1,150/mo. Never pitch as a competitor to it.",
      "The 20% shift-to-direct assumption is unevidenced. Replace it with observed results as soon as there are any.",
    ],
  },

  borehole: {
    key: "borehole",
    label: "Borehole drilling and water security",
    chip: "Borehole",
    leakType: "job_value",
    proposition:
      "One extra job a year, from a site that ranks locally and converts. Not a brochure — a lead asset in a trade where 42% of operators have no website at all.",
    opener:
      "Johannesburg is losing 655 million litres a day through failing pipes and Joburg Water has said publicly they're overwhelmed. Are you getting enquiries from that, or is it all word of mouth?",
    qualification: [
      "Operating in Gauteng or Nelson Mandela Bay — where the crisis is structural, not seasonal",
      "No website, or one with no enquiry capture",
      "Does full installations (drilling + casing + pump), not just drilling — higher job value",
      "Owner-operated (96.65% of the sector is)",
    ],
    disqualify: [
      "Mining or geotechnical drilling only — different buyer, procurement-driven",
      "Cape Town-focused — dams at 72%, no restrictions, the urgency pitch is three years out of date",
      "Sub-contractors who don't sell to homeowners directly",
    ],
    leadSources: [
      "Borehole Water Association member listing (bwa.co.za) — note the listing may be enquiry-only, which is itself a pitch",
      "Google Maps by Gauteng suburb — Sandton, Centurion, Midrand, Fourways, Roodepoort",
      "Snupit and Kandua borehole category pages, city by city",
      "saboreholes.co.za directory",
    ],
    build: { low: 12000, high: 20000 },
    tiers: [
      { name: "Essential", fee: 950, includes: "Hosting, security, quote-request form, Google Business Profile, review responses" },
      { name: "Growth", fee: 1750, includes: "+ suburb landing pages, local SEO, quarterly content, call tracking" },
      { name: "Performance", fee: 2900, includes: "+ managed Google Ads, monthly lead reporting, seasonal and crisis-response campaigns" },
    ],
    needs: ["typical job value", "jobs per month", "current monthly lead spend"],
    risks: [
      "Only 358 operators nationally — a small pool. Exhaustible in weeks, so don't burn it with a weak pitch.",
      "The category includes mining and geotech drillers. Verify they do domestic water before calling.",
      "Job value is revenue, not margin. Claim 'one extra job a YEAR covers this', never one a month.",
    ],
  },

  solar_ci: {
    key: "solar_ci",
    label: "Commercial and industrial solar installers",
    chip: "Solar C&I",
    leakType: "lead_cost",
    proposition:
      "An owned lead asset priced against what brokered leads already cost them — and their competitors don't also receive it.",
    opener:
      "Brokered C&I leads run R1,800 to R3,500 each and go to several installers at once. What are you paying per lead at the moment?",
    qualification: [
      "Does commercial or industrial work, NOT residential-only",
      "Currently buying leads or running Google Ads (proves willingness to pay for acquisition)",
      "SAPVIA member or PV GreenCard installer — signals a serious operator, not a bakkie brigade",
      "Deal sizes above R350,000",
    ],
    disqualify: [
      "Residential-only — that market is past peak (2.4GW in 2023 down to 1.6GW in 2025) and Hohm Energy died proving this exact thesis",
      "No commercial references — C&I buyers demand them",
      "Sub-contract installers with no direct sales function",
    ],
    leadSources: [
      "SAPVIA member directory — free, public, categorised by Installer/EPC, with websites and emails",
      "PV GreenCard installer listings",
      "LinkedIn — C&I installers post project completions",
    ],
    build: { low: 15000, high: 28000 },
    tiers: [
      { name: "Essential", fee: 1100, includes: "Hosting, security, enquiry capture, GBP, case study page per project" },
      { name: "Growth", fee: 2200, includes: "+ Section 12B depreciation calculator, sector landing pages, local SEO, lead reporting" },
      { name: "Performance", fee: 3500, includes: "+ managed Google Ads, LinkedIn content, proposal templates, quarterly strategy" },
    ],
    needs: ["cost per brokered lead", "leads bought per month", "average C&I deal size"],
    risks: [
      "Residential solar is contracting. Never pitch residential installers on growth.",
      "Section 12B's 125% accelerated depreciation is a real conversion lever — verify the current SARS position before publishing a calculator.",
      "This buyer is more sophisticated than a guest house owner. Revenue arithmetic won't survive; use their actual lead cost.",
    ],
  },

  agency_partner: {
    key: "agency_partner",
    label: "Agency white-label partners",
    chip: "Agency",
    leakType: "capacity",
    proposition:
      "Build capacity for agencies that have sales but no developers. They keep the client; we keep the margin and never do outreach.",
    opener:
      "I build white-label for a couple of SA agencies. Fixed price, your brand, I never touch your client. Want to try one build and see?",
    qualification: [
      "Has clients and sells websites, but no in-house developer",
      "Design or brand studio, marketing agency, or a freelancer who is oversubscribed",
      "Bills clients R15,000+ per site (so 40-60% of that is worth having)",
      "Somebody there can brief properly — a bad brief costs more than the build pays",
    ],
    disqualify: [
      "Has an in-house dev team — you'd be overflow at best",
      "Wants equity, revenue share or exclusivity instead of paying",
      "Their client relationship looks unstable — you'll wear the churn",
    ],
    leadSources: [
      "SA design and brand studios with a portfolio but no 'development' service page",
      "Marketing and SEO agencies whose site sells websites without showing dev work",
      "Freelance designers on LinkedIn posting about being at capacity",
      "Agencies advertising junior dev roles — they need capacity now, not in three months",
    ],
    build: { low: 6000, high: 33000 },
    tiers: [
      { name: "Per build", fee: 0, includes: "Fixed price per project at 40-60% of their retail. No retainer." },
      { name: "Retained capacity", fee: 12000, includes: "Reserved days each month, priority turnaround, agreed rate card" },
    ],
    needs: ["their retail price per site", "builds per month they can feed", "who briefs"],
    risks: [
      "You own no client relationship, no brand and no equity. This is a cashflow engine, not an asset.",
      "You can be swapped for someone cheaper. Margins compress. Keep at most half your income here.",
      "Never approach their clients directly. That ends the relationship and the reputation.",
    ],
  },
};

export const nicheList = (): NicheDefinition[] => nicheKeys.map((k) => NICHES[k]);

// ---------------------------------------------------------------------------
// The shared rule
// ---------------------------------------------------------------------------

/** Below this, do not sell the tier. A retainer at 1.4x churns by month four. */
export const MIN_VALUE_RATIO = 2;

export type NicheEconomics = {
  /** What this prospect is worth to themselves per month, in rand, from our work. */
  monthlyValue: number;
  /** How that number was arrived at, for the tooltip and the audit. */
  basis: string;
  /** Highest tier the value supports at MIN_VALUE_RATIO. */
  tier: Tier | null;
  valueRatio: number | null;
  /** True when the inputs came from the prospect, not from a default. */
  usesRealFigures: boolean;
};

/** The inputs any niche might need. All optional; each niche uses what it needs. */
export type EconomicsInputs = {
  /** guest_house */
  rooms?: number | null;
  nightlyRate?: number | null;
  occupancy?: number | null;
  otaShare?: number | null;
  /** borehole */
  jobValue?: number | null;
  jobsPerMonth?: number | null;
  /** solar_ci */
  costPerLead?: number | null;
  leadsPerMonth?: number | null;
  /** agency_partner */
  buildsPerMonth?: number | null;
  theirRetailPrice?: number | null;
};

/** Highest tier whose fee the monthly value clears at MIN_VALUE_RATIO. */
export function tierForValue(niche: NicheKey, monthlyValue: number): Tier | null {
  let best: Tier | null = null;
  for (const t of NICHES[niche].tiers) {
    if (t.fee > 0 && monthlyValue / t.fee >= MIN_VALUE_RATIO) best = t;
  }
  return best;
}

const GUEST_HOUSE_DEFAULTS = { occupancy: 0.3, otaShare: 0.5, commissionRate: 0.15, shiftToDirect: 0.2 };
/** Assumed share of extra jobs a working site produces, expressed per year. */
const BOREHOLE_EXTRA_JOBS_PER_YEAR = 1;
/** Assumed gross margin on a trade job. Revenue is not profit; a buyer will say so. */
const TRADE_GROSS_MARGIN = 0.25;

/**
 * The one entry point. Give it a niche and whatever inputs exist; it returns a
 * monthly value, a tier and a ratio -- or null when there isn't enough to say
 * anything honest. Null is a real answer. Do not fill it with a guess.
 */
export function nicheEconomics(niche: NicheKey, i: EconomicsInputs): NicheEconomics | null {
  switch (niche) {
    case "guest_house": {
      if (!i.rooms || !i.nightlyRate) return null;
      const occ = i.occupancy && i.occupancy > 0 ? i.occupancy : GUEST_HOUSE_DEFAULTS.occupancy;
      const ota = i.otaShare && i.otaShare > 0 ? i.otaShare : GUEST_HOUSE_DEFAULTS.otaShare;
      const real = Boolean(i.occupancy && i.otaShare);
      const commission =
        i.rooms * 30 * occ * i.nightlyRate * ota * GUEST_HOUSE_DEFAULTS.commissionRate;
      const monthlyValue = commission * GUEST_HOUSE_DEFAULTS.shiftToDirect;
      return {
        monthlyValue,
        basis: real
          ? `Their figures: ${Math.round(occ * 100)}% occupancy, ${Math.round(ota * 100)}% via OTA. Commission ~R${Math.round(commission).toLocaleString("en-ZA")}/mo; shifting 20% to direct saves the value shown.`
          : `ESTIMATE at ${Math.round(occ * 100)}% occupancy and ${Math.round(ota * 100)}% OTA share. Stats SA measures this segment at 22-24%. Ask for the real figures.`,
        tier: tierForValue(niche, monthlyValue),
        valueRatio: null,
        usesRealFigures: real,
      };
    }
    case "borehole": {
      if (!i.jobValue) return null;
      // One extra job a YEAR, at gross margin, spread monthly. Deliberately
      // conservative -- "one extra job a month" is a claim no buyer believes.
      const monthlyValue = (i.jobValue * TRADE_GROSS_MARGIN * BOREHOLE_EXTRA_JOBS_PER_YEAR) / 12;
      return {
        monthlyValue,
        basis: `One extra job a year at R${Math.round(i.jobValue).toLocaleString("en-ZA")}, assuming ${Math.round(
          TRADE_GROSS_MARGIN * 100,
        )}% gross margin, spread across 12 months. Margin is assumed, not sourced — confirm it with them.`,
        tier: tierForValue(niche, monthlyValue),
        valueRatio: null,
        usesRealFigures: Boolean(i.jobValue && i.jobsPerMonth),
      };
    }
    case "solar_ci": {
      if (!i.costPerLead || !i.leadsPerMonth) return null;
      // Value = what they currently spend on brokered leads that we replace.
      const monthlyValue = i.costPerLead * i.leadsPerMonth;
      return {
        monthlyValue,
        basis: `They buy ${i.leadsPerMonth} lead(s)/mo at R${Math.round(i.costPerLead).toLocaleString(
          "en-ZA",
        )} each — and those leads go to several installers at once. An owned asset replaces that spend and isn't shared.`,
        tier: tierForValue(niche, monthlyValue),
        valueRatio: null,
        usesRealFigures: true,
      };
    }
    case "agency_partner": {
      if (!i.buildsPerMonth || !i.theirRetailPrice) return null;
      // Not a leak model. Value to US is what the relationship pays per month.
      const monthlyValue = i.buildsPerMonth * i.theirRetailPrice * 0.5;
      return {
        monthlyValue,
        basis: `${i.buildsPerMonth} build(s)/mo at ~50% of their R${Math.round(
          i.theirRetailPrice,
        ).toLocaleString("en-ZA")} retail. This is revenue TO US, not a saving to them — the 2x rule does not apply to this track.`,
        tier: null,
        valueRatio: null,
        usesRealFigures: true,
      };
    }
  }
}

/** Adds the ratio once the tier is known. Kept separate so the switch stays readable. */
export function withRatio(e: NicheEconomics | null): NicheEconomics | null {
  if (!e) return null;
  return { ...e, valueRatio: e.tier ? e.monthlyValue / e.tier.fee : null };
}

export function formatRand(value: number): string {
  return `R${Math.round(value).toLocaleString("en-ZA")}`;
}
export function formatRatio(value: number): string {
  return `${value.toFixed(2)}x`;
}
