import {
  MIN_VALUE_RATIO,
  NICHES,
  formatRand,
  formatRatio,
  nicheEconomics,
  withRatio,
  type EconomicsInputs,
} from "../../lib/niches";
import type { Prospect } from "../../lib/prospects";

// Tailwind needs literal class names at build time, so these are spelled out
// rather than interpolated from the niche key.
const nicheChip: Record<string, string> = {
  guest_house: "border-primary/30 bg-primary/10 text-primary",
  borehole: "border-blue-500/30 bg-blue-500/10 text-blue-500",
  solar_ci: "border-orange-400/30 bg-orange-400/10 text-orange-400",
  agency_partner: "border-accent/30 bg-accent/10 text-accent",
};

/** Pulls whichever fields this prospect's niche actually needs. */
export function inputsFor(p: Prospect): EconomicsInputs {
  return {
    rooms: p.rooms,
    nightlyRate: p.nightly_rate,
    occupancy: p.occupancy,
    otaShare: p.ota_share,
    jobValue: p.job_value,
    jobsPerMonth: p.jobs_per_month,
    costPerLead: p.cost_per_lead,
    leadsPerMonth: p.leads_per_month,
    theirRetailPrice: p.their_retail_price,
    buildsPerMonth: p.builds_per_month,
  };
}

export function economicsFor(p: Prospect) {
  return withRatio(nicheEconomics(p.niche, inputsFor(p)));
}

/**
 * The value argument, on the card -- in whatever shape this prospect's niche
 * needs. A guest house shows commission; a borehole shows job value; a solar
 * installer shows what they already pay per lead; an agency partner shows what
 * the relationship is worth to US.
 *
 * When the inputs aren't there yet it says WHICH ones are missing, because
 * "unqualified" is a to-do, not a verdict.
 */
export function NicheMetrics({ prospect }: { prospect: Prospect }) {
  const def = NICHES[prospect.niche];
  const econ = economicsFor(prospect);

  const chip = (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
        nicheChip[prospect.niche] ?? "border-border bg-white/5 text-muted-foreground"
      }`}
      title={def.proposition}
    >
      {def.chip}
    </span>
  );

  if (!econ) {
    return (
      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
        {chip}
        <span className="text-orange-400" title={`Still needed: ${def.needs.join(", ")}`}>
          needs {def.needs[0]}
          {def.needs.length > 1 ? ` +${def.needs.length - 1} more` : ""}
        </span>
      </div>
    );
  }

  const isPartner = prospect.niche === "agency_partner";

  return (
    <div className="mt-1.5 space-y-1">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
        {chip}
        <span
          className={econ.usesRealFigures ? "font-medium text-foreground" : "font-medium text-muted-foreground"}
          title={econ.basis}
        >
          {econ.usesRealFigures ? "" : "~"}
          {formatRand(econ.monthlyValue)}/mo {isPartner ? "to us" : "to them"}
        </span>
        {econ.usesRealFigures && (
          <span
            className="rounded border border-green-500/30 bg-green-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-green-500"
            title="These figures came from the prospect, not from our assumptions."
          >
            confirmed
          </span>
        )}
      </div>

      {!isPartner && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
          {econ.tier ? (
            <>
              <span className="text-muted-foreground" title={econ.tier.includes}>
                {econ.tier.name} {formatRand(econ.tier.fee)}
              </span>
              {econ.valueRatio !== null && (
                <span
                  className="font-semibold text-green-500"
                  title={`${formatRand(econ.monthlyValue)}/mo of value against a ${formatRand(
                    econ.tier.fee,
                  )} plan.`}
                >
                  {formatRatio(econ.valueRatio)}
                </span>
              )}
            </>
          ) : (
            <span
              className="text-orange-400"
              title={`Doesn't clear ${MIN_VALUE_RATIO}x on even the cheapest plan for this niche. Sell a build, or get their real figures — they may be better than the defaults.`}
            >
              no tier clears {MIN_VALUE_RATIO}x
            </span>
          )}
        </div>
      )}
    </div>
  );
}
