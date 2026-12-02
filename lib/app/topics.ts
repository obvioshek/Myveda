// The subjects members follow, ask about and are asked about. They follow the
// course's units, so the community and the chapters use the same names.
// prisma/seed-app.ts creates them on every production deploy.
export const TOPICS = [
  "Management and economics",
  "Organisational behaviour",
  "Leadership",
  "Human resources",
  "Accounting",
  "Finance",
  "Strategy",
  "Marketing",
  "Statistics and operations",
  "International business",
  "Information technology",
  "Entrepreneurship",
  "Ethics and values",
  "Classical texts",
] as const;

// The topics to offer, in the order above. Topics from before the site turned
// to management (Food, Cities and so on) stay in the database for the posts
// filed under them, but are no longer offered. A database that has none of
// the current topics yet keeps showing what it has, so no list is ever empty.
export function offeredTopics<T extends { name: string }>(rows: readonly T[]): T[] {
  const rank = new Map<string, number>(TOPICS.map((t, i) => [t, i]));
  const current = rows.filter(r => rank.has(r.name)).sort((a, b) => rank.get(a.name)! - rank.get(b.name)!);
  return current.length ? current : [...rows];
}
