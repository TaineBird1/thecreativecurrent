// SUPERSEDED by src/lib/niches.ts, which handles all four tracks.
//
// Kept because scripts/backfill-guesthouse-fields.ts (a one-off historical
// import) still imports it. The guest-house numbers here and in niches.ts
// are the same; niches.ts is the authority. Do not add anything new here.
//
// The guest house economics model -- the spreadsheet, as one module.
//
// Everything the pipeline shows about a property's worth (commission pool,
// care plan tier, saving, value ratio, grade) is DERIVED here from stored
// inputs. Nothing derived is written to the database. Change an assumption
// below and every card, sort and report moves together, because there is
// exactly one place a number can be wrong.
//
// REVISED 14 Aug 2026 after the original model was checked against Stats SA.
// The first version assumed 50% occupancy and was roughly 2x too optimistic
// on every property. See ASSUMPTIONS.occupancy for what replaced it and why.

/**
 * Planning assumptions -- used ONLY where a property has not told us its real
 * figures. Anything derived from these is an estimate about a typical KZN
 * guest house, not a measurement of a specific one. Never present a number
 * derived from these to an owner as though it came from their books.
 */
export const ASSUMPTIONS = {
  /** Nights in a billing month. Constant so the arithmetic stays legible. */
  nightsPerMonth: 30,

  /**
   * Deliberately conservative, and the most important number in this file.
   *
   * Stats SA's Tourist Accommodation series (P6410) measures occupancy for
   * "guest-houses and guest-farms" at 22-24% -- 22.2% Apr 2025, 24.4% Aug
   * 2025, 23.1% Oct 2025. Consistent across seasons, so not a shoulder-month
   * artifact. Hotels ran 43-61% over the same period; this segment does not.
   *
   * We model at 30% rather than 23% because the Stats SA figure averages every
   * guest house in the country including marginal and rural stock, while the
   * target list skews to established coastal properties with real review
   * volume. 30% is a defensible midpoint, NOT a measurement.
   *
   * The right answer is to stop assuming. Ask the owner for their occupancy
   * and store it on the prospect -- guesthouseEconomics() uses the real
   * figure whenever one is present and only falls back to this.
   */
  occupancy: 0.3,

  /** Share of bookings arriving through an OTA rather than direct. Ask; don't assume. */
  otaShare: 0.5,

  /**
   * Booking.com host commission is widely reported at 10-25% depending on
   * property, location and visibility programmes. SafariNow and LekkeSlaap
   * both publish 15% excl VAT. 15% is the mid-range figure used here.
   */
  commissionRate: 0.15,

  /**
   * How much OTA volume a working direct-booking channel is assumed to
   * capture. UNEVIDENCED -- there is no published figure for what a website
   * actually shifts for a small independent property, and independent hotel
   * websites convert at around 0.73%. Treat as a planning number to be
   * replaced by observed results as soon as there are any.
   *
   * Raising it makes every value ratio look better without anything actually
   * improving. That is how a care plan gets sold at a price it cannot defend.
   */
  shiftToDirect: 0.2,

  /**
   * Below this, do not sell the tier -- drop a tier or widen what the plan
   * delivers. A retainer sold at 1.4x churns by about month four.
   */
  minValueRatio: 2,
} as const;

export type CarePlanTier = {
  name: string;
  /** Monthly fee in rand. */
  fee: number;
  /** One line on what this tier delivers, for the audit and the proposal. */
  includes: string;
};

/**
 * Priced against the South African market, not against the commission pool
 * alone. A 56-agency survey puts the average SA monthly package at R399 with
 * an observed ceiling around R2,500 -- and NightsBridge sells a full PMS,
 * channel manager and commission-free direct booking engine for R715-R1,150
 * a month. A care plan sits ON TOP of that, so it has to be priced as the
 * conversion layer it is, not as the booking engine it isn't.
 *
 * Ordered cheapest first. The tier assigned is the HIGHEST one whose fee the
 * property's estimated saving clears at minValueRatio -- so the rule can
 * never be satisfied by moving a label.
 */
export const CARE_PLAN_TIERS: CarePlanTier[] = [
  {
    name: "Essential",
    fee: 650,
    includes: "Hosting, security, backups, unlimited small changes, Google Business Profile kept current",
  },
  {
    name: "Growth",
    fee: 1100,
    includes: "Everything in Essential, plus local SEO, review responses drafted, direct-rate parity monitoring, monthly enquiry report",
  },
  {
    name: "Performance",
    fee: 1750,
    includes: "Everything in Growth, plus seasonal rate and photo campaigns, Google Hotels and metasearch management, ongoing conversion work",
  },
];

/** The target band. Outside it, quote separately rather than auto-pricing. */
export const TARGET_ROOMS = { min: 6, max: 20 } as const;

/** Grade thresholds on estimated monthly commission, in rand. */
export const GRADE_THRESHOLDS = { a: 12000, b: 7000 } as const;

export type Grade = "A" | "B" | "C";

/** The inputs a property can supply to replace our guesses. */
export type GuesthouseInputs = {
  rooms: number | null;
  nightlyRate: number | null;
  /** Real occupancy as a fraction, if the owner has told us. */
  occupancy?: number | null;
  /** Real OTA share as a fraction, if the owner has told us. */
  otaShare?: number | null;
};

export type GuesthouseEconomics = {
  capacity: number;
  booked: number;
  revenuePerMonth: number;
  otaRevenuePerMonth: number;
  commissionPerMonth: number;
  commissionPerYear: number;
  /** Highest tier the saving supports at minValueRatio. null = supports none. */
  tier: CarePlanTier | null;
  savingPerMonth: number;
  savingPerYear: number;
  /** saving / fee for the assigned tier. null when no tier is supported. */
  valueRatio: number | null;
  /** What the plan costs expressed in the property's own room-nights. */
  roomNightsPerMonth: number | null;
  grade: Grade;
  inTargetBand: boolean;
  /** True when occupancy AND ota share came from the owner, not from ASSUMPTIONS. */
  usesRealFigures: boolean;
  /** The occupancy actually used, so the UI can say which it was. */
  occupancyUsed: number;
  otaShareUsed: number;
};

export function gradeForCommission(commissionPerMonth: number): Grade {
  if (commissionPerMonth >= GRADE_THRESHOLDS.a) return "A";
  if (commissionPerMonth >= GRADE_THRESHOLDS.b) return "B";
  return "C";
}

/**
 * The highest tier whose fee clears minValueRatio against the monthly saving.
 * Returns null when even the cheapest tier fails -- which is a real answer,
 * not a rounding problem. Sell that property a build, or leave it.
 */
export function tierForSaving(savingPerMonth: number): CarePlanTier | null {
  let best: CarePlanTier | null = null;
  for (const t of CARE_PLAN_TIERS) {
    if (t.fee > 0 && savingPerMonth / t.fee >= ASSUMPTIONS.minValueRatio) best = t;
  }
  return best;
}

/**
 * The whole model in one function. Returns null when rooms or rate are
 * missing -- a property with no verified room count is not qualified yet, and
 * guessing produces a confident number that is simply wrong.
 */
export function guesthouseEconomics(
  rooms: number | null,
  nightlyRate: number | null,
  occupancy?: number | null,
  otaShare?: number | null,
): GuesthouseEconomics | null {
  if (!rooms || !nightlyRate || rooms <= 0 || nightlyRate <= 0) return null;

  const occ = occupancy && occupancy > 0 ? occupancy : ASSUMPTIONS.occupancy;
  const ota = otaShare && otaShare > 0 ? otaShare : ASSUMPTIONS.otaShare;
  const usesRealFigures = Boolean(occupancy && occupancy > 0 && otaShare && otaShare > 0);

  const capacity = rooms * ASSUMPTIONS.nightsPerMonth;
  const booked = capacity * occ;
  const revenuePerMonth = booked * nightlyRate;
  const otaRevenuePerMonth = revenuePerMonth * ota;
  const commissionPerMonth = otaRevenuePerMonth * ASSUMPTIONS.commissionRate;
  const savingPerMonth = commissionPerMonth * ASSUMPTIONS.shiftToDirect;

  const tier = tierForSaving(savingPerMonth);
  const valueRatio = tier ? savingPerMonth / tier.fee : null;

  return {
    capacity,
    booked,
    revenuePerMonth,
    otaRevenuePerMonth,
    commissionPerMonth,
    commissionPerYear: commissionPerMonth * 12,
    tier,
    savingPerMonth,
    savingPerYear: savingPerMonth * 12,
    valueRatio,
    roomNightsPerMonth: tier ? tier.fee / nightlyRate : null,
    grade: gradeForCommission(commissionPerMonth),
    inTargetBand: rooms >= TARGET_ROOMS.min && rooms <= TARGET_ROOMS.max,
    usesRealFigures,
    occupancyUsed: occ,
    otaShareUsed: ota,
  };
}

/** R1,750 -- no decimals, because nothing here is precise enough to warrant them. */
export function formatRand(value: number): string {
  return `R${Math.round(value).toLocaleString("en-ZA")}`;
}

/** "3.78x" */
export function formatRatio(value: number): string {
  return `${value.toFixed(2)}x`;
}
