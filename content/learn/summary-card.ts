// What a concept's summary card shows. The one-line idea opens the card
// (principle 15), but when the first point already states that idea the line
// would be read twice, so the card opens with the point instead; and a later
// point that only restates the idea line is left off (principle 18,
// redundancy). A card always keeps at least two points.

const STOP = new Set("the a an of to and or in on for is are be it its as by with that this from at was were which who what not but than then so can".split(" "));
const words = (s: string) => (s.replace(/<[^>]+>/g, "").toLowerCase().match(/[a-z0-9₹%]+/g) ?? []).filter(w => !STOP.has(w));

/** Share of `a`'s content words that `b` also contains. */
function covered(a: string, b: string) {
  const A = words(a); if (!A.length) return 0;
  const B = new Set(words(b));
  return A.filter(w => B.has(w)).length / A.length;
}
const restates = (a: string, b: string) => covered(a, b) >= 0.8 || covered(b, a) >= 0.8;

export function summaryCard(l: { lead: string; summary: { points: string[] } }): { lead: string | null; points: string[] } {
  const pts = l.summary.points;
  if (!pts.length || restates(pts[0], l.lead)) return { lead: null, points: pts };
  const rest = pts.filter(p => covered(p, l.lead) < 0.8);
  return { lead: l.lead, points: rest.length >= 2 ? rest : pts };
}
