import Script from "next/script";
import { analyticsProvider } from "@/lib/analytics";
import { PRIMARY_DOMAIN } from "@/lib/site";
import TrackClicks from "./TrackClicks";

// Loads the visitor-count script chosen in lib/analytics.ts, on the public
// pages only (the signed-in product doesn't include this). Renders nothing
// when no provider is set.
export default function SiteAnalytics() {
  const provider = analyticsProvider();
  if (!provider) return null;

  if (provider.kind === "umami") {
    return (
      <>
      <Script
        id="vv-analytics"
        src={provider.scriptUrl}
        strategy="afterInteractive"
        data-website-id={provider.websiteId}
        // Count the live site only, not previews or a local copy, and skip
        // readers whose browser asks not to be tracked.
        data-domains={`${PRIMARY_DOMAIN},www.${PRIMARY_DOMAIN}`}
        data-do-not-track="true"
      />
      <TrackClicks />
      </>
    );
  }

  // Vercel serves this script from the site itself once Web Analytics is on.
  return (
    <>
      <Script id="vv-analytics-queue" strategy="afterInteractive">
        {"window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}"}
      </Script>
      <Script id="vv-analytics" src="/_vercel/insights/script.js" strategy="afterInteractive" />
      <TrackClicks />
    </>
  );
}
