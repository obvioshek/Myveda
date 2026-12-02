// Visitor counts for the public pages, kept to one switch so the provider can
// be changed without touching any page. Both providers supported here count
// visits without cookies and keep no name, email or network address with the
// counts, which is what the privacy notice (/privacy) says; check that before
// adding another.
//
// Set on the host (Vercel → Settings → Environment Variables), then redeploy:
//   NEXT_PUBLIC_ANALYTICS=umami   with NEXT_PUBLIC_UMAMI_WEBSITE_ID=<id from Umami Cloud>
//                                 (and NEXT_PUBLIC_UMAMI_SCRIPT_URL if its tracking code shows another script address)
//   NEXT_PUBLIC_ANALYTICS=vercel  after turning on Web Analytics in the Vercel project
// Unset (the default), nothing is loaded and nothing is counted.
//
// Umami is the recommended one: its free Cloud plan reports the utm_ tags on
// shared links, which is how the marketing plan tells which post or platform
// sent a reader. Vercel's Web Analytics needs no new account, but on the free
// Hobby plan it reports referring sites only, not utm_ tags.

export type AnalyticsProvider =
  | { kind: "umami"; name: "Umami"; websiteId: string; scriptUrl: string }
  | { kind: "vercel"; name: "Vercel Web Analytics" };

export function analyticsProvider(): AnalyticsProvider | null {
  const kind = process.env.NEXT_PUBLIC_ANALYTICS?.trim().toLowerCase();
  if (kind === "umami") {
    const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();
    // A missing or malformed id would load a script that counts nothing.
    // Umami's "Tracking code" panel shows the script address; Cloud's is the default.
    const scriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL?.trim() || "https://cloud.umami.is/script.js";
    if (websiteId && /^[0-9a-f-]{36}$/i.test(websiteId) && scriptUrl.startsWith("https://")) return { kind, name: "Umami", websiteId, scriptUrl };
    return null;
  }
  if (kind === "vercel") return { kind, name: "Vercel Web Analytics" };
  return null;
}
