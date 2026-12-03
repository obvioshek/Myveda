"use client";

// Unit filter chips shared by practice, the pack, the planner and the level
// check. While every unit is in, only "All units" reads as pressed, so a unit
// the reader picks stands out instead of disappearing among ten filled chips
// (principle 16, isolation). The first unit picked from "all" starts a new
// selection; clearing the last one goes back to all.
type ChipUnit = { id: string; n: number; short: string };

export function nextUnits(all: string[], chosen: string[], id: string): string[] {
  const every = chosen.length === all.length;
  const next = every ? [id] : chosen.includes(id) ? chosen.filter(x => x !== id) : [...chosen, id];
  return next.length ? next : all;
}

export default function UnitChips({ units, chosen, onChange }: { units: ChipUnit[]; chosen: string[]; onChange: (ids: string[]) => void }) {
  const all = units.map(u => u.id);
  const every = chosen.length === all.length;
  return (
    <div className="pr-chips">
      <button type="button" className="pr-chip" aria-pressed={every} onClick={() => onChange(all)}>All units</button>
      {units.map(u => (
        <button key={u.id} type="button" className="pr-chip" aria-pressed={!every && chosen.includes(u.id)} onClick={() => onChange(nextUnits(all, chosen, u.id))}>
          <b>Unit {u.n}</b> {u.short}
        </button>
      ))}
    </div>
  );
}
