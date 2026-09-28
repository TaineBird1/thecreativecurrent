import { useMemo, useState, type DragEvent } from "react";
import { supabase } from "../../lib/supabaseClient";
import { ProspectCard } from "./ProspectCard";
import { IconSearch, IconThumbsUp } from "./icons";
import type { Prospect, ProspectStatus } from "../../lib/prospects";
import { nicheKeys, NICHES } from "../../lib/niches";
import { economicsFor } from "./NicheMetrics";

// Call-queue statuses (new-with-no-draft, no_answer, callback) live in the
// separate Call List page (AdminOutreachCalls.tsx) -- this board mirrors the
// same 7 statuses the old flat-list filter dropdown offered, so nothing that
// used to be visible here disappears.
const PIPELINE_COLUMNS: { status: ProspectStatus; label: string }[] = [
  { status: "new", label: "New" },
  { status: "drafted", label: "Drafted" },
  { status: "approved", label: "Approved" },
  { status: "sent", label: "Sent" },
  { status: "replied", label: "Replied" },
  { status: "won", label: "Won" },
  { status: "lost", label: "Lost" },
];

// Tailwind needs literal class names to find at build time -- interpolating
// a computed tone into a template string would silently produce no styling,
// since nothing in the source would spell out e.g. "bg-green-500" as text.
const columnDot: Record<ProspectStatus, string> = {
  new: "bg-foreground/30",
  drafted: "bg-orange-400",
  approved: "bg-primary",
  sent: "bg-blue-500",
  replied: "bg-accent",
  won: "bg-green-500",
  lost: "bg-red-400/70",
  no_answer: "bg-foreground/30",
  callback: "bg-orange-400",
};

// Only statuses that are a pure field flip accept a drag-drop. Sent and
// Replied are the outcome of a real side effect (an email actually going
// out, a reply actually arriving) tracked by prospects-send.ts and
// check-replies.ts -- dragging a card there would mark it sent/replied
// without either of those ever happening, silently corrupting the record
// (no matching email_log row, no reply_body). Those columns are drag targets
// for nothing; every other column is a legitimate manual correction.
const DROPPABLE_STATUSES = new Set<ProspectStatus>(["new", "drafted", "approved", "won", "lost"]);

export function PipelineBoard({ prospects, onChange }: { prospects: Prospect[]; onChange: () => void }) {
  const [query, setQuery] = useState("");
  const [onlyInterested, setOnlyInterested] = useState(false);
  const [byCommission, setByCommission] = useState(false);
  const [nicheFilter, setNicheFilter] = useState<string>("all");
  const [dragOverStatus, setDragOverStatus] = useState<ProspectStatus | null>(null);

  async function handleDrop(status: ProspectStatus, e: DragEvent) {
    e.preventDefault();
    setDragOverStatus(null);
    const id = Number(e.dataTransfer.getData("text/plain"));
    if (!id) return;
    const dragged = prospects.find((p) => p.id === id);
    if (!dragged || dragged.status === status) return;
    await supabase.from("prospects").update({ status }).eq("id", id);
    onChange();
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = prospects.filter((p) => {
      if (nicheFilter !== "all" && p.niche !== nicheFilter) return false;
      if (onlyInterested && p.interested !== true) return false;
      if (q && !p.business_name.toLowerCase().includes(q)) return false;
      return true;
    });
    if (!byCommission) return rows;
    // Biggest monthly value first, whatever shape that value takes for the
    // niche. Anything not yet scoreable sorts last rather than as a zero --
    // unqualified is not the same as worthless.
    return [...rows].sort((a, b) => {
      const ea = economicsFor(a);
      const eb = economicsFor(b);
      if (!ea && !eb) return 0;
      if (!ea) return 1;
      if (!eb) return -1;
      return eb.monthlyValue - ea.monthlyValue;
    });
  }, [prospects, query, onlyInterested, byCommission, nicheFilter]);

  const isFiltering = query.trim() !== "" || onlyInterested;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by business name…"
            className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm text-foreground outline-none focus:border-primary"
          />
        </div>
        <select
          value={nicheFilter}
          onChange={(e) => setNicheFilter(e.target.value)}
          title="Filter the board to one track"
          className="h-9 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground outline-none focus:border-primary"
        >
          <option value="all">All niches</option>
          {nicheKeys.map((k) => (
            <option key={k} value={k}>
              {NICHES[k].chip}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setOnlyInterested((v) => !v)}
          aria-pressed={onlyInterested}
          className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
            onlyInterested
              ? "border-green-500/40 bg-green-500/10 text-green-500"
              : "border-border text-muted-foreground hover:border-green-500/40 hover:text-green-500"
          }`}
        >
          <IconThumbsUp className="h-3.5 w-3.5" />
          Interested only
        </button>
        <button
          type="button"
          onClick={() => setByCommission((v) => !v)}
          aria-pressed={byCommission}
          title="Sort each column by estimated monthly value, biggest first — whatever that means for the niche"
          className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
            byCommission
              ? "border-primary/40 bg-primary/10 text-primary"
              : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
          }`}
        >
          Sort by value
        </button>
        {isFiltering && (
          <span className="text-xs text-muted-foreground">
            Showing {filtered.length} of {prospects.length}
          </span>
        )}
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {PIPELINE_COLUMNS.map((col) => {
          const items = filtered.filter((p) => p.status === col.status);
          const droppable = DROPPABLE_STATUSES.has(col.status);
          return (
            <div
              key={col.status}
              onDragOver={
                droppable
                  ? (e) => {
                      e.preventDefault();
                      setDragOverStatus(col.status);
                    }
                  : undefined
              }
              onDragLeave={
                droppable ? () => setDragOverStatus((s) => (s === col.status ? null : s)) : undefined
              }
              onDrop={droppable ? (e) => handleDrop(col.status, e) : undefined}
              className={`flex max-h-[calc(100vh-260px)] w-[320px] shrink-0 flex-col rounded-xl border bg-card transition-colors ${
                dragOverStatus === col.status ? "border-primary" : "border-border"
              }`}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-border px-3.5 py-3">
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${columnDot[col.status]}`} />
                  <span className="font-sans text-xs font-semibold uppercase tracking-wide text-foreground">
                    {col.label}
                  </span>
                </div>
                <span className="rounded-full bg-foreground/5 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {items.length}
                </span>
              </div>
              <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-2.5">
                {items.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-border px-3 py-8 text-center text-xs text-muted-foreground">
                    {isFiltering ? "No matches" : droppable ? "Nothing here — drag a card in" : "Nothing here"}
                  </p>
                ) : (
                  items.map((p) => <ProspectCard key={p.id} prospect={p} onChange={onChange} />)
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
